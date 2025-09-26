import { Suspense } from 'react';
import type { Metadata } from 'next';
import SearchResults from '@/components/search/results';
import SearchResultsSkeleton from '@/components/skeletons/search-results-skeleton';

export const metadata: Metadata = {
  title: 'YouTube Clone - Search Results',
  description: 'Search results for YouTube clone',
};

export default function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const query = searchParams.q || '';

  return (
    <div className="container max-w-[1200px] py-4">
      <Suspense fallback={<SearchResultsSkeleton />}>
        <SearchResults query={query} />
      </Suspense>
    </div>
  );
}
