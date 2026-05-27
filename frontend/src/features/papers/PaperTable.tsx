import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2 } from 'lucide-react';
import type { Paper } from '@/types';
import { domainLabel, stageLabel, impactLabel } from '@/lib/labels';
import { format } from 'date-fns';

interface Props {
  papers: Paper[];
  onEdit: (paper: Paper) => void;
  onDelete: (paper: Paper) => void;
}

export function PaperTable({ papers, onEdit, onDelete }: Props) {
  if (papers.length === 0) {
    return (
      <div className="border rounded-md p-12 text-center text-muted-foreground">
        No papers match your filters.
      </div>
    );
  }
  return (
    <div className="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>First Author</TableHead>
            <TableHead>Domain</TableHead>
            <TableHead>Stage</TableHead>
            <TableHead className="text-right">Citations</TableHead>
            <TableHead>Impact</TableHead>
            <TableHead>Added</TableHead>
            <TableHead className="w-24" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {papers.map((p) => (
            <TableRow key={p.id}>
              <TableCell className="font-medium max-w-xs truncate">{p.title}</TableCell>
              <TableCell>{p.firstAuthor}</TableCell>
              <TableCell><Badge variant="secondary">{domainLabel[p.domain]}</Badge></TableCell>
              <TableCell><Badge variant="outline">{stageLabel[p.readingStage]}</Badge></TableCell>
              <TableCell className="text-right tabular-nums">{p.citationCount.toLocaleString()}</TableCell>
              <TableCell><Badge variant="secondary">{impactLabel[p.impactScore]}</Badge></TableCell>
              <TableCell className="text-muted-foreground">{format(new Date(p.dateAdded), 'MMM d, yyyy')}</TableCell>
              <TableCell>
                <div className="flex gap-1 justify-end">
                  <Button size="icon" variant="ghost" onClick={() => onEdit(p)} aria-label="Edit">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => onDelete(p)} aria-label="Delete">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
