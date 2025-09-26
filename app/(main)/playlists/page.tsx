import { Suspense } from 'react';
import type { Metadata } from 'next';
import PlaylistsGrid from '@/components/playlist/playlists-grid';
import PlaylistsGridSkeleton from '@/components/skeletons/playlists-grid-skeleton';

export const metadata: Metadata = {
  title: 'YouTube Clone - Your Playlists',
  description: 'Manage your YouTube playlists',
};

export default function PlaylistsPage() {
  return (
    <div className="container max-w-[1200px] py-6">
      <h1 className="text-2xl font-bold mb-6">Your playlists</h1>
      <Suspense fallback={<PlaylistsGridSkeleton />}>
        <PlaylistsGrid />
      </Suspense>
    </div>
  );
}
