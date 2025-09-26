'use client';

import type React from 'react';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, X, FileVideo, Globe, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/components/ui/use-toast';
import { Progress } from '@/components/ui/progress';

export default function CreateShortForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [privacy, setPrivacy] = useState('private');
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleVideoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoFile(file);

      // Create a preview URL for the video
      const url = URL.createObjectURL(file);
      setVideoPreview(url);
    }
  };

  const handleRemoveVideo = () => {
    if (videoPreview) {
      URL.revokeObjectURL(videoPreview);
    }
    setVideoFile(null);
    setVideoPreview(null);
    if (videoInputRef.current) {
      videoInputRef.current.value = '';
    }
  };

  const simulateUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 200);

    setTimeout(() => {
      clearInterval(interval);
      setIsUploading(false);
      setUploadProgress(100);

      toast({
        title: 'Upload successful',
        description: 'Your short has been uploaded and is being processed.',
      });

      setTimeout(() => {
        router.push('/shorts');
      }, 1500);
    }, 4000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!videoFile) {
      toast({
        title: 'Error',
        description: 'Please select a video file to upload',
        variant: 'destructive',
      });
      return;
    }

    if (!title.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter a title for your short',
        variant: 'destructive',
      });
      return;
    }

    simulateUpload();
  };

  return (
    <div className="bg-card border rounded-lg shadow-sm">
      {!videoFile ? (
        <div className="p-10 flex flex-col items-center justify-center border-2 border-dashed rounded-lg">
          <FileVideo className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">Upload a short video</h2>
          <p className="text-muted-foreground mb-2">
            Your video should be vertical and less than 60 seconds
          </p>
          <p className="text-muted-foreground mb-6">
            Your shorts will be private until you publish them
          </p>

          <input
            ref={videoInputRef}
            type="file"
            accept="video/*"
            className="hidden"
            onChange={handleVideoSelect}
          />

          <Button onClick={() => videoInputRef.current?.click()}>
            <Upload className="h-4 w-4 mr-2" /> Select file
          </Button>
        </div>
      ) : (
        <div className="p-6">
          {isUploading ? (
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="font-medium">Uploading {videoFile.name}</span>
                <span>{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="h-2" />
            </div>
          ) : (
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-secondary/50 p-2 rounded-lg">
                  <FileVideo className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-medium">{videoFile.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={handleRemoveVideo}>
                <X className="h-5 w-5" />
              </Button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-2">
              <Label htmlFor="title">Title (required)</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Add a title that describes your short"
                maxLength={100}
                required
              />
            </div>

            {videoPreview && (
              <div className="flex justify-center">
                <div className="relative w-[240px] h-[426px] bg-black rounded-lg overflow-hidden">
                  <video
                    src={videoPreview}
                    className="w-full h-full object-contain"
                    controls
                    muted
                  />
                </div>
              </div>
            )}

            <div className="grid gap-4">
              <Label>Privacy</Label>
              <RadioGroup value={privacy} onValueChange={setPrivacy}>
                <div className="flex items-start space-x-3 space-y-0 rounded-md border p-4">
                  <RadioGroupItem value="private" id="private" />
                  <div className="flex flex-col gap-1">
                    <Label htmlFor="private" className="font-medium flex items-center gap-2">
                      <Lock className="h-4 w-4" /> Private
                    </Label>
                    <p className="text-sm text-muted-foreground">Only you can watch this short</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 space-y-0 rounded-md border p-4">
                  <RadioGroupItem value="public" id="public" />
                  <div className="flex flex-col gap-1">
                    <Label htmlFor="public" className="font-medium flex items-center gap-2">
                      <Globe className="h-4 w-4" /> Public
                    </Label>
                    <p className="text-sm text-muted-foreground">Everyone can watch this short</p>
                  </div>
                </div>
              </RadioGroup>
            </div>

            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
              <Button type="submit" disabled={isUploading}>
                {isUploading ? 'Uploading...' : 'Upload'}
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
