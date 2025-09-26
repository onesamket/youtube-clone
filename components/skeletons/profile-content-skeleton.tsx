export default function ProfileContentSkeleton() {
  return (
    <div className="mt-6 animate-pulse">
      <div className="flex justify-between items-center mb-6">
        <div className="h-7 w-32 bg-neutral-800 rounded"></div>
        <div className="h-10 w-32 bg-neutral-800 rounded"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i}>
            <div className="aspect-video bg-neutral-800 rounded-lg mb-2"></div>
            <div className="h-5 w-full bg-neutral-800 rounded mb-2"></div>
            <div className="h-4 w-24 bg-neutral-800 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
