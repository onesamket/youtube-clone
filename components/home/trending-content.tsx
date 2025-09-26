'use client';

import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { getHomeVideos } from '@/mocks';

export default function TrendingContent() {
  const trendingVideos = getHomeVideos('All').sort((a, b) => b.views.localeCompare(a.views));

  return (
    <div>
      <Tabs defaultValue="now">
        <TabsList className="mb-6">
          <TabsTrigger value="now">Now</TabsTrigger>
          <TabsTrigger value="music">Music</TabsTrigger>
          <TabsTrigger value="gaming">Gaming</TabsTrigger>
          <TabsTrigger value="movies">Movies</TabsTrigger>
        </TabsList>

        <TabsContent value="now" className="space-y-4">
          {trendingVideos.slice(0, 10).map((video, index) => (
            <Link
              key={video.id}
              href={`/watch?v=${video.id}`}
              className="flex flex-col md:flex-row gap-4 hover:bg-secondary/30 p-2 rounded-lg"
            >
              <div className="relative aspect-video md:w-[360px] rounded-xl overflow-hidden flex-shrink-0">
                <div className="absolute left-0 top-0 bg-black/80 text-white text-sm px-2 py-1 z-10">
                  #{index + 1} on Trending
                </div>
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
        </TabsContent>

        <TabsContent value="music" className="space-y-4">
          {trendingVideos
            .filter((video) => video.tags?.includes('Music'))
            .slice(0, 10)
            .map((video, index) => (
              <Link
                key={video.id}
                href={`/watch?v=${video.id}`}
                className="flex flex-col md:flex-row gap-4 hover:bg-secondary/30 p-2 rounded-lg"
              >
                <div className="relative aspect-video md:w-[360px] rounded-xl overflow-hidden flex-shrink-0">
                  <div className="absolute left-0 top-0 bg-black/80 text-white text-sm px-2 py-1 z-10">
                    #{index + 1} on Music
                  </div>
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
        </TabsContent>

        <TabsContent value="gaming" className="space-y-4">
          <div className="text-center py-10">
            <p className="text-muted-foreground">
              No trending gaming videos available at the moment.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="movies" className="space-y-4">
          <div className="text-center py-10">
            <p className="text-muted-foreground">No trending movies available at the moment.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
