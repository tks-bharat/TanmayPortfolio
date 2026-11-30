'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global application error:', error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-[#f6f4f0] text-[#171412] min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <h2 className="text-2xl font-bold mb-3">Something went wrong</h2>
        <p className="text-[#77716e] mb-6 max-w-md text-sm">
          An unexpected application error occurred.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="px-5 py-2.5 rounded-full bg-[#171412] text-[#f6f4f0] hover:bg-[#ff4829] transition-colors text-xs font-semibold uppercase tracking-wider"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
