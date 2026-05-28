import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { FilterBar } from '@/features/papers/FilterBar';
import { PaperTable } from '@/features/papers/PaperTable';
import { PaperFormModal } from '@/features/papers/PaperFormModal';
import { usePapers, useDeletePaper } from '@/features/papers/usePapers';
import type { Paper, PaperFilters } from '@/types';
import { toast } from 'sonner';

const INITIAL_FILTERS: PaperFilters = { stages: [], domains: [], impacts: [], dateRange: 'all' };

export function LibraryPage() {
  const [filters, setFilters] = useState<PaperFilters>(INITIAL_FILTERS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Paper | null>(null);
  const { data: papers = [], isLoading, isError, error } = usePapers(filters);
  const deletePaper = useDeletePaper();

  function openCreate() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(p: Paper) {
    setEditing(p);
    setModalOpen(true);
  }

  async function handleDelete(p: Paper) {
    if (!confirm(`Delete "${p.title}"?`)) return;
    try {
      await deletePaper.mutateAsync(p.id);
      toast.success('Paper deleted');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Delete failed');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">Library</h1>
          <p className="text-sm text-muted-foreground">
            {papers.length} paper{papers.length === 1 ? '' : 's'}
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4 mr-2" /> Add paper
        </Button>
      </div>

      <FilterBar filters={filters} onChange={setFilters} />

      {isLoading ? (
        <div className="border rounded-md p-12 text-center text-muted-foreground">Loading…</div>
      ) : isError ? (
        <div className="border rounded-md p-12 text-center text-destructive">
          {error instanceof Error ? error.message : 'Failed to load papers'}
        </div>
      ) : (
        <PaperTable papers={papers} onEdit={openEdit} onDelete={handleDelete} />
      )}

      <PaperFormModal open={modalOpen} onOpenChange={setModalOpen} initial={editing} />
    </div>
  );
}
