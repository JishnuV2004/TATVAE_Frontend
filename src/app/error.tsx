'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Container } from '@/components/common/container';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  React.useEffect(() => {
    // Log error to an error reporting service like Sentry or Datadog
    console.error('Unhandled app error:', error);
  }, [error]);

  return (
    <Container size="sm" className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400">
        <AlertTriangle className="h-7 w-7" />
      </div>
      <h2 className="mt-4 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
        Something went wrong!
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
        An unexpected error occurred while processing your request. Please try again or contact support if the issue persists.
      </p>
      {error.digest && (
        <code className="mt-3 rounded bg-zinc-100 px-2 py-1 text-xs text-zinc-500 dark:bg-zinc-800">
          Error Digest: {error.digest}
        </code>
      )}
      <div className="mt-6 flex gap-3">
        <Button onClick={() => reset()} variant="primary">
          Try Again
        </Button>
        <Button onClick={() => router.push('/')} variant="outline">
          Return Home
        </Button>
      </div>
    </Container>
  );
}
