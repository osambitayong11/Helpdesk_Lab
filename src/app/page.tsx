import Link from "next/link";
import { Suspense } from "react";
import { TicketQueue } from "@/components/ticket-queue";
import { buttonVariants } from "@/components/ui/button";
import { listTickets, statusLabels, statuses } from "@/lib/tickets";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
          <div className="h-8 w-56 animate-pulse rounded-md bg-muted" />
          <div className="mt-8 h-64 animate-pulse rounded-xl bg-muted" />
        </main>
      }
    >
      <QueueBoard />
    </Suspense>
  );
}

async function QueueBoard() {
  const tickets = await listTickets();
  const counts = Object.fromEntries(
    statuses.map((status) => [
      status,
      tickets.filter((ticket) => ticket.status === status).length,
    ]),
  ) as Record<(typeof statuses)[number], number>;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium tracking-wide text-primary uppercase">
            Service desk queue
          </p>
          <h1 className="mt-2 font-heading text-3xl tracking-tight">
            Open work for today
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Triage password, access, hardware, and network tickets. Sample
            records are included so you can walk through a shift without
            starting from an empty board.
          </p>
        </div>
        <Link href="/tickets/new" className={buttonVariants()}>
          New ticket
        </Link>
      </div>

      <section className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {statuses.map((status) => (
          <div key={status} className="rounded-xl bg-card p-4 ring-1 ring-foreground/10">
            <p className="text-sm text-muted-foreground">{statusLabels[status]}</p>
            <p className="mt-2 font-heading text-3xl">{counts[status]}</p>
          </div>
        ))}
      </section>

      <section className="mt-8">
        <TicketQueue tickets={tickets} />
      </section>
    </main>
  );
}
