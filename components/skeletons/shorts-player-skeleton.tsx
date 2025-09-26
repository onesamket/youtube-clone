export default function ShortsPlayerSkeleton() {
  return (
    <div className="h-full w-full bg-black flex items-center justify-center">
      <div className="animate-pulse flex flex-col items-center">
        <div className="h-16 w-16 rounded-full bg-neutral-800"></div>
        <div className="h-4 w-32 bg-neutral-800 rounded mt-4"></div>
      </div>

      {/* Right side action buttons skeleton */}
      <div className="absolute right-4 bottom-24 flex flex-col items-center gap-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="h-10 w-10 rounded-full bg-neutral-800"></div>
            <div className="h-3 w-12 bg-neutral-800 rounded mt-1"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
