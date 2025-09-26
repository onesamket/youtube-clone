'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { MoreVertical, Pencil, Trash2, Play, Shuffle, Globe, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { getPlaylistById, deletePlaylist } from '@/mocks';
import { useToast } from '@/components/ui/use-toast';
import EditPlaylistDialog from '@/components/playlist/edit-playlist-dialog';

export default function PlaylistHeader({ playlistId }: { playlistId: string }) {
  const router = useRouter();
  const { toast } = useToast();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isAutoplayEnabled, setIsAutoplayEnabled] = useState(true);

  const playlist = getPlaylistById(playlistId);

  if (!playlist) {
    return (
      <div className="p-4">
        <h1 className="text-2xl font-bold">Playlist not found</h1>
      </div>
    );
  }

  const handleDeletePlaylist = () => {
    try {
      deletePlaylist(playlistId);
      toast({
        title: 'Playlist deleted',
        description: `"${playlist.name}" has been deleted`,
      });
      router.push('/playlists');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete playlist',
        variant: 'destructive',
      });
    }
  };

  const handlePlayAll = () => {
    if (playlist.videos.length > 0) {
      router.push(
        `/watch?v=${playlist.videos[0].id}&playlist=${playlistId}&index=0&autoplay=${isAutoplayEnabled ? '1' : '0'}`,
      );
    }
  };

  const handleShufflePlay = () => {
    if (playlist.videos.length > 0) {
      const randomIndex = Math.floor(Math.random() * playlist.videos.length);
      router.push(
        `/watch?v=${playlist.videos[randomIndex].id}&playlist=${playlistId}&index=${randomIndex}&shuffle=1&autoplay=${isAutoplayEnabled ? '1' : '0'}`,
      );
    }
  };

  const totalDuration = playlist.videos.reduce((total, video) => {
    // Parse duration like "5:47" into seconds
    const parts = video.duration.split(':').map(Number);
    const seconds =
      parts.length === 2 ? parts[0] * 60 + parts[1] : parts[0] * 3600 + parts[1] * 60 + parts[2];
    return total + seconds;
  }, 0);

  // Format total duration
  const formatTotalDuration = () => {
    const hours = Math.floor(totalDuration / 3600);
    const minutes = Math.floor((totalDuration % 3600) / 60);

    if (hours > 0) {
      return `${hours} hour${hours !== 1 ? 's' : ''} ${minutes} minute${minutes !== 1 ? 's' : ''}`;
    }
    return `${minutes} minute${minutes !== 1 ? 's' : ''}`;
  };

  return (
    <>
      <div className="bg-secondary/20 p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="relative aspect-video md:w-[360px] rounded-xl overflow-hidden bg-secondary/30">
            {playlist.videos.length > 0 ? (
              <Image
                src={playlist.videos[0].thumbnailUrl || '/placeholder.svg?height=180&width=320'}
                alt={playlist.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-muted-foreground">No videos</p>
              </div>
            )}
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <p className="text-white font-medium text-xl">{playlist.videos.length} videos</p>
            </div>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold">{playlist.name}</h1>
              {playlist.isPublic ? (
                <Globe className="h-5 w-5 text-muted-foreground" />
              ) : (
                <Lock className="h-5 w-5 text-muted-foreground" />
              )}
            </div>

            {playlist.description && (
              <p className="mt-2 text-muted-foreground">{playlist.description}</p>
            )}

            <div className="mt-4 text-sm text-muted-foreground">
              <p>
                {playlist.videos.length} {playlist.videos.length === 1 ? 'video' : 'videos'} •{' '}
                {formatTotalDuration()} • Updated{' '}
                {formatDistanceToNow(playlist.updatedAt, { addSuffix: true })}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                disabled={playlist.videos.length === 0}
                className="gap-2"
                onClick={handlePlayAll}
              >
                <Play className="h-4 w-4" /> Play all
              </Button>
              <Button
                variant="outline"
                disabled={playlist.videos.length < 2}
                className="gap-2"
                onClick={handleShufflePlay}
              >
                <Shuffle className="h-4 w-4" /> Shuffle
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setIsEditDialogOpen(true)}>
                    <Pencil className="h-4 w-4 mr-2" /> Edit playlist
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setIsAutoplayEnabled(!isAutoplayEnabled)}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center">
                      <Play className="h-4 w-4 mr-2" /> Autoplay
                    </div>
                    <div
                      className={`h-4 w-8 rounded-full relative ${isAutoplayEnabled ? 'bg-primary' : 'bg-muted'}`}
                    >
                      <div
                        className={`absolute h-3 w-3 rounded-full bg-white top-0.5 transition-all ${isAutoplayEnabled ? 'right-0.5' : 'left-0.5'}`}
                      ></div>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => setIsDeleteDialogOpen(true)}
                    className="text-destructive focus:text-destructive"
                  >
                    <Trash2 className="h-4 w-4 mr-2" /> Delete playlist
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      <EditPlaylistDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        playlistId={playlistId}
      />

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete playlist</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{playlist.name}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeletePlaylist}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
