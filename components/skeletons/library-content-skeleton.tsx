export default function LibraryContentSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* History section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="h-6 w-32 bg-neutral-800 rounded"></div>
          <div className="h-4 w-16 bg-neutral-800 rounded"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i}>
              <div className="aspect-video bg-neutral-800 rounded-xl"></div>
              <div className="h-5 bg-neutral-800 rounded w-full mt-2 mb-1"></div>
              <div className="h-4 bg-neutral-800 rounded w-3/4 mb-1"></div>
              <div className="h-3 bg-neutral-800 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Watch Later section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="h-6 w-32 bg-neutral-800 rounded"></div>
          <div className="h-4 w-16 bg-neutral-800 rounded"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i}>
              <div className="aspect-video bg-neutral-800 rounded-xl"></div>
              <div className="h-5 bg-neutral-800 rounded w-full mt-2 mb-1"></div>
              <div className="h-4 bg-neutral-800 rounded w-3/4 mb-1"></div>
              <div className="h-3 bg-neutral-800 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Playlists section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="h-6 w-32 bg-neutral-800 rounded"></div>
          <div className="h-4 w-16 bg-neutral-800 rounded"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i}>
              <div className="aspect-video bg-neutral-800 rounded-xl"></div>
              <div className="h-5 bg-neutral-800 rounded w-full mt-2 mb-1"></div>
              <div className="h-4 bg-neutral-800 rounded w-1/2 mb-1"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Your videos section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="h-6 w-32 bg-neutral-800 rounded"></div>
          <div className="h-4 w-16 bg-neutral-800 rounded"></div>
        </div>

        <div className="h-32 bg-neutral-800/30 rounded-lg"></div>
      </div>

      {/* Liked videos section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="h-6 w-32 bg-neutral-800 rounded"></div>
          <div className="h-4 w-16 bg-neutral-800 rounded"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i}>
              <div className="aspect-video bg-neutral-800 rounded-xl"></div>
              <div className="h-5 bg-neutral-800 rounded w-full mt-2 mb-1"></div>
              <div className="h-4 bg-neutral-800 rounded w-3/4 mb-1"></div>
              <div className="h-3 bg-neutral-800 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
