import { Suspense } from 'react';
import type { Metadata } from 'next';
import ShortsPlayer from '@/components/short/shorts-player';
import ShortsPlayerSkeleton from '@/components/skeletons/shorts-player-skeleton';

export const metadata: Metadata = {
  title: 'YouTube Clone - Shorts',
  description: 'Watch short videos on YouTube clone',
};

export default function ShortsPage({ searchParams }: { searchParams: { id?: string } }) {
  const shortId = searchParams.id;

  return (
    <div className="h-[calc(100vh-64px)] bg-black">
      <Suspense fallback={<ShortsPlayerSkeleton />}>
        <ShortsPlayer initialShortId={shortId} />
      </Suspense>
    </div>
  );
}
