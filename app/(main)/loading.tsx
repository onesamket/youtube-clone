export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background text-center">
      <div className="relative">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-primary font-bold text-lg">YT</span>
        </div>
      </div>
      <p className="text-muted-foreground mt-4">Loading, please wait...</p>
    </div>
  );
}
