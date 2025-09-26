export default function VideoInfoSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-7 w-3/4 bg-neutral-800 rounded mb-4"></div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center">
          <div className="h-10 w-10 rounded-full bg-neutral-800"></div>
          <div className="ml-2">
            <div className="h-5 w-32 bg-neutral-800 rounded mb-1"></div>
            <div className="h-3 w-24 bg-neutral-800 rounded"></div>
          </div>
          <div className="h-8 w-24 bg-neutral-800 rounded ml-4"></div>
        </div>
        <div className="flex gap-2">
          <div className="h-8 w-24 bg-neutral-800 rounded-full"></div>
          <div className="h-8 w-24 bg-neutral-800 rounded-full"></div>
          <div className="h-8 w-24 bg-neutral-800 rounded-full"></div>
        </div>
      </div>
      <div className="mt-4 bg-neutral-800/30 rounded-lg p-3">
        <div className="h-4 w-48 bg-neutral-800 rounded mb-2"></div>
        <div className="h-4 w-full bg-neutral-800 rounded mb-2"></div>
        <div className="h-4 w-full bg-neutral-800 rounded mb-2"></div>
        <div className="h-4 w-3/4 bg-neutral-800 rounded"></div>
      </div>
    </div>
  );
}
