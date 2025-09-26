export default function CreatePlaylistFormSkeleton() {
  return (
    <div className="bg-card border rounded-lg shadow-sm p-6 animate-pulse">
      <div className="space-y-6">
        <div className="grid gap-2">
          <div className="h-5 w-32 bg-neutral-800 rounded"></div>
          <div className="h-10 w-full bg-neutral-800 rounded"></div>
        </div>

        <div className="grid gap-2">
          <div className="h-5 w-32 bg-neutral-800 rounded"></div>
          <div className="h-24 w-full bg-neutral-800 rounded"></div>
        </div>

        <div className="grid gap-4">
          <div className="h-5 w-24 bg-neutral-800 rounded"></div>
          <div className="h-20 w-full bg-neutral-800 rounded"></div>
          <div className="h-20 w-full bg-neutral-800 rounded"></div>
        </div>

        <div className="flex justify-end gap-3">
          <div className="h-10 w-24 bg-neutral-800 rounded"></div>
          <div className="h-10 w-24 bg-neutral-800 rounded"></div>
        </div>
      </div>
    </div>
  );
}
