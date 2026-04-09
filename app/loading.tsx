export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <div className="relative w-16 h-16 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full border-2 border-border-subtle" />
          <div className="absolute inset-0 rounded-full border-2 border-accent-blue border-t-transparent animate-spin" />
        </div>
        <p className="text-text-muted text-sm">Loading...</p>
      </div>
    </div>
  );
}