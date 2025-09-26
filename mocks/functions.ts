import { Comment } from '@/types/comment';
import { categories } from './categories';
import { channels } from './channels';
import { comments } from './comments';
import { playlists } from './playlists';
import { shorts } from './shorts';
import { currentUser } from './user';
import { videos } from './videos';
import { Video } from '@/types/video';
/**
 *
 * @param id
 * @returns  video
 */
export function getVideoById(id: string) {
  return videos.find((video) => video.id === id);
}

/**
 *
 * @param id
 * @returns  short
 */
export function getShortById(id: string) {
  return shorts.find((short) => short.id === id);
}

/**
 *
 * @param id
 * @returns  channel
 */
export function getChannelById(id: string) {
  return channels.find((channel) => channel.id === id);
}
/**
 *
 * @param videoId
 * @returns  comments for video
 */
export function getCommentsByVideoId(videoId: string): Comment[] {
  return comments.filter((comment) => comment.videoId === videoId);
}
/**
 *
 * @param currentVideoId  video recommendations   for the provided video id
 * @returns
 */
export function getRecommendedVideos(currentVideoId: string): Video[] {
  const currentVideo = getVideoById(currentVideoId);
  if (!currentVideo) return videos.slice(0, 8);

  // Score-based recommendation algorithm
  const recommendations = videos
    .filter((video) => video.id !== currentVideoId)
    .map((video) => {
      let score = 0;

      // Same channel bonus
      if (video.channel.id === currentVideo.channel.id) {
        score += 5;
      }

      // Tag similarity bonus
      if (currentVideo.tags && video.tags) {
        const commonTags = currentVideo.tags.filter((tag) => video.tags.includes(tag));
        score += commonTags.length * 3;
      }

      // View count bonus (popular videos)
      const views = parseInt(
        video.views.replace(
          /[KMB]/g,
          (match) => ({ K: '000', M: '000000', B: '000000000' })[match] || '',
        ),
      );
      score += Math.log10(views || 1);

      // Recency bonus
      const daysAgo =
        (new Date().getTime() - new Date(video.uploadDate).getTime()) / (1000 * 60 * 60 * 24);
      score += 10 / (daysAgo + 1);

      return { video, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((item) => item.video)
    .slice(0, 8);

  return recommendations;
}

export function getHomeVideos(category: string) {
  if (category === 'All') {
    return videos;
  }

  return videos.filter(
    (video) => video.tags && video.tags.some((tag) => tag.toLowerCase() === category.toLowerCase()),
  );
}

export function getAllShorts() {
  return shorts;
}

export function getVideosByChannelId(channelId: string): Video[] {
  return videos.filter((video) => video.channel.id === channelId);
}

export function getSearchResults(query: string) {
  if (!query) return [];

  const lowerCaseQuery = query.toLowerCase();

  return videos.filter(
    (video) =>
      video.title.toLowerCase().includes(lowerCaseQuery) ||
      video.description.toLowerCase().includes(lowerCaseQuery) ||
      video.channel.name.toLowerCase().includes(lowerCaseQuery) ||
      (video.tags && video.tags.some((tag) => tag.toLowerCase().includes(lowerCaseQuery))),
  );
}

export function getSearchSuggestions(query: string) {
  if (!query) return [];

  const lowerCaseQuery = query.toLowerCase();

  // Generate suggestions based on video titles and tags
  const suggestions = new Set<string>();

  videos.forEach((video) => {
    if (video.title.toLowerCase().includes(lowerCaseQuery)) {
      suggestions.add(video.title);
    }

    if (video.tags) {
      video.tags.forEach((tag) => {
        if (tag.toLowerCase().includes(lowerCaseQuery)) {
          suggestions.add(tag);
        }
      });
    }
  });

  return Array.from(suggestions).slice(0, 10);
}

export function getCategories() {
  return categories;
}

// Playlist functions
export function getUserPlaylists() {
  return playlists;
}

export function getPlaylistById(id: string) {
  return playlists.find((playlist) => playlist.id === id);
}

export function createPlaylist({
  name,
  description,
  isPublic,
  initialVideoId,
}: {
  name: string;
  description: string;
  isPublic: boolean;
  initialVideoId?: string;
}) {
  const newPlaylist = {
    id: `playlist${playlists.length + 1}`,
    name,
    description,
    isPublic,
    createdAt: new Date(),
    updatedAt: new Date(),
    videos: [] as any[],
  };

  if (initialVideoId) {
    const video = getVideoById(initialVideoId);
    if (video) {
      newPlaylist.videos.push(video);
    }
  }

  playlists.push(newPlaylist);
  return newPlaylist;
}

export function updatePlaylist(
  playlistId: string,
  {
    name,
    description,
    isPublic,
  }: {
    name: string;
    description: string;
    isPublic: boolean;
  },
) {
  const playlist = getPlaylistById(playlistId);
  if (!playlist) {
    throw new Error('Playlist not found');
  }

  playlist.name = name;
  playlist.description = description;
  playlist.isPublic = isPublic;
  playlist.updatedAt = new Date();

  return playlist;
}

export function deletePlaylist(playlistId: string) {
  const index = playlists.findIndex((p) => p.id === playlistId);
  if (index === -1) {
    throw new Error('Playlist not found');
  }

  playlists.splice(index, 1);
  return true;
}

export function addVideoToPlaylist(playlistId: string, videoId: string) {
  const playlist = getPlaylistById(playlistId);
  if (!playlist) {
    throw new Error('Playlist not found');
  }

  const video = getVideoById(videoId);
  if (!video) {
    throw new Error('Video not found');
  }

  // Check if video is already in playlist
  if (playlist.videos.some((v) => v && v.id === videoId)) {
    return playlist;
  }

  playlist.videos.push(video);
  playlist.updatedAt = new Date();

  return playlist;
}

export function removeVideoFromPlaylist(playlistId: string, videoId: string) {
  const playlist = getPlaylistById(playlistId);
  if (!playlist) {
    throw new Error('Playlist not found');
  }

  playlist.videos = playlist.videos.filter((video) => video && video.id !== videoId);
  playlist.updatedAt = new Date();

  return playlist;
}

export function isVideoInPlaylist(playlistId: string, videoId: string) {
  const playlist = getPlaylistById(playlistId);
  if (!playlist) {
    return false;
  }

  return playlist.videos.some((video) => video && video.id === videoId);
}

export function reorderPlaylistVideos(playlistId: string, fromIndex: number, toIndex: number) {
  const playlist = getPlaylistById(playlistId);
  if (!playlist) {
    throw new Error('Playlist not found');
  }

  if (fromIndex === toIndex) return playlist;

  const videos = [...playlist.videos];
  const [movedVideo] = videos.splice(fromIndex, 1);
  videos.splice(toIndex, 0, movedVideo);

  playlist.videos = videos;
  playlist.updatedAt = new Date();

  return playlist;
}

export function getCurrentUser() {
  return currentUser;
}

// Get trending videos based on views-to-age ratio
export function getTrendingVideos(count = 10) {
  return videos
    .map((video) => {
      const uploadDate = new Date(video.uploadDate);
      const daysSinceUpload = (new Date().getTime() - uploadDate.getTime()) / (1000 * 60 * 60 * 24);
      const views = parseInt(
        video.views.replace(
          /[KMB]/g,
          (match) => ({ K: '000', M: '000000', B: '000000000' })[match] || '',
        ),
      );
      const trendScore = views / (daysSinceUpload + 1); // Views per day
      return { video, trendScore };
    })
    .sort((a, b) => b.trendScore - a.trendScore)
    .map((item) => item.video)
    .slice(0, count);
}

// Get videos by tag
export function getVideosByTag(tag: string, limit = 20) {
  return videos.filter((video) => video.tags && video.tags.includes(tag)).slice(0, limit);
}

// Get recently uploaded videos
export function getRecentVideos(days = 30, limit = 20) {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);

  return videos
    .filter((video) => new Date(video.uploadDate) > cutoffDate)
    .sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime())
    .slice(0, limit);
}

// Get related shorts based on video tags
export function getRelatedShorts(videoId: string, limit = 5) {
  const video = getVideoById(videoId);
  if (!video || !video.tags) return getAllShorts().slice(0, limit);

  return shorts
    .filter((short) => {
      // Check if short's title contains any of the video's tags
      return video.tags.some((tag) => short.title.toLowerCase().includes(tag.toLowerCase()));
    })
    .slice(0, limit);
}

// Get personalized recommendations based on user history
// In a real app, this would use the user's watch history and preferences
export function getPersonalizedRecommendations(userId: string, limit = 10) {
  // Simulate user preferences with random tags
  const userPreferences = ['Ethiopian', 'Music', 'Next.js', 'Tutorial']
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);

  return videos
    .filter((video) => video.tags && video.tags.some((tag) => userPreferences.includes(tag)))
    .sort(() => Math.random() - 0.5) // Random shuffle
    .slice(0, limit);
}

