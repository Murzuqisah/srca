export default function Loading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div
        className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"
        role="status"
        aria-label="Loading"
      >
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}
