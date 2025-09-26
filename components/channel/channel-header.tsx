'use client';

import { useState } from 'react';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { Bell, BellOff, Globe, LinkIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { getChannelById } from '@/mocks';

export default function ChannelHeader({ channelId }: { channelId: string }) {
  const [activeTab, setActiveTab] = useState('videos');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const channel = getChannelById(channelId);

  if (!channel) {
    return (
      <div className="p-4">
        <h1 className="text-2xl font-bold">Channel not found</h1>
      </div>
    );
  }

  const joinDate = channel.joinDate
    ? formatDistanceToNow(new Date(channel.joinDate), { addSuffix: true })
    : 'Unknown date';

  return (
    <div>
      {/* Channel banner */}
      <div className="relative h-[200px] md:h-[250px] lg:h-[300px] overflow-hidden">
        <Image
          src={channel.bannerUrl || '/placeholder.svg?height=300&width=1200'}
          alt={`${channel.name} banner`}
          fill
          className="object-cover"
        />
      </div>

      {/* Channel info */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 p-4">
        <Image
          src={channel.avatar || '/placeholder.svg?height=80&width=80'}
          alt={channel.name}
          width={80}
          height={80}
          className="rounded-full border-4 border-background -mt-10 md:mt-0 z-10"
        />

        <div className="flex-1">
          <h1 className="text-2xl font-bold">{channel.name}</h1>
          <div className="flex items-center text-sm text-muted-foreground">
            <span>@{channel.handle}</span>
            <span className="mx-1">•</span>
            <span>{channel.subscribers} subscribers</span>
            <span className="mx-1">•</span>
            <span>{channel.videoCount} videos</span>
          </div>
          {channel.description && (
            <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{channel.description}</p>
          )}

          {channel.links && (
            <div className="flex items-center gap-3 mt-2">
              {channel.links.website && (
                <a
                  href={channel.links.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-500 hover:text-blue-600 flex items-center gap-1"
                >
                  <Globe className="h-3 w-3" /> Website
                </a>
              )}
              {channel.links.twitter && (
                <a
                  href={channel.links.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-500 hover:text-blue-600 flex items-center gap-1"
                >
                  <LinkIcon className="h-3 w-3" /> Twitter
                </a>
              )}
              {channel.links.instagram && (
                <a
                  href={channel.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-500 hover:text-blue-600 flex items-center gap-1"
                >
                  <LinkIcon className="h-3 w-3" /> Instagram
                </a>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 mt-2 md:mt-0">
          <Button
            variant={isSubscribed ? 'default' : 'outline'}
            onClick={() => setIsSubscribed(!isSubscribed)}
          >
            {isSubscribed ? 'Subscribed' : 'Subscribe'}
          </Button>
          {isSubscribed && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Bell className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Bell className="h-4 w-4 mr-2" /> All notifications
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <BellOff className="h-4 w-4 mr-2" /> Turn off notifications
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {/* Channel tabs */}
      <div className="border-b">
        <Tabs defaultValue="videos" className="px-4" onValueChange={setActiveTab}>
          <TabsList className="h-10">
            <TabsTrigger value="videos" className="px-4">
              Videos
            </TabsTrigger>
            <TabsTrigger value="shorts" className="px-4">
              Shorts
            </TabsTrigger>
            <TabsTrigger value="live" className="px-4">
              Live
            </TabsTrigger>
            <TabsTrigger value="playlists" className="px-4">
              Playlists
            </TabsTrigger>
            <TabsTrigger value="community" className="px-4">
              Community
            </TabsTrigger>
            <TabsTrigger value="channels" className="px-4">
              Channels
            </TabsTrigger>
            <TabsTrigger value="about" className="px-4">
              About
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
}
