'use client';

import { useEffect, useState } from 'react';

const RELOAD_STORAGE_KEY = 'thundermac_chunk_reload_at';
const RELOAD_COOLDOWN_MS = 10_000;

function isChunkLoadError(error: Error): boolean {
  const message = error?.message ?? '';
  return (
    error?.name === 'ChunkLoadError' ||
    /loading chunk|failed to fetch dynamically imported module|importing a module script failed|chunkloaderror/i.test(
      message
    )
  );
}

interface ErrorFallbackProps {
  error: Error & { digest?: string };
  reset?: () => void;
}

/**
 * Shared client error boundary UI that auto-reloads once on stale chunk errors
 * and provides manual recovery actions.
 */
export default function ErrorFallback({ error, reset }: ErrorFallbackProps) {
  const [isReloading, setIsReloading] = useState(false);

  useEffect(() => {
    console.error('Client error boundary caught:', error);

    if (!isChunkLoadError(error)) return;

    try {
      const lastReload = Number(sessionStorage.getItem(RELOAD_STORAGE_KEY) ?? '0');
      const now = Date.now();
      if (now - lastReload > RELOAD_COOLDOWN_MS) {
        sessionStorage.setItem(RELOAD_STORAGE_KEY, String(now));
        setIsReloading(true);
        window.location.reload();
      }
    } catch {
      // sessionStorage may be unavailable in restricted browsing modes
    }
  }, [error]);

  return (
    <div
      style={{
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        backgroundColor: '#F5F5F7',
        color: '#1D1D1F',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          maxWidth: '420px',
          width: '100%',
          backgroundColor: '#FFFFFF',
          borderRadius: '20px',
          padding: '32px 24px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
        }}
      >
        <h1 style={{ fontSize: '22px', fontWeight: 600, margin: '0 0 10px' }}>
          {isReloading ? 'Refreshing page…' : 'Something went wrong'}
        </h1>
        <p style={{ fontSize: '15px', color: '#6E6E73', lineHeight: 1.5, margin: '0 0 24px' }}>
          {isReloading
            ? 'A new version of the site is available. Reloading now.'
            : 'We encountered an unexpected issue loading this page. Please reload to continue.'}
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              backgroundColor: '#0071E3',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '9999px',
              padding: '10px 22px',
              fontSize: '15px',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            Reload Page
          </button>

          {reset && (
            <button
              type="button"
              onClick={reset}
              style={{
                backgroundColor: '#E8E8ED',
                color: '#1D1D1F',
                border: 'none',
                borderRadius: '9999px',
                padding: '10px 22px',
                fontSize: '15px',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
