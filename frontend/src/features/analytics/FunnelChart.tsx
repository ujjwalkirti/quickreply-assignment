import { FunnelChart as RFunnelChart, Funnel, Tooltip, LabelList, ResponsiveContainer } from 'recharts';
import { STAGES, STAGE_COLORS } from '@/lib/constants';
import { stageLabel } from '@/lib/labels';
import type { ReadingStage } from '@/types';

interface Props {
  byStage: Record<ReadingStage, number>;
}

export function FunnelChart({ byStage }: Props) {
  const data = STAGES.map((stage) => ({
    name: stageLabel[stage],
    value: byStage[stage] ?? 0,
    fill: STAGE_COLORS[stage],
  }));
  return (
    <ResponsiveContainer width="100%" height={320}>
      <RFunnelChart>
        <Tooltip />
        <Funnel dataKey="value" data={data} isAnimationActive>
          <LabelList position="right" dataKey="name" stroke="none" fill="hsl(var(--foreground))" />
          <LabelList position="center" dataKey="value" stroke="none" fill="#fff" />
        </Funnel>
      </RFunnelChart>
    </ResponsiveContainer>
  );
}