// Get videos that are likely to be of interest (mix of trending and personalized)
export function getDiscoverVideos(userId: string, limit = 15) {
  const trending = getTrendingVideos(Math.floor(limit / 2));
  const personalized = getPersonalizedRecommendations(userId, Math.ceil(limit / 2));

  // Combine and deduplicate
  const combined = [...trending];
  personalized.forEach((video) => {
    if (!combined.some((v) => v.id === video.id)) {
      combined.push(video);
    }
  });

  return combined.slice(0, limit);
}

// Get channel recommendations based on a channel
export function getRelatedChannels(channelId: string, limit = 5) {
  const channel = getChannelById(channelId);
  if (!channel) return channels.slice(0, limit);

  // Get videos from this channel
  const channelVideos = getVideosByChannelId(channelId);

  // Extract tags from these videos
  const channelTags = new Set<string>();
  channelVideos.forEach((video) => {
    if (video.tags) {
      video.tags.forEach((tag) => channelTags.add(tag));
    }
  });

  // Find channels with similar content
  return channels
    .filter((c) => c.id !== channelId)
    .map((c) => {
      const cVideos = getVideosByChannelId(c.id);
      let tagOverlap = 0;

      cVideos.forEach((video) => {
        if (video.tags) {
          video.tags.forEach((tag) => {
            if (channelTags.has(tag)) tagOverlap++;
          });
        }
      });

      return { channel: c, relevanceScore: tagOverlap };
    })
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .map((item) => item.channel)
    .slice(0, limit);
}

