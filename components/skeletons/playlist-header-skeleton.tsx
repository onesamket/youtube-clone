export default function PlaylistHeaderSkeleton() {
  return (
    <div className="bg-secondary/20 p-6 animate-pulse">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="aspect-video md:w-[360px] rounded-xl bg-neutral-800"></div>
        <div className="flex-1">
          <div className="h-8 w-64 bg-neutral-800 rounded mb-2"></div>
          <div className="h-4 w-full bg-neutral-800 rounded mb-4"></div>
          <div className="h-4 w-48 bg-neutral-800 rounded mb-6"></div>
          <div className="flex gap-3">
            <div className="h-10 w-24 bg-neutral-800 rounded"></div>
            <div className="h-10 w-24 bg-neutral-800 rounded"></div>
            <div className="h-10 w-10 bg-neutral-800 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
