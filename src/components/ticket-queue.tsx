"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  priorityLabels,
  statusLabels,
  statuses,
  type Ticket,
} from "@/lib/ticket-meta";

export function TicketQueue({ tickets }: { tickets: Ticket[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof statuses)[number] | "all">("all");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tickets.filter((ticket) => {
      if (status !== "all" && ticket.status !== status) return false;
      if (!needle) return true;
      return [
        ticket.number,
        ticket.title,
        ticket.requester_name,
        ticket.category,
        ticket.assignee,
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [query, status, tickets]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <label className="block min-w-0 flex-1">
          <span className="sr-only">Search tickets</span>
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by ticket, requester, or assignee"
            className="h-9"
          />
        </label>
        <div className="flex flex-wrap gap-1.5">
          <Button
            type="button"
            size="sm"
            variant={status === "all" ? "default" : "outline"}
            onClick={() => setStatus("all")}
          >
            All
          </Button>
          {statuses.map((value) => (
            <Button
              key={value}
              type="button"
              size="sm"
              variant={status === value ? "default" : "outline"}
              onClick={() => setStatus(value)}
            >
              {statusLabels[value]}
            </Button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card px-5 py-12 text-center">
          <h2 className="font-heading text-xl">No tickets match this view</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Clear the search, choose All, or open a new ticket for the next
            caller.
          </p>
        </div>
      ) : (
        <>
        <ul className="space-y-3 md:hidden">
          {results.map((ticket) => (
            <li key={ticket.id} className="rounded-xl bg-card p-4 ring-1 ring-foreground/10">
              <Link href={`/tickets/${ticket.id}`} className="font-medium hover:underline">
                {ticket.number}
              </Link>
              <p className="mt-1 text-sm">{ticket.title}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                {ticket.requester_name} · {ticket.category}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <Badge variant={ticket.priority === "urgent" ? "destructive" : "secondary"}>
                  {priorityLabels[ticket.priority]}
                </Badge>
                <Badge variant="outline">{statusLabels[ticket.status]}</Badge>
                <Badge variant="outline">{ticket.assignee}</Badge>
              </div>
            </li>
          ))}
        </ul>
        <div className="hidden overflow-x-auto rounded-xl bg-card ring-1 ring-foreground/10 md:block">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-border bg-muted/60 text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Ticket</th>
                <th className="px-4 py-3 font-medium">Requester</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Priority</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Assignee</th>
              </tr>
            </thead>
            <tbody>
              {results.map((ticket) => (
                <tr key={ticket.id} className="border-b border-border last:border-0">
                  <td className="px-4 py-3">
                    <Link href={`/tickets/${ticket.id}`} className="font-medium hover:underline">
                      {ticket.number}
                    </Link>
                    <p className="mt-1 max-w-sm text-muted-foreground">{ticket.title}</p>
                  </td>
                  <td className="px-4 py-3">{ticket.requester_name}</td>
                  <td className="px-4 py-3">{ticket.category}</td>
                  <td className="px-4 py-3">
                    <Badge variant={ticket.priority === "urgent" ? "destructive" : "secondary"}>
                      {priorityLabels[ticket.priority]}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">{statusLabels[ticket.status]}</td>
                  <td className="px-4 py-3">{ticket.assignee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
      )}
    </div>
  );
}
