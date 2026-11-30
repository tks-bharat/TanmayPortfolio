'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center bg-[#f6f4f0] text-[#171412]">
      <h2 className="text-2xl font-bold mb-3">Something went wrong</h2>
      <p className="text-[#77716e] mb-6 max-w-md text-sm">
        An unexpected error occurred while rendering this page.
      </p>
      <Button
        onClick={() => reset()}
        className="rounded-full bg-[#171412] text-[#f6f4f0] hover:bg-[#ff4829]"
      >
        Try again
      </Button>
    </div>
  );
}
