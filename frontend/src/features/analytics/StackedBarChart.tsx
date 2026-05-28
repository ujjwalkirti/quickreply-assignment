import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DOMAINS, STAGES, STAGE_COLORS } from '@/lib/constants';
import { domainLabel, stageLabel } from '@/lib/labels';
import type { Analytics } from '@/types';

interface Props {
  byDomainStage: Analytics['byDomainStage'];
}

export function StackedBarChart({ byDomainStage }: Props) {
  const data = DOMAINS.map((domain) => {
    const row: Record<string, number | string> = { domain: domainLabel[domain] };
    for (const stage of STAGES) {
      row[stage] = byDomainStage.find((d) => d.domain === domain && d.stage === stage)?.count || 0;
    }
    return row;
  });
  return (
    <ResponsiveContainer width="100%" height={340}>
      <BarChart data={data} margin={{ top: 16, right: 24, bottom: 8, left: 8 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="domain" tick={{ fontSize: 11 }} interval={0} angle={-12} textAnchor="end" height={60} />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        {STAGES.map((stage) => (
          <Bar key={stage} dataKey={stage} stackId="a" fill={STAGE_COLORS[stage]} name={stageLabel[stage]} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
