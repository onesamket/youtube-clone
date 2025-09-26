export default function SubscriptionsGridSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="flex overflow-x-auto pb-4 mb-6 gap-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="flex-shrink-0 flex flex-col items-center gap-1">
            <div className="h-[60px] w-[60px] rounded-full bg-neutral-800"></div>
            <div className="h-4 w-16 bg-neutral-800 rounded"></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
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
    </div>
  );
}
