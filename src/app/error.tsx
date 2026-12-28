"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col items-start px-4 py-16 sm:px-6">
      <h1 className="font-heading text-3xl tracking-tight">
        The help desk could not load
      </h1>
      <p className="mt-3 leading-7 text-muted-foreground">
        Try again. If a ticket save failed, check that every required field is
        filled in and reload the queue.
      </p>
      <Button type="button" className="mt-6" onClick={reset}>
        Try again
      </Button>
    </main>
  );
}
