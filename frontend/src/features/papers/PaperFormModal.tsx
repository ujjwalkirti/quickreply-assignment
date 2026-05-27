import { useEffect, useState, type FormEvent } from 'react';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { DOMAINS, STAGES, IMPACTS } from '@/lib/constants';
import { domainLabel, stageLabel, impactLabel } from '@/lib/labels';
import { useCreatePaper, useUpdatePaper } from './usePapers';
import type { Paper, Domain, ReadingStage, ImpactScore } from '@/types';
import { toast } from 'sonner';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial?: Paper | null;
}

interface FormState {
  title: string;
  firstAuthor: string;
  domain: Domain;
  readingStage: ReadingStage;
  citationCount: string;
  impactScore: ImpactScore;
  dateAdded: Date;
}

function blankForm(): FormState {
  return {
    title: '', firstAuthor: '',
    domain: 'ComputerScience', readingStage: 'AbstractRead',
    citationCount: '0', impactScore: 'Unknown',
    dateAdded: new Date(),
  };
}

function fromPaper(p: Paper): FormState {
  return {
    title: p.title, firstAuthor: p.firstAuthor,
    domain: p.domain, readingStage: p.readingStage,
    citationCount: String(p.citationCount), impactScore: p.impactScore,
    dateAdded: new Date(p.dateAdded),
  };
}

export function PaperFormModal({ open, onOpenChange, initial }: Props) {
  const isEdit = !!initial;
  const [form, setForm] = useState<FormState>(blankForm());
  const create = useCreatePaper();
  const update = useUpdatePaper();
  const submitting = create.isPending || update.isPending;

  useEffect(() => {
    if (open) setForm(initial ? fromPaper(initial) : blankForm());
  }, [open, initial]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const payload = {
      title: form.title.trim(),
      firstAuthor: form.firstAuthor.trim(),
      domain: form.domain,
      readingStage: form.readingStage,
      citationCount: Number(form.citationCount) || 0,
      impactScore: form.impactScore,
      dateAdded: form.dateAdded.toISOString(),
    };
    try {
      if (isEdit && initial) {
        await update.mutateAsync({ id: initial.id, input: payload });
        toast.success('Paper updated');
      } else {
        await create.mutateAsync(payload);
        toast.success('Paper added');
      }
      onOpenChange(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Save failed');
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit paper' : 'Add paper'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" required value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="author">First author</Label>
            <Input id="author" required value={form.firstAuthor}
              onChange={(e) => setForm({ ...form, firstAuthor: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Domain</Label>
              <Select value={form.domain} onValueChange={(v: Domain) => setForm({ ...form, domain: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {DOMAINS.map((d) => <SelectItem key={d} value={d}>{domainLabel[d]}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Reading stage</Label>
              <Select value={form.readingStage} onValueChange={(v: ReadingStage) => setForm({ ...form, readingStage: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {STAGES.map((s) => <SelectItem key={s} value={s}>{stageLabel[s]}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="citations">Citation count</Label>
              <Input id="citations" type="number" min={0} value={form.citationCount}
                onChange={(e) => setForm({ ...form, citationCount: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Impact score</Label>
              <Select value={form.impactScore} onValueChange={(v: ImpactScore) => setForm({ ...form, impactScore: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {IMPACTS.map((i) => <SelectItem key={i} value={i}>{impactLabel[i]}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Date added</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start font-normal">
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  {format(form.dateAdded, 'PPP')}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar mode="single" selected={form.dateAdded}
                  onSelect={(d) => d && setForm({ ...form, dateAdded: d })} />
              </PopoverContent>
            </Popover>
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? 'Saving…' : isEdit ? 'Save changes' : 'Add paper'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
