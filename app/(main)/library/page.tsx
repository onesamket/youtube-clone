import { Suspense } from 'react';
import type { Metadata } from 'next';
import LibraryContent from '@/components/library/library-content';
import LibraryContentSkeleton from '@/components/skeletons/library-content-skeleton';

export const metadata: Metadata = {
  title: 'YouTube Clone - Library',
  description: 'Your YouTube library',
};

export default function LibraryPage() {
  return (
    <div className="container max-w-[1200px] py-4">
      <h1 className="text-2xl font-bold mb-6">Library</h1>
      <Suspense fallback={<LibraryContentSkeleton />}>
        <LibraryContent />
      </Suspense>
    </div>
  );
}
