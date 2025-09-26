export default function RecommendedVideosSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-6 w-32 bg-neutral-800 rounded mb-4"></div>
      <div className="space-y-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex gap-2">
            <div className="aspect-video w-40 bg-neutral-800 rounded-lg"></div>
            <div className="flex-1">
              <div className="h-4 bg-neutral-800 rounded w-full mb-1"></div>
              <div className="h-4 bg-neutral-800 rounded w-3/4 mb-1"></div>
              <div className="h-3 bg-neutral-800 rounded w-1/2 mb-1"></div>
              <div className="h-3 bg-neutral-800 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
