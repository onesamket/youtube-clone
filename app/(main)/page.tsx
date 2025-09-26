import HomeCategories from '@/components/home/home-categories';
import VideoGridSkeleton from '@/components/skeletons/video-grid-skeleton';
import VideoGrid from '@/components/video/video-grid';
import type { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'YouTube Clone - Home',
  description: 'A YouTube clone built with Next.js and Tailwind CSS',
};

export default function HomePage({
  searchParams,
}: {
  searchParams: {
    category?: string;
  };
}) {
  const category = searchParams.category || 'All';

  return (
    <div className="container max-w-[1800px] py-4">
      <HomeCategories selectedCategory={category} />
      <Suspense fallback={<VideoGridSkeleton />}>
        <VideoGrid category={category} />
      </Suspense>
    </div>
  );
}
