'use client';

import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { getRecommendedVideos } from '@/mocks';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function RecommendedVideos({ currentVideoId }: { currentVideoId: string }) {
  const videos = getRecommendedVideos(currentVideoId);

  if (videos.length === 0) {
    return <div>No recommendations available</div>;
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Recommended</h2>
      <ScrollArea className="h-[80vh] md:h-[80vh] lg:h-[70vh]">
        {/* Scrollable area for recommended videos */}
        <div className="space-y-3">
          {videos.map((video) => (
            <div key={video.id} className="flex gap-2 hover:bg-secondary/30 p-1 rounded-lg">
              <Link
                href={`/watch?v=${video.id}`}
                className="relative aspect-video w-40 rounded-lg overflow-hidden flex-shrink-0"
              >
                <Image
                  src={video.thumbnailUrl || '/placeholder.svg?height=90&width=160'}
                  alt={video.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">
                  {video.duration}
                </div>
              </Link>
              <div className="flex-1 min-w-0">
                <Link href={`/watch?v=${video.id}`}>
                  <h3 className="font-medium text-sm line-clamp-2">{video.title}</h3>
                </Link>
                <Link
                  href={`/channel/${video.channel.id}`}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  {video.channel.name}
                </Link>
                <div className="flex text-xs text-muted-foreground">
                  <span>{video.views} views</span>
                  <span className="mx-1">•</span>
                  <span>
                    {video.uploadDate
                      ? formatDistanceToNow(new Date(video.uploadDate), { addSuffix: true })
                      : 'Unknown date'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
