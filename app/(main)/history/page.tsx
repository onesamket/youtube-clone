import { Suspense } from 'react';
import type { Metadata } from 'next';
import HistoryContent from '@/components/history/history-content';
import HistoryContentSkeleton from '@/components/skeletons/history-content-skeleton';

export const metadata: Metadata = {
  title: 'YouTube Clone - History',
  description: 'Your YouTube watch history',
};

export default function HistoryPage() {
  return (
    <div className="container max-w-[1200px] py-4">
      <h1 className="text-2xl font-bold mb-6">Watch history</h1>
      <Suspense fallback={<HistoryContentSkeleton />}>
        <HistoryContent />
      </Suspense>
    </div>
  );
}
