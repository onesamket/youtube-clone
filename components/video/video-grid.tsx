'use client';

import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { getHomeVideos } from '@/mocks';

export default function VideoGrid({ category }: { category: string }) {
  const videos = getHomeVideos(category);

  if (videos.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-muted-foreground">No videos found for this category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {videos.map((video) => (
        <div key={video.id} className="group">
          {/* Video thumbnail - links to video */}
          <Link href={`/watch?v=${video.id}`} className="block">
            <div className="aspect-video relative rounded-xl overflow-hidden">
              <Image
                src={video.thumbnailUrl || '/placeholder.svg?height=180&width=320'}
                alt={video.title}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
              <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">
                {video.duration}
              </div>
            </div>
          </Link>

          <div className="mt-2 flex gap-2">
            {/* Channel avatar - links to channel */}
            <Link
              href={`/channel/${video.channel.id}`}
              className="flex-shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={video.channel.avatar || '/placeholder.svg?height=36&width=36'}
                alt={video.channel.name}
                width={36}
                height={36}
                className="rounded-full"
              />
            </Link>

            <div>
              {/* Video title - links to video */}
              <Link href={`/watch?v=${video.id}`} className="block">
                <h3 className="font-medium line-clamp-2">{video.title}</h3>
              </Link>

              {/* Channel name - links to channel */}
              <Link
                href={`/channel/${video.channel.id}`}
                className="text-sm text-muted-foreground hover:text-foreground"
                onClick={(e) => e.stopPropagation()}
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
        </div>
      ))}
    </div>
  );
}
