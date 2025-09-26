'use client';

import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getHomeVideos } from '@/mocks';

export default function HistoryContent() {
  const historyVideos = getHomeVideos('All').slice(0, 20);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <Button variant="outline">Today</Button>
          <Button variant="ghost">Yesterday</Button>
          <Button variant="ghost">This week</Button>
          <Button variant="ghost">This month</Button>
        </div>
        <Button variant="outline" className="gap-2">
          <Trash2 className="h-4 w-4" /> Clear all watch history
        </Button>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-medium">Today</h2>
        <div className="space-y-4">
          {historyVideos.slice(0, 8).map((video) => (
            <Link
              key={video.id}
              href={`/watch?v=${video.id}`}
              className="flex flex-col md:flex-row gap-4 hover:bg-secondary/30 p-2 rounded-lg"
            >
              <div className="relative aspect-video md:w-[240px] rounded-xl overflow-hidden flex-shrink-0">
                <Image
                  src={video.thumbnailUrl || '/placeholder.svg?height=180&width=320'}
                  alt={video.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">
                  {video.duration}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium line-clamp-2">{video.title}</h3>
                <Link
                  href={`/channel/${video.channel.id}`}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {video.channel.name}
                </Link>
                <div className="flex text-xs text-muted-foreground mt-1">
                  <span>{video.views} views</span>
                  <span className="mx-1">•</span>
                  <span>
                    {video.uploadDate
                      ? formatDistanceToNow(new Date(video.uploadDate), { addSuffix: true })
                      : 'Unknown date'}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                  {video.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <h2 className="text-lg font-medium mt-8">Yesterday</h2>
        <div className="space-y-4">
          {historyVideos.slice(8, 14).map((video) => (
            <Link
              key={video.id}
              href={`/watch?v=${video.id}`}
              className="flex flex-col md:flex-row gap-4 hover:bg-secondary/30 p-2 rounded-lg"
            >
              <div className="relative aspect-video md:w-[240px] rounded-xl overflow-hidden flex-shrink-0">
                <Image
                  src={video.thumbnailUrl || '/placeholder.svg?height=180&width=320'}
                  alt={video.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">
                  {video.duration}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium line-clamp-2">{video.title}</h3>
                <Link
                  href={`/channel/${video.channel.id}`}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {video.channel.name}
                </Link>
                <div className="flex text-xs text-muted-foreground mt-1">
                  <span>{video.views} views</span>
                  <span className="mx-1">•</span>
                  <span>
                    {video.uploadDate
                      ? formatDistanceToNow(new Date(video.uploadDate), { addSuffix: true })
                      : 'Unknown date'}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                  {video.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <h2 className="text-lg font-medium mt-8">Last week</h2>
        <div className="space-y-4">
          {historyVideos.slice(14, 20).map((video) => (
            <Link
              key={video.id}
              href={`/watch?v=${video.id}`}
              className="flex flex-col md:flex-row gap-4 hover:bg-secondary/30 p-2 rounded-lg"
            >
              <div className="relative aspect-video md:w-[240px] rounded-xl overflow-hidden flex-shrink-0">
                <Image
                  src={video.thumbnailUrl || '/placeholder.svg?height=180&width=320'}
                  alt={video.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">
                  {video.duration}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium line-clamp-2">{video.title}</h3>
                <Link
                  href={`/channel/${video.channel.id}`}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {video.channel.name}
                </Link>
                <div className="flex text-xs text-muted-foreground mt-1">
                  <span>{video.views} views</span>
                  <span className="mx-1">•</span>
                  <span>
                    {video.uploadDate
                      ? formatDistanceToNow(new Date(video.uploadDate), { addSuffix: true })
                      : 'Unknown date'}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                  {video.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