// Get videos by multiple search filters
export function getAdvancedSearchResults({
  query = '',
  tags = [],
  uploadDateAfter = null,
  uploadDateBefore = null,
  minViews = 0,
  channelId = null,
  sortBy = 'relevance', // 'relevance', 'date', 'views', 'rating'
}) {
  let results = videos;

  // Filter by query
  if (query) {
    const lowerCaseQuery = query.toLowerCase();
    results = results.filter(
      (video) =>
        video.title.toLowerCase().includes(lowerCaseQuery) ||
        video.description.toLowerCase().includes(lowerCaseQuery) ||
        video.channel.name.toLowerCase().includes(lowerCaseQuery),
    );
  }

  // Filter by tags
  if (tags.length > 0) {
    results = results.filter((video) => video.tags && tags.some((tag) => video.tags.includes(tag)));
  }

  // Filter by upload date
  if (uploadDateAfter) {
    const after = new Date(uploadDateAfter);
    results = results.filter((video) => new Date(video.uploadDate) >= after);
  }

  if (uploadDateBefore) {
    const before = new Date(uploadDateBefore);
    results = results.filter((video) => new Date(video.uploadDate) <= before);
  }

  // Filter by minimum views
  if (minViews > 0) {
    results = results.filter((video) => {
      const views = parseInt(
        video.views.replace(
          /[KMB]/g,
          (match) => ({ K: '000', M: '000000', B: '000000000' })[match] || '',
        ),
      );
      return views >= minViews;
    });
  }

  // Filter by channel
  if (channelId) {
    results = results.filter((video) => video.channel.id === channelId);
  }

  // Sort results
  switch (sortBy) {
    case 'date':
      results.sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime());
      break;
    case 'views':
      results.sort((a, b) => {
        const aViews = parseInt(
          a.views.replace(
            /[KMB]/g,
            (match) => ({ K: '000', M: '000000', B: '000000000' })[match] || '',
          ),
        );
        const bViews = parseInt(
          b.views.replace(
            /[KMB]/g,
            (match) => ({ K: '000', M: '000000', B: '000000000' })[match] || '',
          ),
        );
        return bViews - aViews;
      });
      break;
    case 'rating':
      results.sort((a, b) => b.likes - a.likes);
      break;
    // For relevance, we keep the current order which is based on the filters applied
  }

  return results;
}

