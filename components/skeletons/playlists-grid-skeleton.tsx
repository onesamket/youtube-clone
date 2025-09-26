export default function PlaylistsGridSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="flex justify-between items-center mb-6">
        <div className="h-5 w-24 bg-neutral-800 rounded"></div>
        <div className="h-10 w-32 bg-neutral-800 rounded"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i}>
            <div className="aspect-video bg-neutral-800 rounded-lg"></div>
            <div className="h-5 bg-neutral-800 rounded w-3/4 mt-2 mb-1"></div>
            <div className="h-4 bg-neutral-800 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
