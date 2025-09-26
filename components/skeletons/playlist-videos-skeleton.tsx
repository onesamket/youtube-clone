export default function PlaylistVideosSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="flex justify-between items-center">
        <div className="h-6 w-24 bg-neutral-800 rounded"></div>
        <div className="h-8 w-24 bg-neutral-800 rounded"></div>
      </div>

      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex gap-4 p-2 rounded-lg">
            <div className="relative flex-shrink-0">
              <div className="w-40 h-[90px] bg-neutral-800 rounded-lg"></div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="h-5 bg-neutral-800 rounded w-full mb-2"></div>
              <div className="h-4 bg-neutral-800 rounded w-1/3 mb-2"></div>
              <div className="h-3 bg-neutral-800 rounded w-1/4"></div>
            </div>
            <div className="h-8 w-8 bg-neutral-800 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
