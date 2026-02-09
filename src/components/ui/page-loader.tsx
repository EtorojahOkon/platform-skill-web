export default function PageLoader() {
  return (
    <div className="flex justify-center items-center h-full bg-transparent max-h-screen overflow-hidden">
      <div
        className="animate-spin inline-block size-8 border-3 border-current border-t-transparent text-primary rounded-full"
        role="status"
        aria-label="loading"
      >
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}
