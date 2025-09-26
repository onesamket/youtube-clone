export default function VideoCommentsSkeleton() {
  return (
    <div className="mt-6 animate-pulse">
      <div className="h-6 w-32 bg-neutral-800 rounded mb-4"></div>
      <div className="flex gap-3 mb-6">
        <div className="h-10 w-10 rounded-full bg-neutral-800"></div>
        <div className="flex-1">
          <div className="h-24 bg-neutral-800 rounded"></div>
        </div>
      </div>
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex gap-3">
            <div className="h-10 w-10 rounded-full bg-neutral-800"></div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <div className="h-4 w-24 bg-neutral-800 rounded"></div>
                <div className="h-3 w-16 bg-neutral-800 rounded"></div>
              </div>
              <div className="h-4 w-full bg-neutral-800 rounded mb-1"></div>
              <div className="h-4 w-3/4 bg-neutral-800 rounded mb-2"></div>
              <div className="flex gap-2">
                <div className="h-8 w-16 bg-neutral-800 rounded"></div>
                <div className="h-8 w-16 bg-neutral-800 rounded"></div>
                <div className="h-8 w-16 bg-neutral-800 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
