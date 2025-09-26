'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();

  useEffect(() => {
    console.error('Global error:', error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background text-center">
      <h1 className="text-2xl font-bold text-red-600">Something went wrong</h1>
      <p className="text-muted-foreground mt-2">{error.message}</p>
      <div className="mt-4 flex gap-4">
        <Button onClick={() => reset()}>Try Again</Button>
        <Button variant="secondary" onClick={() => router.push('/')}>
          Go to Home
        </Button>
      </div>
    </div>
  );
}
