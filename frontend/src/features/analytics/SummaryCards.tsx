import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { STAGES, DOMAINS } from '@/lib/constants';
import { stageLabel, domainLabel } from '@/lib/labels';
import type { Analytics } from '@/types';

interface Props {
  data: Analytics;
}

export function SummaryCards({ data }: Props) {
  const pct = Math.round(data.completionRate * 100);
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Completion rate</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-semibold tabular-nums">{pct}%</div>
          <p className="text-xs text-muted-foreground mt-1">
            {data.totals.fullyRead} of {data.totals.papers} fully read
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Papers by stage</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-1 text-sm">
            {STAGES.map((s) => (
              <li key={s} className="flex justify-between">
                <span className="text-muted-foreground">{stageLabel[s]}</span>
                <span className="tabular-nums">{data.byStage[s]}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Avg citations / domain</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-1 text-sm">
            {DOMAINS.map((d) => (
              <li key={d} className="flex justify-between">
                <span className="text-muted-foreground">{domainLabel[d]}</span>
                <span className="tabular-nums">{data.avgCitationsByDomain[d]?.toLocaleString() ?? 0}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
