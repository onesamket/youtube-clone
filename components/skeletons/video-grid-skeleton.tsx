export default function VideoGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 animate-pulse">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i}>
          <div className="aspect-video bg-neutral-800 rounded-xl"></div>
          <div className="mt-2 flex gap-2">
            <div className="h-9 w-9 rounded-full bg-neutral-800"></div>
            <div className="flex-1">
              <div className="h-4 bg-neutral-800 rounded w-full mb-2"></div>
              <div className="h-4 bg-neutral-800 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-neutral-800 rounded w-1/2"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
