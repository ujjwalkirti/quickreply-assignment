import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Toggle } from '@/components/ui/toggle';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { X } from 'lucide-react';
import { STAGES, DOMAINS, IMPACTS } from '@/lib/constants';
import { stageLabel, domainLabel, impactLabel, dateRangeLabel } from '@/lib/labels';
import type { PaperFilters, ReadingStage, Domain, ImpactScore, DateRange } from '@/types';

interface Props {
  filters: PaperFilters;
  onChange: (next: PaperFilters) => void;
}

function toggle<T>(arr: T[], v: T): T[] {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
}

export function FilterBar({ filters, onChange }: Props) {
  const hasFilters =
    filters.stages.length || filters.domains.length || filters.impacts.length || filters.dateRange !== 'all';

  return (
    <div className="border rounded-md p-4 space-y-4 bg-card">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-medium">Filters</h3>
        {hasFilters ? (
          <Button variant="ghost" size="sm"
            onClick={() => onChange({ stages: [], domains: [], impacts: [], dateRange: 'all' })}>
            <X className="h-3 w-3 mr-1" /> Clear all
          </Button>
        ) : null}
      </div>

      <FilterGroup label="Reading stage">
        {STAGES.map((s) => (
          <Toggle key={s} size="sm" pressed={filters.stages.includes(s)}
            onPressedChange={() => onChange({ ...filters, stages: toggle(filters.stages, s) as ReadingStage[] })}>
            {stageLabel[s]}
          </Toggle>
        ))}
      </FilterGroup>

      <Separator />

      <FilterGroup label="Domain">
        {DOMAINS.map((d) => (
          <Toggle key={d} size="sm" pressed={filters.domains.includes(d)}
            onPressedChange={() => onChange({ ...filters, domains: toggle(filters.domains, d) as Domain[] })}>
            {domainLabel[d]}
          </Toggle>
        ))}
      </FilterGroup>

      <Separator />

      <FilterGroup label="Impact">
        {IMPACTS.map((i) => (
          <Toggle key={i} size="sm" pressed={filters.impacts.includes(i)}
            onPressedChange={() => onChange({ ...filters, impacts: toggle(filters.impacts, i) as ImpactScore[] })}>
            {impactLabel[i]}
          </Toggle>
        ))}
      </FilterGroup>

      <Separator />

      <div className="space-y-2">
        <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Date added</h4>
        <RadioGroup className="flex flex-wrap gap-x-4 gap-y-2"
          value={filters.dateRange}
          onValueChange={(v) => onChange({ ...filters, dateRange: v as DateRange })}>
          {(Object.keys(dateRangeLabel) as DateRange[]).map((r) => (
            <div key={r} className="flex items-center gap-2">
              <RadioGroupItem value={r} id={`range-${r}`} />
              <Label htmlFor={`range-${r}`} className="font-normal cursor-pointer">{dateRangeLabel[r]}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</h4>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
