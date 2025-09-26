export default function CreateShortFormSkeleton() {
  return (
    <div className="bg-card border rounded-lg shadow-sm animate-pulse">
      <div className="p-10 flex flex-col items-center justify-center border-2 border-dashed rounded-lg">
        <div className="h-16 w-16 bg-neutral-800 rounded-full mb-4"></div>
        <div className="h-6 bg-neutral-800 rounded w-64 mb-2"></div>
        <div className="h-4 bg-neutral-800 rounded w-80 mb-2"></div>
        <div className="h-4 bg-neutral-800 rounded w-72 mb-6"></div>
        <div className="h-10 bg-neutral-800 rounded-full w-32"></div>
      </div>
    </div>
  );
}
