'use client';

import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { Plus, Lock, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getUserPlaylists } from '@/mocks';

export default function PlaylistsGrid() {
  const playlists = getUserPlaylists();

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <p className="text-muted-foreground">{playlists.length} playlists</p>
        <Button asChild>
          <Link href="/playlists/new">
            <Plus className="h-4 w-4 mr-2" /> Create playlist
          </Link>
        </Button>
      </div>

      {playlists.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-muted-foreground">You haven't created any playlists yet.</p>
          <Button className="mt-4" asChild>
            <Link href="/playlists/new">Create a playlist</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {playlists.map((playlist) => (
            <Link key={playlist.id} href={`/playlists/${playlist.id}`} className="group">
              <div className="relative aspect-video rounded-lg overflow-hidden bg-secondary/30">
                {playlist.videos.length > 0 ? (
                  <Image
                    src={playlist.videos[0].thumbnailUrl || '/placeholder.svg?height=180&width=320'}
                    alt={playlist.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-muted-foreground">No videos</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white font-medium">{playlist.videos.length} videos</p>
                </div>
                <div className="absolute top-2 right-2">
                  {playlist.isPublic ? (
                    <Globe className="h-4 w-4 text-white" />
                  ) : (
                    <Lock className="h-4 w-4 text-white" />
                  )}
                </div>
              </div>
              <h3 className="font-medium mt-2 line-clamp-1">{playlist.name}</h3>
              <p className="text-sm text-muted-foreground">
                Updated {formatDistanceToNow(playlist.updatedAt, { addSuffix: true })}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
