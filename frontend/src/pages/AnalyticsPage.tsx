import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAnalytics } from '@/features/analytics/useAnalytics';
import { FunnelChart } from '@/features/analytics/FunnelChart';
import { ScatterChart } from '@/features/analytics/ScatterChart';
import { StackedBarChart } from '@/features/analytics/StackedBarChart';
import { SummaryCards } from '@/features/analytics/SummaryCards';

export function AnalyticsPage() {
  const { data, isLoading, isError, error } = useAnalytics();

  if (isLoading) {
    return <div className="text-center text-muted-foreground py-12">Loading analytics…</div>;
  }
  if (isError || !data) {
    return (
      <div className="text-center text-destructive py-12">
        {error instanceof Error ? error.message : 'Failed to load analytics'}
      </div>
    );
  }
  if (data.totals.papers === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold">Analytics</h1>
        <div className="border rounded-md p-12 text-center text-muted-foreground">
          Add some papers to see analytics.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Analytics</h1>

      <SummaryCards data={data} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Reading funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <FunnelChart byStage={data.byStage} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Citations × Impact</CardTitle>
          </CardHeader>
          <CardContent>
            <ScatterChart scatter={data.scatter} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Domain × Reading stage</CardTitle>
        </CardHeader>
        <CardContent>
          <StackedBarChart byDomainStage={data.byDomainStage} />
        </CardContent>
      </Card>
    </div>
  );
}
