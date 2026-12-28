import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { addComment, updateTicket } from "@/app/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  assignees,
  getTicket,
  listComments,
  listEvents,
  priorities,
  priorityLabels,
  statusLabels,
  statuses,
} from "@/lib/tickets";

export default async function TicketPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
          <div className="h-8 w-56 animate-pulse rounded-md bg-muted" />
          <div className="mt-8 h-64 animate-pulse rounded-xl bg-muted" />
        </main>
      }
    >
      <TicketDetail params={params} />
    </Suspense>
  );
}

async function TicketDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ticketId = Number(id);
  if (!Number.isInteger(ticketId)) notFound();

  const ticket = await getTicket(ticketId);
  if (!ticket) notFound();

  const [comments, events] = await Promise.all([
    listComments(ticket.id),
    listEvents(ticket.id),
  ]);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
      <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
        Back to queue
      </Link>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge variant="secondary">{ticket.number}</Badge>
        <Badge variant="outline">{statusLabels[ticket.status]}</Badge>
        <Badge variant={ticket.priority === "urgent" ? "destructive" : "outline"}>
          {priorityLabels[ticket.priority]}
        </Badge>
      </div>
      <h1 className="mt-3 font-heading text-3xl tracking-tight">{ticket.title}</h1>
      <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">
        {ticket.description}
      </p>

      <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Info label="Requester" value={`${ticket.requester_name} · ${ticket.requester_email}`} />
        <Info label="Category" value={ticket.category} />
        <Info label="Assignee" value={ticket.assignee} />
        <Info label="Updated" value={formatStamp(ticket.updated_at)} />
      </dl>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <section className="space-y-6">
          <form
            key={ticket.updated_at}
            action={updateTicket}
            className="space-y-4 rounded-xl bg-card p-4 ring-1 ring-foreground/10"
          >
            <h2 className="font-heading text-xl">Update ticket</h2>
            <input type="hidden" name="id" value={ticket.id} />
            <SelectField
              label="Working as"
              name="actor"
              defaultValue="Alex Rivera"
              options={assignees
                .filter((assignee) => assignee !== "Unassigned")
                .map((assignee) => ({ value: assignee, label: assignee }))}
            />
            <div className="grid gap-4 sm:grid-cols-3">
              <SelectField label="Status" name="status" defaultValue={ticket.status} options={statuses.map((status) => ({ value: status, label: statusLabels[status] }))} />
              <SelectField label="Priority" name="priority" defaultValue={ticket.priority} options={priorities.map((priority) => ({ value: priority, label: priorityLabels[priority] }))} />
              <SelectField label="Assignee" name="assignee" defaultValue={ticket.assignee} options={assignees.map((assignee) => ({ value: assignee, label: assignee }))} />
            </div>
            <Button type="submit">Save changes</Button>
          </form>

          <section className="rounded-xl bg-card p-4 ring-1 ring-foreground/10">
            <h2 className="font-heading text-xl">Work notes</h2>
            {comments.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                No notes yet. Record what you checked before you change the status.
              </p>
            ) : (
              <ul className="mt-4 space-y-4">
                {comments.map((comment) => (
                  <li key={comment.id} className="border-t border-border pt-3 first:border-0 first:pt-0">
                    <p className="text-sm font-medium">{comment.author}</p>
                    <p className="mt-1 text-sm leading-6">{comment.body}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatStamp(comment.created_at)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <form key={`${ticket.id}-${comments.length}`} action={addComment} className="mt-5 space-y-3">
              <input type="hidden" name="id" value={ticket.id} />
              <SelectField
                label="Note author"
                name="author"
                defaultValue="Alex Rivera"
                options={assignees
                  .filter((assignee) => assignee !== "Unassigned")
                  .map((assignee) => ({ value: assignee, label: assignee }))}
              />
              <Label htmlFor="body">Add a note</Label>
              <Textarea id="body" name="body" required rows={4} />
              <Button type="submit">Save note</Button>
            </form>
          </section>
        </section>

        <aside className="rounded-xl bg-card p-4 ring-1 ring-foreground/10">
          <h2 className="font-heading text-xl">Activity</h2>
          {events.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">No activity recorded.</p>
          ) : (
            <ol className="mt-4 space-y-4">
              {events.map((event) => (
                <li key={event.id}>
                  <p className="text-sm leading-6">{event.message}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {event.actor} · {formatStamp(event.created_at)}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </aside>
      </div>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-card p-4 ring-1 ring-foreground/10">
      <dt className="text-xs tracking-wide text-muted-foreground uppercase">{label}</dt>
      <dd className="mt-1 text-sm leading-6">{value}</dd>
    </div>
  );
}

function SelectField({
  label,
  name,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  defaultValue: string;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <select
        id={name}
        name={name}
        defaultValue={defaultValue}
        className="h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function formatStamp(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/New_York",
  }).format(date);
}
