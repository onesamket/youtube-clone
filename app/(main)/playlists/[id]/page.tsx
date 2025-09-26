import { Suspense } from 'react';
import type { Metadata } from 'next';
import PlaylistHeader from '@/components/playlist/playlist-header';
import PlaylistVideos from '@/components/playlist/playlist-videos';
import PlaylistHeaderSkeleton from '@/components/skeletons/playlist-header-skeleton';
import PlaylistVideosSkeleton from '@/components/skeletons/playlist-videos-skeleton';
import { getPlaylistById } from '@/mocks';

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const playlist = getPlaylistById(params.id);

  if (!playlist) {
    return {
      title: 'Playlist not found - YouTube Clone',
      description: 'The requested playlist could not be found.',
    };
  }

  return {
    title: `${playlist.name} - YouTube Clone`,
    description: playlist.description || 'YouTube playlist',
  };
}

export default function PlaylistPage({ params }: { params: { id: string } }) {
  return (
    <div className="container max-w-[1200px] py-4">
      <Suspense fallback={<PlaylistHeaderSkeleton />}>
        <PlaylistHeader playlistId={params.id} />
      </Suspense>

      <div className="mt-6">
        <Suspense fallback={<PlaylistVideosSkeleton />}>
          <PlaylistVideos playlistId={params.id} />
        </Suspense>
      </div>
    </div>
  );
}
