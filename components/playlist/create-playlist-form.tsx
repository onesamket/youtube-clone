'use client';

import type React from 'react';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Globe, Lock, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/components/ui/use-toast';
import { createPlaylist, getVideoById } from '@/mocks';

export default function CreatePlaylistForm({ initialVideoId }: { initialVideoId?: string }) {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialVideo = initialVideoId ? getVideoById(initialVideoId) : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (!name.trim()) {
        throw new Error('Please enter a playlist name');
      }

      const playlist = createPlaylist({
        name,
        description,
        isPublic,
        initialVideoId,
      });

      toast({
        title: 'Playlist created',
        description: `"${playlist.name}" has been created successfully`,
      });

      router.push(`/playlists/${playlist.id}`);
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to create playlist',
        variant: 'destructive',
      });
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-card border rounded-lg shadow-sm p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-2">
          <Label htmlFor="name">Name (required)</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter playlist name"
            maxLength={150}
            required
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Tell viewers about your playlist"
            className="min-h-[100px]"
            maxLength={5000}
          />
        </div>

        <div className="grid gap-4">
          <Label>Privacy</Label>
          <RadioGroup
            value={isPublic ? 'public' : 'private'}
            onValueChange={(v) => setIsPublic(v === 'public')}
          >
            <div className="flex items-start space-x-3 space-y-0 rounded-md border p-4">
              <RadioGroupItem value="private" id="private" />
              <div className="flex flex-col gap-1">
                <Label htmlFor="private" className="font-medium flex items-center gap-2">
                  <Lock className="h-4 w-4" /> Private
                </Label>
                <p className="text-sm text-muted-foreground">Only you can view this playlist</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 space-y-0 rounded-md border p-4">
              <RadioGroupItem value="public" id="public" />
              <div className="flex flex-col gap-1">
                <Label htmlFor="public" className="font-medium flex items-center gap-2">
                  <Globe className="h-4 w-4" /> Public
                </Label>
                <p className="text-sm text-muted-foreground">Anyone can view this playlist</p>
              </div>
            </div>
          </RadioGroup>
        </div>

        {initialVideo && (
          <div className="border rounded-lg p-4">
            <h3 className="font-medium mb-2">Initial video</h3>
            <div className="flex gap-3">
              <div className="relative aspect-video w-40 flex-shrink-0">
                <Image
                  src={initialVideo.thumbnailUrl || '/placeholder.svg?height=90&width=160'}
                  alt={initialVideo.title}
                  fill
                  className="object-cover rounded-lg"
                />
                <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">
                  {initialVideo.duration}
                </div>
              </div>
              <div>
                <p className="font-medium line-clamp-2">{initialVideo.title}</p>
                <p className="text-sm text-muted-foreground">{initialVideo.channel.name}</p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="ml-auto"
                onClick={() => router.push('/playlists/new')}
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Remove video</span>
              </Button>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting || !name.trim()}>
            {isSubmitting ? 'Creating...' : 'Create'}
          </Button>
        </div>
      </form>
    </div>
  );
}
