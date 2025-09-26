'use client';

import type React from 'react';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Globe, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { useToast } from '@/components/ui/use-toast';
import { getPlaylistById, updatePlaylist } from '@/mocks';

interface EditPlaylistDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  playlistId: string;
}

export default function EditPlaylistDialog({
  open,
  onOpenChange,
  playlistId,
}: EditPlaylistDialogProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const playlist = getPlaylistById(playlistId);

  useEffect(() => {
    if (playlist) {
      setName(playlist.name);
      setDescription(playlist.description || '');
      setIsPublic(playlist.isPublic);
    }
  }, [playlist, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (!name.trim()) {
        throw new Error('Please enter a playlist name');
      }

      updatePlaylist(playlistId, {
        name,
        description,
        isPublic,
      });

      toast({
        title: 'Playlist updated',
        description: `"${name}" has been updated successfully`,
      });

      onOpenChange(false);
      router.refresh();
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to update playlist',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!playlist) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit playlist</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid gap-2">
            <Label htmlFor="edit-name">Name</Label>
            <Input
              id="edit-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter playlist name"
              maxLength={150}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="edit-description">Description</Label>
            <Textarea
              id="edit-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell viewers about your playlist"
              className="min-h-[100px]"
              maxLength={5000}
            />
          </div>

          <div className="grid gap-2">
            <Label>Privacy</Label>
            <RadioGroup
              value={isPublic ? 'public' : 'private'}
              onValueChange={(v) => setIsPublic(v === 'public')}
            >
              <div className="flex items-start space-x-3 space-y-0 rounded-md border p-3">
                <RadioGroupItem value="private" id="edit-private" />
                <div className="flex flex-col gap-1">
                  <Label htmlFor="edit-private" className="font-medium flex items-center gap-2">
                    <Lock className="h-4 w-4" /> Private
                  </Label>
                  <p className="text-xs text-muted-foreground">Only you can view this playlist</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 space-y-0 rounded-md border p-3">
                <RadioGroupItem value="public" id="edit-public" />
                <div className="flex flex-col gap-1">
                  <Label htmlFor="edit-public" className="font-medium flex items-center gap-2">
                    <Globe className="h-4 w-4" /> Public
                  </Label>
                  <p className="text-xs text-muted-foreground">Anyone can view this playlist</p>
                </div>
              </div>
            </RadioGroup>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || !name.trim()}>
              {isSubmitting ? 'Saving...' : 'Save'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
