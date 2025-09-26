'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { ThumbsUp, ThumbsDown, Share, Download, MoreHorizontal, Bell, BellOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { getVideoById, getChannelById } from '@/mocks';
import { cn } from '@/lib/utils';
import SaveToPlaylistButton from '@/components/playlist/save-to-playlist-button';

export default function VideoInfo({ videoId }: { videoId: string }) {
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [hasLiked, setHasLiked] = useState(false);
  const [hasDisliked, setHasDisliked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  const video = getVideoById(videoId);
  const channel = video ? getChannelById(video.channel.id) : null;

  if (!video || !channel) {
    return <div>Video not found</div>;
  }

  // Initialize likes count from video data
  useEffect(() => {
    setLikesCount(video.likes || 0);
  }, [video.likes]);

  const handleLike = () => {
    if (hasLiked) {
      setHasLiked(false);
      setLikesCount(likesCount - 1);
    } else {
      setHasLiked(true);
      setLikesCount(likesCount + 1);
      if (hasDisliked) {
        setHasDisliked(false);
      }
    }
  };

  const handleDislike = () => {
    if (hasDisliked) {
      setHasDisliked(false);
    } else {
      setHasDisliked(true);
      if (hasLiked) {
        setHasLiked(false);
        setLikesCount(likesCount - 1);
      }
    }
  };

  const toggleSubscription = () => {
    setIsSubscribed(!isSubscribed);
  };

  const formatLikesCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <div>
      <h1 className="text-xl font-bold">{video.title}</h1>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-2 gap-4">
        <div className="flex items-center">
          <Link href={`/channel/${channel.id}`} className="flex items-center gap-2">
            <Image
              src={channel.avatar || '/placeholder.svg?height=40&width=40'}
              alt={channel.name}
              width={40}
              height={40}
              className="rounded-full"
            />
            <div>
              <p className="font-medium">{channel.name}</p>
              <p className="text-xs text-muted-foreground">{channel.subscribers} subscribers</p>
            </div>
          </Link>
          <Button
            variant={isSubscribed ? 'default' : 'outline'}
            size="sm"
            className="ml-4"
            onClick={toggleSubscription}
          >
            {isSubscribed ? 'Subscribed' : 'Subscribe'}
          </Button>
          {isSubscribed && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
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

        <div className="flex flex-wrap gap-2">
          <div className="flex rounded-full bg-secondary">
            <Button
              variant="ghost"
              size="sm"
              className={cn('rounded-l-full rounded-r-none gap-1 pr-3', hasLiked && 'text-primary')}
              onClick={handleLike}
            >
              <ThumbsUp className="h-4 w-4" />
              {formatLikesCount(likesCount)}
            </Button>
            <Separator orientation="vertical" className="h-8 my-auto" />
            <Button
              variant="ghost"
              size="sm"
              className={cn('rounded-r-full rounded-l-none pl-3', hasDisliked && 'text-primary')}
              onClick={handleDislike}
            >
              <ThumbsDown className="h-4 w-4" />
            </Button>
          </div>

          <SaveToPlaylistButton videoId={videoId} />

          <Button variant="secondary" size="sm" className="rounded-full gap-1">
            <Share className="h-4 w-4" /> Share
          </Button>

          <Button variant="secondary" size="sm" className="rounded-full gap-1">
            <Download className="h-4 w-4" /> Download
          </Button>

          <Button variant="ghost" size="icon" className="rounded-full">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-4 bg-secondary/50 rounded-lg p-3">
        <div className="flex text-sm text-muted-foreground">
          <span>{video.views} views</span>
          <span className="mx-1">•</span>
          <span>
            {video.uploadDate
              ? formatDistanceToNow(new Date(video.uploadDate), { addSuffix: true })
              : 'Unknown date'}
          </span>
          {video.tags && video.tags.length > 0 && (
            <>
              <span className="mx-1">•</span>
              <div className="flex flex-wrap gap-1">
                {video.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?q=${tag}`}
                    className="text-blue-500 hover:text-blue-600"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>

        <div
          className={cn(
            'mt-2 text-sm whitespace-pre-line',
            !isDescriptionExpanded && 'line-clamp-2',
          )}
        >
          {video.description}
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="mt-1 h-auto p-0 text-sm font-medium"
          onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
        >
          {isDescriptionExpanded ? 'Show less' : 'Show more'}
        </Button>
      </div>
    </div>
  );
}
