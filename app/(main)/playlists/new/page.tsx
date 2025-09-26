import { Suspense } from 'react';
import type { Metadata } from 'next';
import CreatePlaylistForm from '@/components/playlist/create-playlist-form';
import CreatePlaylistFormSkeleton from '@/components/skeletons/create-playlist-form-skeleton';

export const metadata: Metadata = {
  title: 'YouTube Clone - Create Playlist',
  description: 'Create a new playlist on YouTube clone',
};

export default function CreatePlaylistPage({ searchParams }: { searchParams: { video?: string } }) {
  const videoId = searchParams.video;

  return (
    <div className="container max-w-[800px] py-6">
      <h1 className="text-2xl font-bold mb-6">Create playlist</h1>
      <Suspense fallback={<CreatePlaylistFormSkeleton />}>
        <CreatePlaylistForm initialVideoId={videoId} />
      </Suspense>
    </div>
  );
}
