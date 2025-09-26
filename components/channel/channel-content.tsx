'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { getVideosByChannelId, getChannelById } from '@/mocks';
import { Tabs, TabsContent } from '@/components/ui/tabs';

export default function ChannelContent({ channelId }: { channelId: string }) {
  const [activeTab, setActiveTab] = useState('videos');
  const videos = getVideosByChannelId(channelId);
  const channel = getChannelById(channelId);

  if (!channel) {
    return <div>Channel not found</div>;
  }

  return (
    <Tabs defaultValue="videos" onValueChange={setActiveTab}>
      <TabsContent value="videos" className="mt-6">
        <h2 className="text-xl font-semibold mb-4">Videos</h2>
        {videos.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-muted-foreground">This channel hasn't uploaded any videos yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {videos.map((video) => (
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
        )}
      </TabsContent>

      <TabsContent value="shorts" className="mt-6">
        <h2 className="text-xl font-semibold mb-4">Shorts</h2>
        <div className="text-center py-10">
          <p className="text-muted-foreground">This channel hasn't uploaded any shorts yet.</p>
        </div>
      </TabsContent>

      <TabsContent value="live" className="mt-6">
        <h2 className="text-xl font-semibold mb-4">Live</h2>
        <div className="text-center py-10">
          <p className="text-muted-foreground">This channel hasn't streamed live yet.</p>
        </div>
      </TabsContent>

      <TabsContent value="playlists" className="mt-6">
        <h2 className="text-xl font-semibold mb-4">Playlists</h2>
        <div className="text-center py-10">
          <p className="text-muted-foreground">This channel hasn't created any playlists yet.</p>
        </div>
      </TabsContent>

      <TabsContent value="community" className="mt-6">
        <h2 className="text-xl font-semibold mb-4">Community</h2>
        <div className="text-center py-10">
          <p className="text-muted-foreground">
            This channel hasn't posted any community updates yet.
          </p>
        </div>
      </TabsContent>

      <TabsContent value="channels" className="mt-6">
        <h2 className="text-xl font-semibold mb-4">Channels</h2>
        <div className="text-center py-10">
          <p className="text-muted-foreground">This channel hasn't featured any channels yet.</p>
        </div>
      </TabsContent>

      <TabsContent value="about" className="mt-6">
        <h2 className="text-xl font-semibold mb-4">About</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h3 className="font-medium mb-2">Description</h3>
            {channel.description ? (
              <p className="text-muted-foreground">{channel.description}</p>
            ) : (
              <p className="text-muted-foreground italic">No channel description</p>
            )}
          </div>

          <div>
            <h3 className="font-medium mb-2">Stats</h3>
            <div className="space-y-2 text-sm">
              <p>Joined: {formatDistanceToNow(new Date(channel.joinDate), { addSuffix: true })}</p>
              <p>{channel.totalViews} views</p>
              <p>{channel.subscribers} subscribers</p>
              <p>Location: {channel.location || 'Not specified'}</p>
            </div>

            <h3 className="font-medium mt-6 mb-2">Links</h3>
            {channel.links ? (
              <div className="space-y-2">
                {Object.entries(channel.links).map(([key, value]) => (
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
