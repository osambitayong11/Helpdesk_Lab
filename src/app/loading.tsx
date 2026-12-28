export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <div className="h-8 w-56 animate-pulse rounded-md bg-muted" />
      <div className="mt-4 h-4 w-full max-w-xl animate-pulse rounded-md bg-muted" />
      <div className="mt-8 h-64 animate-pulse rounded-xl bg-muted" />
    </main>
  );
}
