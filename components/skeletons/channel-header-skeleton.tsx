export default function ChannelHeaderSkeleton() {
  return (
    <div className="animate-pulse">
      {/* Banner skeleton */}
      <div className="h-[250px] bg-neutral-800"></div>

      {/* Channel info skeleton */}
      <div className="flex items-center gap-4 p-4">
        <div className="h-20 w-20 rounded-full bg-neutral-800"></div>

        <div className="flex-1">
          <div className="h-7 w-48 bg-neutral-800 rounded mb-2"></div>
          <div className="h-4 w-72 bg-neutral-800 rounded mb-2"></div>
          <div className="h-4 w-96 bg-neutral-800 rounded"></div>
        </div>

        <div className="h-10 w-32 bg-neutral-800 rounded"></div>
      </div>

      {/* Tabs skeleton */}
      <div className="border-b p-4">
        <div className="flex gap-4">
          <div className="h-8 w-20 bg-neutral-800 rounded"></div>
          <div className="h-8 w-20 bg-neutral-800 rounded"></div>
          <div className="h-8 w-20 bg-neutral-800 rounded"></div>
          <div className="h-8 w-20 bg-neutral-800 rounded"></div>
        </div>
      </div>
    </div>
  );
}
