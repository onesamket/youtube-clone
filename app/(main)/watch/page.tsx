import { Suspense } from 'react';
import type { Metadata } from 'next';
import VideoPlayer from '@/components/video/video-player';
import VideoInfo from '@/components/video/video-info';
import VideoComments from '@/components/video/video-comments';
import RecommendedVideos from '@/components/home/recommended-videos';
import VideoInfoSkeleton from '@/components/skeletons/video-info-skeleton';
import VideoCommentsSkeleton from '@/components/skeletons/video-comments-skeleton';
import RecommendedVideosSkeleton from '@/components/skeletons/recommended-videos-skeleton';
import { getVideoById } from '@/mocks';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: { v?: string };
}): Promise<Metadata> {
  const videoId = searchParams.v;
  const video = videoId ? getVideoById(videoId) : null;

  if (!video) {
    return {
      title: 'Video not found - YouTube Clone',
      description: 'The requested video could not be found.',
    };
  }

  return {
    title: `${video.title} - YouTube Clone`,
    description: video.description,
  };
}

export default function WatchPage({
  searchParams,
}: {
  searchParams: { v?: string; playlist?: string; index?: string };
}) {
  const videoId = searchParams.v;
  const playlistId = searchParams.playlist;
  const indexParam = searchParams.index;

  if (!videoId) {
    return (
      <div className="container max-w-[1200px] py-8">
        <div className="text-center py-10">
          <h1 className="text-2xl font-bold mb-4">Video not found</h1>
          <p className="text-muted-foreground">The requested video could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-[1800px] py-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <VideoPlayer videoId={videoId} />
          <Suspense fallback={<VideoInfoSkeleton />}>
            <VideoInfo videoId={videoId} />
          </Suspense>
          <Suspense fallback={<VideoCommentsSkeleton />}>
            <VideoComments videoId={videoId} />
          </Suspense>
        </div>
        <div>
          <Suspense fallback={<RecommendedVideosSkeleton />}>
            <RecommendedVideos currentVideoId={videoId} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
