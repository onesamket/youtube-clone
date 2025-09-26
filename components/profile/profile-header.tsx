'use client';

import { useState } from 'react';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { Pencil, Globe, LinkIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getCurrentUser } from '@/mocks';

export default function ProfileHeader() {
  const [activeTab, setActiveTab] = useState('videos');
  const user = getCurrentUser();

  const joinDate = user.joinDate
    ? formatDistanceToNow(new Date(user.joinDate), { addSuffix: true })
    : 'Unknown date';

  return (
    <div>
      {/* Channel banner */}
      <div className="relative h-[200px] md:h-[250px] lg:h-[300px] overflow-hidden">
        <Image
          src={user.bannerUrl || '/placeholder.svg?height=300&width=1200'}
          alt={`${user.name} banner`}
          fill
          className="object-cover"
        />
        <Button
          variant="outline"
          size="sm"
          className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm"
        >
          <Pencil className="h-4 w-4 mr-2" /> Customize channel
        </Button>
      </div>

      {/* User info */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 p-4">
        <Image
          src={user.avatar || '/placeholder.svg?height=80&width=80'}
          alt={user.name}
          width={80}
          height={80}
          className="rounded-full border-4 border-background -mt-10 md:mt-0 z-10"
        />

        <div className="flex-1">
          <h1 className="text-2xl font-bold">{user.name}</h1>
          <div className="flex items-center text-sm text-muted-foreground">
            <span>@{user.handle}</span>
            <span className="mx-1">•</span>
            <span>{user.subscribers} subscribers</span>
            <span className="mx-1">•</span>
            <span>Joined {joinDate}</span>
          </div>
          {user.description && (
            <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{user.description}</p>
          )}

          {user.links && (
            <div className="flex items-center gap-3 mt-2">
              {user.links.website && (
                <a
                  href={user.links.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-500 hover:text-blue-600 flex items-center gap-1"
                >
                  <Globe className="h-3 w-3" /> Website
                </a>
              )}
              {user.links.twitter && (
                <a
                  href={user.links.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-500 hover:text-blue-600 flex items-center gap-1"
                >
                  <LinkIcon className="h-3 w-3" /> Twitter
                </a>
              )}
              {user.links.instagram && (
                <a
                  href={user.links.instagram}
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
          <Button>Manage videos</Button>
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
