'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Play,
  Volume2,
  VolumeX,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Share,
  MoreVertical,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getAllShorts } from '@/mocks';
import { cn } from '@/lib/utils';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

interface ShortsPlayerProps {
  initialShortId?: string;
}

export default function ShortsPlayer({ initialShortId }: ShortsPlayerProps) {
  const router = useRouter();
  const allShorts = getAllShorts();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [hasLiked, setHasLiked] = useState<Record<string, boolean>>({});
  const [hasDisliked, setHasDisliked] = useState<Record<string, boolean>>({});
  const [likesCount, setLikesCount] = useState<Record<string, number>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const containerRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Initialize with the specified short if provided
  useEffect(() => {
    if (initialShortId) {
      const index = allShorts.findIndex((short) => short.id === initialShortId);
      if (index !== -1) {
        setCurrentIndex(index);
      }
    }

    // Initialize likes count
    const initialLikesCount: Record<string, number> = {};
    allShorts.forEach((short) => {
      initialLikesCount[short.id] = short.likes;
    });
    setLikesCount(initialLikesCount);
  }, [initialShortId, allShorts]);

  // Set up intersection observer for snap scrolling
  useEffect(() => {
    if (!containerRef.current) return;

    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.7, // When 70% of the video is visible
    };

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const videoId = entry.target.getAttribute('data-id');
          if (videoId) {
            const index = allShorts.findIndex((short) => short.id === videoId);
            if (index !== -1 && index !== currentIndex) {
              setCurrentIndex(index);
              // Update URL without full navigation
              router.replace(`/shorts?id=${videoId}`, { scroll: false });
            }
          }
        }
      });
    }, options);

    // Observe all video containers
    const videoContainers = containerRef.current.querySelectorAll('.short-video-container');
    videoContainers.forEach((container) => {
      observerRef.current?.observe(container);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [allShorts, currentIndex, router]);

  // Play/pause current video when isPlaying changes
  useEffect(() => {
    const currentShort = allShorts[currentIndex];
    if (!currentShort) return;

    const videoElement = videoRefs.current[currentShort.id];
    if (!videoElement) return;

    if (isPlaying) {
      videoElement.play().catch((error) => {
        console.error('Error playing video:', error);
        setIsPlaying(false);
      });
    } else {
      videoElement.pause();
    }
  }, [isPlaying, currentIndex, allShorts]);

  // Mute/unmute videos when isMuted changes
  useEffect(() => {
    Object.values(videoRefs.current).forEach((videoElement) => {
      if (videoElement) {
        videoElement.muted = isMuted;
      }
    });
  }, [isMuted]);

  // Auto-play the current video when it changes
  useEffect(() => {
    const currentShort = allShorts[currentIndex];
    if (!currentShort) return;

    // Pause all videos
    Object.entries(videoRefs.current).forEach(([id, videoElement]) => {
      if (videoElement && id !== currentShort.id) {
        videoElement.pause();
      }
    });

    // Play the current video
    const videoElement = videoRefs.current[currentShort.id];
    if (videoElement && isPlaying) {
      videoElement.currentTime = 0;
      videoElement.play().catch((error) => {
        console.error('Error playing video:', error);
        setIsPlaying(false);
      });
    }

    // Update URL without full navigation
    router.replace(`/shorts?id=${currentShort.id}`, { scroll: false });
  }, [currentIndex, allShorts, isPlaying, router]);

  const navigateToPrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const navigateToNext = () => {
    if (currentIndex < allShorts.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  // Add a keydown event listener for keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowUp':
          navigateToPrevious();
          break;
        case 'ArrowDown':
          navigateToNext();
          break;
        case ' ':
          event.preventDefault(); // Prevent page scrolling
          togglePlay();
          break;
        case 'm':
          toggleMute();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [navigateToPrevious, navigateToNext, togglePlay, toggleMute]);

  const handleVideoRef = (element: HTMLVideoElement | null, id: string) => {
    if (element) {
      videoRefs.current[id] = element;
    }
  };

  const handleLike = (shortId: string) => {
    setHasLiked((prev) => {
      const newState = { ...prev };
      newState[shortId] = !prev[shortId];
      return newState;
    });

    setLikesCount((prev) => {
      const newCounts = { ...prev };
      if (hasLiked[shortId]) {
        newCounts[shortId] = (prev[shortId] || 0) - 1;
      } else {
        newCounts[shortId] = (prev[shortId] || 0) + 1;
        // If previously disliked, remove dislike
        if (hasDisliked[shortId]) {
          setHasDisliked((prev) => ({ ...prev, [shortId]: false }));
        }
      }
      return newCounts;
    });
  };

  const handleDislike = (shortId: string) => {
    setHasDisliked((prev) => {
      const newState = { ...prev };
      newState[shortId] = !prev[shortId];
      return newState;
    });

    // If previously liked, remove like and decrease count
    if (hasLiked[shortId]) {
      setHasLiked((prev) => ({ ...prev, [shortId]: false }));
      setLikesCount((prev) => ({
        ...prev,
        [shortId]: (prev[shortId] || 0) - 1,
      }));
    }
  };

  const formatLikesCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  if (allShorts.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-white">
        <p>No shorts available</p>
      </div>
    );
  }

  return (
    <div
      className="relative h-[95vh] w-full flex justify-center bg-black rounded-lg overflow-hidden"
      ref={containerRef}
      tabIndex={0} // Make the container focusable
      aria-label="Shorts player"
    >
      {/* Navigation buttons */}
      {currentIndex > 0 && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 left-1/2 -translate-x-1/2 z-10 text-white bg-black/30 hover:bg-black/50 rounded-full"
          onClick={navigateToPrevious}
          aria-label="Previous video"
        >
          <ChevronUp className="h-6 w-6" />
        </Button>
      )}
      {currentIndex < allShorts.length - 1 && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 text-white bg-black/30 hover:bg-black/50 rounded-full"
          onClick={navigateToNext}
          aria-label="Next video"
        >
          <ChevronDown className="h-6 w-6" />
        </Button>
      )}

      {/* Shorts videos */}
      <div className="h-full w-full max-w-md snap-y snap-mandatory overflow-y-scroll">
        {allShorts.map((short, index) => (
          <div
            key={short.id}
            className={cn(
              'short-video-container h-full w-full snap-start snap-always relative',
              index === currentIndex ? 'z-10' : 'z-0',
            )}
            data-id={short.id}
          >
            {/* Video container */}
            <div className="absolute inset-0 flex items-center justify-center bg-black">
              {/* Video with phone-like aspect ratio (9:16) */}
              <div className="relative h-full w-full max-w-[375px] mx-auto">
                <video
                  ref={(el) => handleVideoRef(el, short.id)}
                  src={short.videoUrl}
                  className="h-full w-full object-cover"
                  loop
                  playsInline
                  onClick={togglePlay}
                />

                {/* Play/Pause overlay */}
                {!isPlaying && index === currentIndex && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-16 w-16 rounded-full bg-black/50 text-white"
                      onClick={togglePlay}
                    >
                      <Play className="h-8 w-8" />
                    </Button>
                  </div>
                )}

                {/* Video info at the bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="max-w-[calc(100%-80px)]">
                    <h3 className="font-medium text-lg line-clamp-2 text-white">{short.title}</h3>
                    <div className="flex items-center mt-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={short.channel.avatar || '/placeholder.svg'}
                          alt={short.channel.name}
                        />
                        <AvatarFallback>{short.channel.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="ml-2 font-medium text-white text-sm">
                        {short.channel.name}
                      </span>
                      <Button variant="outline" size="sm" className="ml-2 h-7 text-xs rounded-full">
                        Subscribe
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Mute button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 text-white bg-black/30 hover:bg-black/50 rounded-full"
                  onClick={toggleMute}
                >
                  {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </Button>
              </div>
            </div>

            {/* Right side action buttons */}
            <div className="absolute right-2 bottom-20 flex flex-col items-center gap-4">
              <div className="flex flex-col items-center">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-12 w-12 rounded-full bg-black/30 text-white"
                  onClick={() => handleLike(short.id)}
                >
                  <ThumbsUp
                    className={cn(
                      'h-6 w-6',
                      hasLiked[short.id] ? 'fill-white text-white' : 'text-white',
                    )}
                  />
                </Button>
                <span className="text-white text-xs mt-1">
                  {formatLikesCount(likesCount[short.id] || 0)}
                </span>
              </div>

              <div className="flex flex-col items-center">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-12 w-12 rounded-full bg-black/30 text-white"
                  onClick={() => handleDislike(short.id)}
                >
                  <ThumbsDown
                    className={cn(
                      'h-6 w-6',
                      hasDisliked[short.id] ? 'fill-white text-white' : 'text-white',
                    )}
                  />
                </Button>
                <span className="text-white text-xs mt-1">Dislike</span>
              </div>

              <div className="flex flex-col items-center">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-12 w-12 rounded-full bg-black/30 text-white"
                >
                  <MessageSquare className="h-6 w-6" />
                </Button>
                <span className="text-white text-xs mt-1">{short.views}</span>
              </div>

              <div className="flex flex-col items-center">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-12 w-12 rounded-full bg-black/30 text-white"
                >
                  <Share className="h-6 w-6" />
                </Button>
                <span className="text-white text-xs mt-1">Share</span>
              </div>

              <div className="flex flex-col items-center">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-12 w-12 rounded-full bg-black/30 text-white"
                >
                  <MoreVertical className="h-6 w-6" />
                </Button>
              </div>

              {/* Channel avatar at the bottom of right actions */}
              <Avatar className="h-12 w-12 border-2 border-white">
                <AvatarImage
                  src={short.channel.avatar || '/placeholder.svg'}
                  alt={short.channel.name}
                />
                <AvatarFallback>{short.channel.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
