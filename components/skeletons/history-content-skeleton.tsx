export default function HistoryContentSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <div className="h-10 w-24 bg-neutral-800 rounded"></div>
          <div className="h-10 w-24 bg-neutral-800 rounded"></div>
          <div className="h-10 w-24 bg-neutral-800 rounded"></div>
          <div className="h-10 w-24 bg-neutral-800 rounded"></div>
        </div>
        <div className="h-10 w-40 bg-neutral-800 rounded"></div>
      </div>

      <div className="space-y-4">
        <div className="h-6 w-24 bg-neutral-800 rounded"></div>
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-4 p-2">
              <div className="aspect-video md:w-[240px] bg-neutral-800 rounded-xl flex-shrink-0"></div>
              <div className="flex-1">
                <div className="h-6 bg-neutral-800 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-neutral-800 rounded w-1/3 mb-2"></div>
                <div className="h-3 bg-neutral-800 rounded w-1/4 mb-3"></div>
                <div className="h-4 bg-neutral-800 rounded w-full mb-1"></div>
                <div className="h-4 bg-neutral-800 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-6 w-24 bg-neutral-800 rounded mt-8"></div>
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-4 p-2">
              <div className="aspect-video md:w-[240px] bg-neutral-800 rounded-xl flex-shrink-0"></div>
              <div className="flex-1">
                <div className="h-6 bg-neutral-800 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-neutral-800 rounded w-1/3 mb-2"></div>
                <div className="h-3 bg-neutral-800 rounded w-1/4 mb-3"></div>
                <div className="h-4 bg-neutral-800 rounded w-full mb-1"></div>
                <div className="h-4 bg-neutral-800 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