// Get watch history (simulated)
export function getUserWatchHistory(userId: string, limit = 20) {
  // This would normally come from a database
  // Here we'll just return random videos with a simulated "watchedAt" date
  return videos
    .sort(() => Math.random() - 0.5)
    .slice(0, limit)
    .map((video) => ({
      video,
      watchedAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000),
      watchedSeconds: Math.floor(Math.random() * 300),
    }))
    .sort((a, b) => b.watchedAt.getTime() - a.watchedAt.getTime());
}

// Get statistics for a channel
export function getChannelStatistics(channelId: string) {
  const channelVideos = getVideosByChannelId(channelId);

  const totalViews = channelVideos.reduce((acc, video) => {
    const views = parseInt(
      video.views.replace(
        /[KMB]/g,
        (match) => ({ K: '000', M: '000000', B: '000000000' })[match] || '',
      ),
    );
    return acc + (views || 0);
  }, 0);

  const totalLikes = channelVideos.reduce((acc, video) => acc + (video.likes || 0), 0);

  // Calculate average views per video
  const avgViews = channelVideos.length ? Math.round(totalViews / channelVideos.length) : 0;

  // Calculate most popular video
  const mostPopular = channelVideos.length
    ? channelVideos.reduce((prev, current) => {
        const prevViews = parseInt(
          prev.views.replace(
            /[KMB]/g,
            (match) => ({ K: '000', M: '000000', B: '000000000' })[match] || '',
          ),
        );
        const currViews = parseInt(
          current.views.replace(
            /[KMB]/g,
            (match) => ({ K: '000', M: '000000', B: '000000000' })[match] || '',
          ),
        );
        return prevViews > currViews ? prev : current;
      }, channelVideos[0])
    : null;

  // Most used tags
  const tagCounts: Record<string, number> = {};
  channelVideos.forEach((video) => {
    if (video.tags) {
      video.tags.forEach((tag) => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    }
  });

  const topTags = Object.entries(tagCounts)
    .sort(([, countA], [, countB]) => (countB as number) - (countA as number))
    .slice(0, 5)
    .map(([tag]) => tag);

  return {
    videoCount: channelVideos.length,
    totalViews,
    totalLikes,
    avgViewsPerVideo: avgViews,
    mostPopularVideo: mostPopular,
    topTags,
    uploadFrequency:
      channelVideos.length > 1 ? `${(30 / channelVideos.length).toFixed(1)} days` : 'N/A',
  };
}

// Get notifications for a user (simulated)
export function getUserNotifications(userId: string, limit = 10) {
  // This would normally come from a database
  // Here we'll create simulated notifications
  const notificationTypes = ['upload', 'like', 'comment', 'subscription', 'announcement'];

  const channelIds = channels.map((c) => c.id);

  return Array.from({ length: limit }, (_, i) => {
    const type = notificationTypes[Math.floor(Math.random() * notificationTypes.length)];
    const channelId = channelIds[Math.floor(Math.random() * channelIds.length)];
    const channel = getChannelById(channelId);
    const date = new Date(Date.now() - Math.floor(Math.random() * 7) * 24 * 60 * 60 * 1000);

    let content = '';
    let videoId = null;

    // Handle channel being possibly undefined
    if (channel) {
      switch (type) {
        case 'upload':
          videoId = videos[Math.floor(Math.random() * videos.length)].id;
          content = `${channel.name} uploaded a new video`;
          break;
        case 'like':
          content = `${channel.name} liked your comment`;
          break;
        case 'comment':
          content = `${channel.name} commented on your video`;
          break;
        case 'subscription':
          content = `${channel.name} subscribed to your channel`;
          break;
        case 'announcement':
          content = `${channel.name} posted a community update`;
          break;
      }
    } else {
      // Fallback if no channel is found
      content = 'You have a new notification';
    }

    return {
      id: `notification${i + 1}`,
      type,
      content,
      channelId,
      videoId,
      date,
      isRead: Math.random() > 0.7,
    };
  }).sort((a, b) => b.date.getTime() - a.date.getTime());
}
