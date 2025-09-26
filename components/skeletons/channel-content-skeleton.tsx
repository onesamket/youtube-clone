export default function ChannelContentSkeleton() {
  return (
    <div className="mt-6 animate-pulse">
      <div className="h-7 w-32 bg-neutral-800 rounded mb-6"></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i}>
            <div className="aspect-video bg-neutral-800 rounded-xl"></div>
            <div className="h-5 bg-neutral-800 rounded w-full mt-2 mb-1"></div>
            <div className="h-4 bg-neutral-800 rounded w-3/4 mb-1"></div>
            <div className="h-3 bg-neutral-800 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
