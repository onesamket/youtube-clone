export default function NotificationsListSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="flex justify-between items-center mb-6">
        <div className="h-10 w-48 bg-neutral-800 rounded"></div>
        <div className="h-9 w-32 bg-neutral-800 rounded"></div>
      </div>

      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex gap-4 p-3 rounded-lg">
            <div className="h-12 w-12 bg-neutral-800 rounded-full"></div>

            <div className="flex-1">
              <div className="h-4 w-3/4 bg-neutral-800 rounded mb-2"></div>
              <div className="h-4 w-1/2 bg-neutral-800 rounded mb-2"></div>
              <div className="h-3 w-24 bg-neutral-800 rounded"></div>
            </div>

            <div className="h-8 w-8 bg-neutral-800 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
