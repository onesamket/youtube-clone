'use client';

import type React from 'react';

import { useState, useRef, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Volume1,
  Maximize,
  Minimize,
  Settings,
  SkipForward,
  RotateCcw,
  PictureInPicture,
  Subtitles,
  SkipBack,
  Shuffle,
  ListVideo,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { getVideoById, getPlaylistById } from '@/mocks';
import { cn } from '@/lib/utils';

export default function VideoPlayer({ videoId }: { videoId: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(80);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [quality, setQuality] = useState('auto');
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isBuffering, setIsBuffering] = useState(false);
  const [showPlaylistPanel, setShowPlaylistPanel] = useState(false);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Playlist related state
  const playlistId = searchParams.get('playlist');
  const currentIndex = Number.parseInt(searchParams.get('index') || '0');
  const isShuffle = searchParams.get('shuffle') === '1';
  const autoplay = searchParams.get('autoplay') !== '0'; // Default to true if not specified

  const playlist = playlistId ? getPlaylistById(playlistId) : null;
  const video = getVideoById(videoId);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handleLoadedData = () => {
      setIsLoading(false);
      setDuration(videoElement.duration);

      // Autoplay if specified
      if (autoplay) {
        videoElement
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Autoplay was prevented
            setIsPlaying(false);
          });
      }
    };

    const handleTimeUpdate = () => {
      setCurrentTime(videoElement.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);

      // If in a playlist, play next video
      if (playlist && currentIndex < playlist.videos.length - 1) {
        const nextIndex = currentIndex + 1;
        router.push(
          `/watch?v=${playlist.videos[nextIndex].id}&playlist=${playlistId}&index=${nextIndex}&autoplay=1${isShuffle ? '&shuffle=1' : ''}`,
        );
      } else if (playlist && isShuffle) {
        // If shuffle is on and we're at the end, play a random video
        const randomIndex = Math.floor(Math.random() * playlist.videos.length);
        if (randomIndex !== currentIndex) {
          router.push(
            `/watch?v=${playlist.videos[randomIndex].id}&playlist=${playlistId}&index=${randomIndex}&autoplay=1&shuffle=1`,
          );
        }
      }
    };

    const handleWaiting = () => {
      setIsBuffering(true);
    };

    const handlePlaying = () => {
      setIsBuffering(false);
    };

    videoElement.addEventListener('loadeddata', handleLoadedData);
    videoElement.addEventListener('timeupdate', handleTimeUpdate);
    videoElement.addEventListener('ended', handleEnded);
    videoElement.addEventListener('waiting', handleWaiting);
    videoElement.addEventListener('playing', handlePlaying);

    return () => {
      videoElement.removeEventListener('loadeddata', handleLoadedData);
      videoElement.removeEventListener('timeupdate', handleTimeUpdate);
      videoElement.removeEventListener('ended', handleEnded);
      videoElement.removeEventListener('waiting', handleWaiting);
      videoElement.removeEventListener('playing', handlePlaying);
    };
  }, [videoId, playlist, currentIndex, playlistId, router, isShuffle, autoplay]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT') return;

      switch (e.key.toLowerCase()) {
        case ' ':
        case 'k':
          e.preventDefault();
          togglePlay();
          break;
        case 'm':
          e.preventDefault();
          toggleMute();
          break;
        case 'f':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'arrowright':
          e.preventDefault();
          skip(10);
          break;
        case 'arrowleft':
          e.preventDefault();
          skip(-10);
          break;
        case 'n':
          e.preventDefault();
          if (playlist && currentIndex < playlist.videos.length - 1) {
            const nextIndex = currentIndex + 1;
            router.push(
              `/watch?v=${playlist.videos[nextIndex].id}&playlist=${playlistId}&index=${nextIndex}${isShuffle ? '&shuffle=1' : ''}`,
            );
          }
          break;
        case 'p':
          e.preventDefault();
          if (playlist && currentIndex > 0) {
            const prevIndex = currentIndex - 1;
            router.push(
              `/watch?v=${playlist.videos[prevIndex].id}&playlist=${playlistId}&index=${prevIndex}${isShuffle ? '&shuffle=1' : ''}`,
            );
          }
          break;
        case '0':
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
        case '7':
        case '8':
        case '9':
          e.preventDefault();
          if (videoRef.current) {
            const percent = Number.parseInt(e.key) * 10;
            videoRef.current.currentTime = (duration * percent) / 100;
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [duration, playlist, currentIndex, playlistId, router, isShuffle]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    if (videoRef.current) {
      videoRef.current.volume = newVolume / 100;
      videoRef.current.muted = newVolume === 0;
      setVolume(newVolume);
      setIsMuted(newVolume === 0);
    }
  };

  const handleProgressChange = (value: number[]) => {
    const newTime = (value[0] * duration) / 100;
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const toggleFullscreen = () => {
    if (!playerRef.current) return;

    if (!document.fullscreenElement) {
      playerRef.current.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const skip = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || !videoRef.current) return;

    const rect = progressBarRef.current.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = percent * duration;
  };

  const handleMouseMove = () => {
    setShowControls(true);

    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }

    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
  };

  const handleChangeQuality = (value: string) => {
    setQuality(value);
    // In a real implementation, you would switch video sources here
  };

  const handleChangePlaybackSpeed = (value: string) => {
    const speed = Number.parseFloat(value);
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  const playNextVideo = () => {
    if (!playlist || currentIndex >= playlist.videos.length - 1) return;

    const nextIndex = currentIndex + 1;
    router.push(
      `/watch?v=${playlist.videos[nextIndex].id}&playlist=${playlistId}&index=${nextIndex}${isShuffle ? '&shuffle=1' : ''}`,
    );
  };

  const playPreviousVideo = () => {
    if (!playlist || currentIndex <= 0) return;

    const prevIndex = currentIndex - 1;
    router.push(
      `/watch?v=${playlist.videos[prevIndex].id}&playlist=${playlistId}&index=${prevIndex}${isShuffle ? '&shuffle=1' : ''}`,
    );
  };

  const togglePlaylistPanel = () => {
    setShowPlaylistPanel(!showPlaylistPanel);
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hours > 0) {
      return `${hours}:${minutes < 10 ? '0' : ''}${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    }

    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const getVolumeIcon = () => {
    if (isMuted || volume === 0) return <VolumeX className="h-5 w-5" />;
    if (volume < 50) return <Volume1 className="h-5 w-5" />;
    return <Volume2 className="h-5 w-5" />;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={playerRef}
      className="relative group/player rounded-xl overflow-hidden bg-black"
      onMouseMove={handleMouseMove}
    >
      <video
        ref={videoRef}
        src={video?.videoUrl}
        poster={video?.thumbnailUrl}
        className="w-full aspect-video object-contain"
        onClick={togglePlay}
        playsInline
      />

      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="w-12 h-12 border-4 border-neutral-600 border-t-white rounded-full animate-spin"></div>
        </div>
      )}

      {isBuffering && isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
          <div className="w-12 h-12 border-4 border-neutral-600 border-t-white rounded-full animate-spin"></div>
        </div>
      )}

      {/* Big play button in the center when paused */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Button
            onClick={togglePlay}
            className="w-16 h-16 rounded-full bg-black/60 hover:bg-black/80 text-white"
          >
            <Play className="h-8 w-8 ml-1" />
          </Button>
        </div>
      )}

      {/* Video Controls */}
      <div
        className={cn(
          'absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 transition-opacity duration-300',
          showControls ? 'opacity-100' : 'opacity-0',
        )}
      >
        <div className="space-y-2">
          {/* Progress bar */}
          <div
            ref={progressBarRef}
            className="h-1 group relative cursor-pointer"
            onClick={handleProgressBarClick}
          >
            <div className="absolute inset-0 bg-white/30 rounded-full">
              <div
                className="h-full bg-red-600 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div
              className="absolute h-3 w-3 bg-red-600 rounded-full -translate-y-1/3 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ left: `${progressPercent}%` }}
            />
          </div>

          {/* Control buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="text-white" onClick={togglePlay}>
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </Button>

              {playlist && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white"
                    onClick={playPreviousVideo}
                    disabled={currentIndex <= 0}
                  >
                    <SkipBack className="h-5 w-5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white"
                    onClick={playNextVideo}
                    disabled={currentIndex >= playlist.videos.length - 1}
                  >
                    <SkipForward className="h-5 w-5" />
                  </Button>
                </>
              )}

              <Button variant="ghost" size="icon" className="text-white" onClick={() => skip(-10)}>
                <RotateCcw className="h-5 w-5" />
              </Button>

              <Button variant="ghost" size="icon" className="text-white" onClick={() => skip(10)}>
                <SkipForward className="h-5 w-5" />
              </Button>

              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="text-white" onClick={toggleMute}>
                  {getVolumeIcon()}
                </Button>

                <div className="w-20 hidden sm:block">
                  <Slider
                    value={[isMuted ? 0 : volume]}
                    max={100}
                    step={1}
                    className="h-1"
                    onValueChange={handleVolumeChange}
                  />
                </div>
              </div>

              <div className="text-sm text-white">
                {formatTime(currentTime)} / {formatTime(duration)}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {playlist && (
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn('text-white hidden sm:flex', showPlaylistPanel && 'text-primary')}
                  onClick={togglePlaylistPanel}
                >
                  <ListVideo className="h-5 w-5" />
                </Button>
              )}

              <Button variant="ghost" size="icon" className="text-white hidden sm:flex">
                <Subtitles className="h-5 w-5" />
              </Button>

              <Button variant="ghost" size="icon" className="text-white hidden sm:flex">
                <PictureInPicture className="h-5 w-5" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-white">
                    <Settings className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>Quality</DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                      <DropdownMenuRadioGroup value={quality} onValueChange={handleChangeQuality}>
                        <DropdownMenuRadioItem value="auto">Auto</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="1080p">1080p</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="720p">720p</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="480p">480p</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="360p">360p</DropdownMenuRadioItem>
                      </DropdownMenuRadioGroup>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  <DropdownMenuSeparator />
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>Playback Speed</DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                      <DropdownMenuRadioGroup
                        value={playbackSpeed.toString()}
                        onValueChange={handleChangePlaybackSpeed}
                      >
                        <DropdownMenuRadioItem value="0.25">0.25x</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="0.5">0.5x</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="0.75">0.75x</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="1">Normal</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="1.25">1.25x</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="1.5">1.5x</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="1.75">1.75x</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="2">2x</DropdownMenuRadioItem>
                      </DropdownMenuRadioGroup>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  {playlist && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={togglePlaylistPanel}>
                        <ListVideo className="h-4 w-4 mr-2" /> {showPlaylistPanel ? 'Hide' : 'Show'}{' '}
                        playlist
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => {
                          const shuffleParam = isShuffle ? '' : '&shuffle=1';
                          router.push(
                            `/watch?v=${videoId}&playlist=${playlistId}&index=${currentIndex}${shuffleParam}`,
                          );
                        }}
                      >
                        <Shuffle className={cn('h-4 w-4 mr-2', isShuffle && 'text-primary')} />
                        {isShuffle ? 'Disable' : 'Enable'} shuffle
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button variant="ghost" size="icon" className="text-white" onClick={toggleFullscreen}>
                {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Playlist panel */}
      {showPlaylistPanel && playlist && (
        <div className="absolute top-0 right-0 bottom-0 w-80 bg-background/95 overflow-y-auto border-l border-border">
          <div className="p-3 border-b border-border">
            <h3 className="font-medium">{playlist.name}</h3>
            <p className="text-xs text-muted-foreground">{playlist.videos.length} videos</p>
          </div>
          <div className="divide-y divide-border">
            {playlist.videos.map((playlistVideo, index) => (
              <div
                key={playlistVideo.id}
                className={cn(
                  'flex gap-2 p-2 hover:bg-secondary/30 cursor-pointer',
                  playlistVideo.id === videoId && 'bg-secondary/50',
                )}
                onClick={() =>
                  router.push(
                    `/watch?v=${playlistVideo.id}&playlist=${playlistId}&index=${index}${isShuffle ? '&shuffle=1' : ''}`,
                  )
                }
              >
                <div className="relative flex-shrink-0">
                  <div className="absolute left-0 top-0 bg-black/80 text-white text-xs px-1 py-0.5">
                    {index + 1}
                  </div>
                  <img
                    src={playlistVideo.thumbnailUrl || '/placeholder.svg?height=90&width=120'}
                    alt={playlistVideo.title}
                    className="w-24 h-14 object-cover rounded"
                  />
                  <div className="absolute bottom-0 right-0 bg-black/80 text-white text-xs px-1">
                    {playlistVideo.duration}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium line-clamp-2">{playlistVideo.title}</p>
                  <p className="text-xs text-muted-foreground">{playlistVideo.channel.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
