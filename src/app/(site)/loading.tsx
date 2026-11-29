export default function Loading() {
  return (
    <div className="container-page py-16" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading page content…</span>
      <div className="h-3 w-28 animate-pulse bg-line" />
      <div className="mt-6 h-10 w-full max-w-2xl animate-pulse bg-line" />
      <div className="mt-3 h-10 w-full max-w-xl animate-pulse bg-line" />
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-48 animate-pulse bg-line/70" />
        ))}
      </div>
    </div>
  );
}
