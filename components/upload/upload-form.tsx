'use client';

import type React from 'react';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Upload, X, FileVideo, ImageIcon, Globe, Lock, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { Progress } from '@/components/ui/progress';

export default function UploadForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [privacy, setPrivacy] = useState('private');
  const [tags, setTags] = useState('');
  const [activeTab, setActiveTab] = useState('details');
  const videoInputRef = useRef<HTMLInputElement>(null);
  const thumbnailInputRef = useRef<HTMLInputElement>(null);

  const handleVideoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoFile(file);
    }
  };

  const handleThumbnailSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setThumbnailFile(file);
      const reader = new FileReader();
      reader.onload = () => {
        setThumbnailPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveVideo = () => {
    setVideoFile(null);
    if (videoInputRef.current) {
      videoInputRef.current.value = '';
    }
  };

  const handleRemoveThumbnail = () => {
    setThumbnailFile(null);
    setThumbnailPreview(null);
    if (thumbnailInputRef.current) {
      thumbnailInputRef.current.value = '';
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
    }, 300);

    setTimeout(() => {
      clearInterval(interval);
      setIsUploading(false);
      setUploadProgress(100);

      toast({
        title: 'Upload successful',
        description: 'Your video has been uploaded and is being processed.',
      });

      setTimeout(() => {
        router.push('/');
      }, 2000);
    }, 6000);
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
        description: 'Please enter a title for your video',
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
          <h2 className="text-xl font-semibold mb-2">Drag and drop video files to upload</h2>
          <p className="text-muted-foreground mb-6">
            Your videos will be private until you publish them
          </p>

          <input
            ref={videoInputRef}
            type="file"
            accept="video/*"
            className="hidden"
            onChange={handleVideoSelect}
          />

          <Button onClick={() => videoInputRef.current?.click()}>
            <Upload className="h-4 w-4 mr-2" /> Select files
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

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-2 mb-6">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="visibility">Visibility</TabsTrigger>
            </TabsList>

            <form onSubmit={handleSubmit}>
              <TabsContent value="details" className="space-y-6">
                <div className="grid gap-2">
                  <Label htmlFor="title">Title (required)</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Add a title that describes your video"
                    maxLength={100}
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Tell viewers about your video"
                    className="min-h-[120px]"
                    maxLength={5000}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="thumbnail">Thumbnail</Label>
                  {thumbnailPreview ? (
                    <div className="relative w-full max-w-[320px] aspect-video">
                      <Image
                        src={thumbnailPreview || '/placeholder.svg'}
                        alt="Thumbnail preview"
                        fill
                        className="object-cover rounded-lg"
                      />
                      <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-8 w-8"
                        onClick={handleRemoveThumbnail}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-4">
                      <div
                        className="w-[180px] aspect-video bg-secondary/50 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-secondary/70"
                        onClick={() => thumbnailInputRef.current?.click()}
                      >
                        <ImageIcon className="h-8 w-8 mb-2 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Upload thumbnail</span>
                      </div>
                      <input
                        ref={thumbnailInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleThumbnailSelect}
                      />
                      <div className="text-sm text-muted-foreground">
                        <p>Select or upload a picture that shows what's in your video.</p>
                        <p>A good thumbnail stands out and draws viewers' attention.</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="tags">Tags</Label>
                  <Input
                    id="tags"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="Add tags separated by commas"
                  />
                  <p className="text-sm text-muted-foreground">
                    Tags can help viewers find your video
                  </p>
                </div>

                <div className="flex justify-end">
                  <Button onClick={() => setActiveTab('visibility')}>Next</Button>
                </div>
              </TabsContent>

              <TabsContent value="visibility" className="space-y-6">
                <div className="grid gap-4">
                  <Label>Privacy</Label>
                  <RadioGroup value={privacy} onValueChange={setPrivacy}>
                    <div className="flex items-start space-x-3 space-y-0 rounded-md border p-4">
                      <RadioGroupItem value="private" id="private" />
                      <div className="flex flex-col gap-1">
                        <Label htmlFor="private" className="font-medium flex items-center gap-2">
                          <Lock className="h-4 w-4" /> Private
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Only you can watch this video
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 space-y-0 rounded-md border p-4">
                      <RadioGroupItem value="unlisted" id="unlisted" />
                      <div className="flex flex-col gap-1">
                        <Label htmlFor="unlisted" className="font-medium flex items-center gap-2">
                          <Users className="h-4 w-4" /> Unlisted
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Anyone with the link can watch this video
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 space-y-0 rounded-md border p-4">
                      <RadioGroupItem value="public" id="public" />
                      <div className="flex flex-col gap-1">
                        <Label htmlFor="public" className="font-medium flex items-center gap-2">
                          <Globe className="h-4 w-4" /> Public
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Everyone can watch this video
                        </p>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setActiveTab('details')}>
                    Back
                  </Button>
                  <Button type="submit" disabled={isUploading}>
                    {isUploading ? 'Uploading...' : 'Upload'}
                  </Button>
                </div>
              </TabsContent>
            </form>
          </Tabs>
        </div>
      )}
    </div>
  );
}
