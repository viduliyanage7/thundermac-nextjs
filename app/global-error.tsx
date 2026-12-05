'use client';

import ErrorFallback from '@/components/ErrorFallback';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, backgroundColor: '#F5F5F7' }}>
        <ErrorFallback error={error} reset={reset} />
      </body>
    </html>
  );
}
