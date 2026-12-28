import { connection } from "next/server";
import { sql } from "@/lib/db";
import type { Ticket, TicketComment, TicketEvent } from "@/lib/ticket-meta";

export {
  assignees,
  categories,
  isAssignee,
  isCategory,
  isPriority,
  isStatus,
  priorities,
  priorityLabels,
  statusLabels,
  statuses,
} from "@/lib/ticket-meta";
export type {
  Assignee,
  Category,
  Priority,
  Status,
  Ticket,
  TicketComment,
  TicketEvent,
} from "@/lib/ticket-meta";

export async function listTickets() {
  await connection();
  return sql<Ticket>(
    `select id, number, title, description, requester_name, requester_email,
            category, priority, status, assignee, created_at::text, updated_at::text
     from tickets
     order by
       case priority
         when 'urgent' then 1
         when 'high' then 2
         when 'medium' then 3
         else 4
       end,
       updated_at desc,
       number desc`,
  );
}

export async function getTicket(id: number) {
  await connection();
  const rows = await sql<Ticket>(
    `select id, number, title, description, requester_name, requester_email,
            category, priority, status, assignee, created_at::text, updated_at::text
     from tickets
     where id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

export async function listComments(ticketId: number) {
  await connection();
  return sql<TicketComment>(
    `select id, ticket_id, author, body, created_at::text
     from ticket_comments
     where ticket_id = $1
     order by created_at asc`,
    [ticketId],
  );
}

export async function listEvents(ticketId: number) {
  await connection();
  return sql<TicketEvent>(
    `select id, ticket_id, actor, message, created_at::text
     from ticket_events
     where ticket_id = $1
     order by created_at desc`,
    [ticketId],
  );
}

export async function nextTicketNumber() {
  await connection();
  const rows = await sql<{ max_number: string | null }>(
    `select max(number) as max_number from tickets`,
  );
  const current = rows[0]?.max_number ?? "HD-1000";
  const numeric = Number(current.replace("HD-", "")) || 1000;
  return `HD-${numeric + 1}`;
}
