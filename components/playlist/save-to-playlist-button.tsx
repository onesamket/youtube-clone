'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AirplayIcon as PlaylistAdd, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
  getUserPlaylists,
  isVideoInPlaylist,
  addVideoToPlaylist,
  removeVideoFromPlaylist,
} from '@/mocks';
import { useToast } from '@/components/ui/use-toast';

export default function SaveToPlaylistButton({ videoId }: { videoId: string }) {
  const router = useRouter();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [playlists, setPlaylists] = useState(getUserPlaylists());
  const [checkedPlaylists, setCheckedPlaylists] = useState<Record<string, boolean>>({});

  // Initialize checked state based on which playlists already contain the video
  useEffect(() => {
    const initialCheckedState: Record<string, boolean> = {};
    playlists.forEach((playlist) => {
      initialCheckedState[playlist.id] = isVideoInPlaylist(playlist.id, videoId);
    });
    setCheckedPlaylists(initialCheckedState);
  }, [playlists, videoId]);

  const handleCheckboxChange = (playlistId: string, checked: boolean) => {
    try {
      if (checked) {
        addVideoToPlaylist(playlistId, videoId);
      } else {
        removeVideoFromPlaylist(playlistId, videoId);
      }

      setCheckedPlaylists({
        ...checkedPlaylists,
        [playlistId]: checked,
      });

      toast({
        title: checked ? 'Added to playlist' : 'Removed from playlist',
        description: `Video has been ${checked ? 'added to' : 'removed from'} the playlist`,
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update playlist',
        variant: 'destructive',
      });
    }
  };

  const handleCreatePlaylist = () => {
    setOpen(false);
    router.push(`/playlists/new?video=${videoId}`);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary" size="sm" className="rounded-full gap-1">
          <PlaylistAdd className="h-4 w-4" /> Save
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Save to playlist</DialogTitle>
        </DialogHeader>
        <div className="mt-4 space-y-4">
          {playlists.length > 0 ? (
            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
              {playlists.map((playlist) => (
                <div key={playlist.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={playlist.id}
                    checked={checkedPlaylists[playlist.id] || false}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange(playlist.id, checked as boolean)
                    }
                  />
                  <Label htmlFor={playlist.id} className="flex-1 cursor-pointer">
                    {playlist.name}
                  </Label>
                  <span className="text-xs text-muted-foreground">
                    {playlist.videos.length} videos
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-4">No playlists found</p>
          )}

          <Separator />

          <Button onClick={handleCreatePlaylist} variant="outline" className="w-full">
            <Plus className="h-4 w-4 mr-2" /> Create new playlist
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
