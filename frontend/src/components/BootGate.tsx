import { useEffect, useState, type ReactNode } from 'react';
import { pingHealth } from '@/lib/api';
import { Button } from '@/components/ui/button';

type Status = 'pending-quick' | 'pending-slow' | 'ready' | 'error';

export function BootGate({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>('pending-quick');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setStatus('pending-quick');
    const slowTimer = setTimeout(() => {
      if (!cancelled) setStatus((s) => (s === 'pending-quick' ? 'pending-slow' : s));
    }, 1000);

    pingHealth(60000)
      .then(() => { if (!cancelled) setStatus('ready'); })
      .catch(() => { if (!cancelled) setStatus('error'); })
      .finally(() => clearTimeout(slowTimer));

    return () => { cancelled = true; clearTimeout(slowTimer); };
  }, [attempt]);

  if (status === 'ready') return <>{children}</>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="max-w-md text-center space-y-4 p-8">
        {status === 'pending-quick' && (
          <p className="text-sm text-muted-foreground">Connecting…</p>
        )}
        {status === 'pending-slow' && (
          <>
            <div className="w-8 h-8 mx-auto rounded-full border-2 border-primary border-t-transparent animate-spin" />
            <h2 className="text-lg font-medium">Waking the server…</h2>
            <p className="text-sm text-muted-foreground">
              The backend runs on a free dyno that sleeps when idle. First load can take up to a minute.
            </p>
          </>
        )}
        {status === 'error' && (
          <>
            <h2 className="text-lg font-medium">Couldn't reach the server</h2>
            <p className="text-sm text-muted-foreground">
              The backend didn't respond. Check your connection and try again.
            </p>
            <Button onClick={() => setAttempt((a) => a + 1)}>Retry</Button>
          </>
        )}
      </div>
    </div>
  );
}
