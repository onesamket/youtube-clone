'use client';

import { Button } from '@/components/ui/button';
import { getHomeVideos, getUserPlaylists } from '@/mocks';
import { formatDistanceToNow } from 'date-fns';
import { Clock, History, PlaySquare } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { LikedVideosSection } from './liked-videos-section';
import { PlayListSection } from './playlist-section';
import { Playlist } from '@/types/playlist';

export default function LibraryContent() {
  const playlists = getUserPlaylists();
  const recentVideos = getHomeVideos('All').slice(0, 8);

  return (
    <div className="space-y-8">
      {/* History section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5" />
            <h2 className="text-xl font-semibold">History</h2>
          </div>
          <Button variant="link" asChild>
            <Link href="/history">See all</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {recentVideos.slice(0, 4).map((video) => (
            <div key={video.id} className="group">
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
              <Link href={`/watch?v=${video.id}`} className="block">
                <h3 className="font-medium mt-2 line-clamp-2">{video.title}</h3>
              </Link>
              <Link
                href={`/channel/${video.channel.id}`}
                className="text-sm text-muted-foreground hover:text-foreground"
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
          ))}
        </div>
      </div>

      {/* Watch Later section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            <h2 className="text-xl font-semibold">Watch Later</h2>
          </div>
          <Button variant="link" asChild>
            <Link href="/watch-later">See all</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {recentVideos.slice(4, 8).map((video) => (
            <div key={video.id} className="group">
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
              <Link href={`/watch?v=${video.id}`} className="block">
                <h3 className="font-medium mt-2 line-clamp-2">{video.title}</h3>
              </Link>
              <Link
                href={`/channel/${video.channel.id}`}
                className="text-sm text-muted-foreground hover:text-foreground"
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
          ))}
        </div>
      </div>

      {/* Playlists section */}
      <PlayListSection playlists={playlists as Playlist} />

      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <PlaySquare className="h-5 w-5" />
            <h2 className="text-xl font-semibold">Your videos</h2>
          </div>
          <Button variant="link" asChild>
            <Link href="/your-videos">See all</Link>
          </Button>
        </div>

        <div className="text-center py-6 bg-secondary/20 rounded-lg">
          <p className="text-muted-foreground">You haven't uploaded any videos yet.</p>
          <Button className="mt-4" asChild>
            <Link href="/upload">Upload a video</Link>
          </Button>
        </div>
      </div>
      {/* liked video sections */}
      <LikedVideosSection likedVideos={recentVideos} />
    </div>
  );
}
