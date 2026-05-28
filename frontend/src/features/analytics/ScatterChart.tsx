import {
  ScatterChart as RScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { IMPACTS, IMPACT_COLORS } from '@/lib/constants';
import { impactLabel } from '@/lib/labels';
import type { Analytics, ImpactScore } from '@/types';

interface Props {
  scatter: Analytics['scatter'];
}

const IMPACT_Y: Record<ImpactScore, number> = {
  HighImpact: 4,
  MediumImpact: 3,
  LowImpact: 2,
  Unknown: 1,
};

export function ScatterChart({ scatter }: Props) {
  const groups = IMPACTS.map((impact) => ({
    impact,
    data: scatter
      .filter((p) => p.impactScore === impact)
      .map((p) => ({
        x: p.citationCount,
        y: IMPACT_Y[impact] + (Math.random() * 0.4 - 0.2),
        title: p.title,
      })),
  }));
  return (
    <ResponsiveContainer width="100%" height={320}>
      <RScatterChart margin={{ top: 16, right: 24, bottom: 8, left: 8 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" dataKey="x" name="Citations" />
        <YAxis
          type="number"
          dataKey="y"
          domain={[0, 5]}
          ticks={[1, 2, 3, 4]}
          tickFormatter={(v) => {
            const entry = (Object.entries(IMPACT_Y) as [ImpactScore, number][]).find(([, y]) => y === v);
            return entry ? impactLabel[entry[0]] : '';
          }}
          width={120}
        />
        <Tooltip
          cursor={{ strokeDasharray: '3 3' }}
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null;
            const p = payload[0].payload as { title: string; x: number };
            return (
              <div className="bg-popover border rounded p-2 text-xs shadow-md">
                <div className="font-medium max-w-xs">{p.title}</div>
                <div className="text-muted-foreground">{p.x.toLocaleString()} citations</div>
              </div>
            );
          }}
        />
        <Legend />
        {groups.map(({ impact, data }) => (
          <Scatter key={impact} name={impactLabel[impact]} data={data} fill={IMPACT_COLORS[impact]} />
        ))}
      </RScatterChart>
    </ResponsiveContainer>
  );
}
