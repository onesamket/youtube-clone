'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { getUserPlaylists } from '@/mocks';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function ProfileContent() {
  const [activeTab, setActiveTab] = useState('videos');
  const playlists = getUserPlaylists();

  return (
    <Tabs defaultValue="videos" onValueChange={setActiveTab}>
      <TabsContent value="videos" className="mt-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Your videos</h2>
          <Button variant="outline" asChild>
            <Link href="/upload">
              <PlusCircle className="h-4 w-4 mr-2" /> Upload video
            </Link>
          </Button>
        </div>
        <div className="text-center py-10">
          <p className="text-muted-foreground">You haven't uploaded any videos yet.</p>
          <Button className="mt-4" asChild>
            <Link href="/upload">Upload a video</Link>
          </Button>
        </div>
      </TabsContent>

      <TabsContent value="shorts" className="mt-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Your shorts</h2>
          <Button variant="outline">
            <PlusCircle className="h-4 w-4 mr-2" /> Create short
          </Button>
        </div>
        <div className="text-center py-10">
          <p className="text-muted-foreground">You haven't created any shorts yet.</p>
          <Button className="mt-4">Create a short</Button>
        </div>
      </TabsContent>

      <TabsContent value="live" className="mt-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Your live streams</h2>
          <Button variant="outline">
            <PlusCircle className="h-4 w-4 mr-2" /> Go live
          </Button>
        </div>
        <div className="text-center py-10">
          <p className="text-muted-foreground">You haven't streamed live yet.</p>
          <Button className="mt-4">Go live</Button>
        </div>
      </TabsContent>

      <TabsContent value="playlists" className="mt-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Your playlists</h2>
          <Button variant="outline" asChild>
            <Link href="/playlists/new">
              <PlusCircle className="h-4 w-4 mr-2" /> Create playlist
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
                      src={
                        playlist.videos[0].thumbnailUrl || '/placeholder.svg?height=180&width=320'
                      }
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
                </div>
                <h3 className="font-medium mt-2 line-clamp-1">{playlist.name}</h3>
                <p className="text-sm text-muted-foreground">
                  Updated {formatDistanceToNow(playlist.updatedAt, { addSuffix: true })}
                </p>
              </Link>
            ))}
          </div>
        )}
      </TabsContent>

      <TabsContent value="community" className="mt-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Community posts</h2>
          <Button variant="outline">
            <PlusCircle className="h-4 w-4 mr-2" /> Create post
          </Button>
        </div>
        <div className="text-center py-10">
          <p className="text-muted-foreground">You haven't created any community posts yet.</p>
          <Button className="mt-4">Create a post</Button>
        </div>
      </TabsContent>

      <TabsContent value="channels" className="mt-6">
        <h2 className="text-xl font-semibold mb-4">Featured channels</h2>
        <div className="text-center py-10">
          <p className="text-muted-foreground">You haven't featured any channels yet.</p>
          <Button className="mt-4">Feature channels</Button>
        </div>
      </TabsContent>

      <TabsContent value="about" className="mt-6">
        <h2 className="text-xl font-semibold mb-4">About</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h3 className="font-medium mb-2">Description</h3>
            {getCurrentUser().description ? (
              <p className="text-muted-foreground">{getCurrentUser().description}</p>
            ) : (
              <p className="text-muted-foreground italic">No channel description</p>
            )}
          </div>

          <div>
            <h3 className="font-medium mb-2">Stats</h3>
            <div className="space-y-2 text-sm">
              <p>
                Joined:{' '}
                {formatDistanceToNow(new Date(getCurrentUser().joinDate), { addSuffix: true })}
              </p>
              <p>{getCurrentUser().subscribers} subscribers</p>
              <p>Location: {getCurrentUser().location || 'Not specified'}</p>
            </div>

            <h3 className="font-medium mt-6 mb-2">Links</h3>
            {getCurrentUser().links ? (
              <div className="space-y-2">
                {Object.entries(getCurrentUser().links).map(([key, value]) => (
                  <a
                    key={key}
                    href={value as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-blue-500 hover:text-blue-600"
                  >
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground italic">No links added</p>
            )}
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}

function getCurrentUser() {
  return {
    id: 'user123',
    name: 'John Doe',
    handle: 'johndoe',
    email: 'john.doe@example.com',
    avatar: '/placeholder.svg?height=150&width=150',
    bannerUrl: '/placeholder.svg?height=300&width=1200',
    joinDate: '2018-05-12T00:00:00.000Z',
    subscribers: '1.2K',
    location: 'New York, USA',
    description:
      'Tech enthusiast and content creator. I make videos about web development, programming, and tech reviews.',
    links: {
      website: 'https://johndoe.dev',
      twitter: 'https://twitter.com/johndoe',
      instagram: 'https://instagram.com/johndoe',
      github: 'https://github.com/johndoe',
    },
  };
}
