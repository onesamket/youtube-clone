import { Suspense } from 'react';
import type { Metadata } from 'next';
import TrendingContent from '@/components/home/trending-content';
import TrendingContentSkeleton from '@/components/skeletons/trending-content-skeleton';

export const metadata: Metadata = {
  title: 'YouTube Clone - Trending',
  description: 'Trending videos on YouTube clone',
};

export default function TrendingPage() {
  return (
    <div className="container max-w-[1200px] py-4">
      <h1 className="text-2xl font-bold mb-6">Trending</h1>
      <Suspense fallback={<TrendingContentSkeleton />}>
        <TrendingContent />
      </Suspense>
    </div>
  );
}
