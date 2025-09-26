'use client';

import type React from 'react';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { MoreVertical, GripVertical, Trash2, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { getPlaylistById, removeVideoFromPlaylist, reorderPlaylistVideos } from '@/mocks';
import { useToast } from '@/components/ui/use-toast';
import { cn } from '@/lib/utils';

export default function PlaylistVideos({ playlistId }: { playlistId: string }) {
  const router = useRouter();
  const { toast } = useToast();
  const [reordering, setReordering] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [autoplayIndex, setAutoplayIndex] = useState<number | null>(null);
  const draggedItemRef = useRef<HTMLDivElement | null>(null);

  const playlist = getPlaylistById(playlistId);

  if (!playlist) {
    return <div>Playlist not found</div>;
  }

  const handleChannelClick = (e: React.MouseEvent<HTMLDivElement>, channelId: string) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(`/channel/${channelId}`);
  };

  const handleRemoveVideo = (videoId: string) => {
    try {
      removeVideoFromPlaylist(playlistId, videoId);
      toast({
        title: 'Video removed',
        description: 'The video has been removed from the playlist',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to remove video from playlist',
        variant: 'destructive',
      });
    }
  };

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    if (!reordering) return;

    setDraggedIndex(index);
    e.currentTarget.classList.add('opacity-50');
    draggedItemRef.current = e.currentTarget;

    // Required for Firefox
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', index.toString());

    // Hide the drag image in most browsers
    const dragImage = new Image();
    dragImage.src =
      'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
    e.dataTransfer.setDragImage(dragImage, 0, 0);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || !reordering) return;

    const draggedOverItem = e.currentTarget;

    // Don't replace items with themselves
    if (draggedItemRef.current === draggedOverItem) return;

    // Add visual indicator for drop target
    const allItems = document.querySelectorAll('.playlist-video-item');
    allItems.forEach((item) => {
      item.classList.remove('border-primary', 'border-2');
    });
    draggedOverItem.classList.add('border-primary', 'border-2');
  };

  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (draggedIndex === null || !reordering) return;

    e.currentTarget.classList.remove('opacity-50');

    // Remove visual indicators
    const allItems = document.querySelectorAll('.playlist-video-item');
    allItems.forEach((item) => {
      item.classList.remove('border-primary', 'border-2');
    });

    setDraggedIndex(null);
    draggedItemRef.current = null;
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, dropIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || !reordering) return;

    try {
      reorderPlaylistVideos(playlistId, draggedIndex, dropIndex);
      toast({
        title: 'Playlist updated',
        description: 'Video order has been updated',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to reorder videos',
        variant: 'destructive',
      });
    }
  };

  const handlePlayVideo = (index: number) => {
    setAutoplayIndex(index);
    router.push(`/watch?v=${playlist.videos[index].id}&playlist=${playlistId}&index=${index}`);
  };

  if (playlist.videos.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-muted-foreground">This playlist has no videos.</p>
        <Button className="mt-4" onClick={() => router.push('/')}>
          Browse videos
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Videos</h2>
        {playlist.videos.length > 1 && (
          <Button variant="outline" size="sm" onClick={() => setReordering(!reordering)}>
            {reordering ? 'Done' : 'Reorder'}
          </Button>
        )}
      </div>

      <div className="space-y-2">
        {playlist.videos.map((video, index) => (
          <div
            key={video.id}
            className={cn(
              'flex gap-4 p-2 hover:bg-secondary/30 rounded-lg cursor-pointer border border-transparent playlist-video-item',
              reordering && 'cursor-grab active:cursor-grabbing',
            )}
            onClick={() =>
              !reordering &&
              router.push(`/watch?v=${video.id}&playlist=${playlistId}&index=${index}`)
            }
            draggable={reordering}
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragEnd={handleDragEnd}
            onDrop={(e) => handleDrop(e, index)}
          >
            {reordering && (
              <div className="flex items-center cursor-grab">
                <GripVertical className="h-5 w-5 text-muted-foreground" />
              </div>
            )}

            <div className="flex-shrink-0 relative">
              <div className="absolute left-0 top-0 bg-black/80 text-white text-xs px-2 py-1 rounded-tl-lg rounded-br-lg">
                {index + 1}
              </div>
              <Image
                src={video.thumbnailUrl || '/placeholder.svg?height=90&width=160'}
                alt={video.title}
                width={160}
                height={90}
                className="rounded-lg w-40 h-[90px] object-cover"
              />
              <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">
                {video.duration}
              </div>
              {!reordering && (
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 hover:opacity-100 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlayVideo(index);
                  }}
                >
                  <Play className="h-8 w-8 text-white" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-medium line-clamp-2">{video.title}</h3>
              <div
                className="text-sm text-muted-foreground hover:text-foreground cursor-pointer"
                onClick={(e) => handleChannelClick(e, video.channel.id)}
              >
                {video.channel.name}
              </div>
              <div className="flex items-center text-xs text-muted-foreground mt-1">
                <span>{video.views} views</span>
                <span className="mx-1">•</span>
                <span>
                  {video.uploadDate
                    ? formatDistanceToNow(new Date(video.uploadDate), { addSuffix: true })
                    : 'Unknown date'}
                </span>
              </div>
            </div>

            <div className="flex items-start" onClick={(e) => e.stopPropagation()}>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                    <span className="sr-only">More options</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handleRemoveVideo(video.id)}>
                    <Trash2 className="h-4 w-4 mr-2" /> Remove from playlist
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
