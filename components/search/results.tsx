'use client';

import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { getSearchResults } from '@/mocks';

export default function SearchResults({ query }: { query: string }) {
  const results = getSearchResults(query);

  if (query.trim() === '') {
    return (
      <div className="text-center py-10">
        <p className="text-muted-foreground">Enter a search term to find videos.</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-muted-foreground">No results found for "{query}".</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Search results for "{query}"</h1>
      <div className="space-y-4">
        {results.map((video) => (
          <div
            key={video.id}
            className="flex flex-col md:flex-row gap-4 hover:bg-secondary/30 p-2 rounded-lg"
          >
            <Link
              href={`/watch?v=${video.id}`}
              className="relative aspect-video md:w-[360px] rounded-xl overflow-hidden flex-shrink-0"
            >
              <Image
                src={video.thumbnailUrl || '/placeholder.svg?height=180&width=320'}
                alt={video.title}
                fill
                className="object-cover"
              />
              <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">
                {video.duration}
              </div>
            </Link>
            <div className="flex-1">
              <Link href={`/watch?v=${video.id}`}>
                <h2 className="text-lg font-medium line-clamp-2">{video.title}</h2>
              </Link>
              <div className="flex text-xs text-muted-foreground mt-1">
                <span>{video.views} views</span>
                <span className="mx-1">•</span>
                <span>
                  {video.uploadDate
                    ? formatDistanceToNow(new Date(video.uploadDate), { addSuffix: true })
                    : 'Unknown date'}
                </span>
              </div>
              <Link href={`/channel/${video.channel.id}`} className="flex items-center gap-2 mt-2">
                <Image
                  src={video.channel.avatar || '/placeholder.svg?height=24&width=24'}
                  alt={video.channel.name}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
                <span className="text-sm text-muted-foreground hover:text-foreground">
                  {video.channel.name}
                </span>
              </Link>
              <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{video.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
