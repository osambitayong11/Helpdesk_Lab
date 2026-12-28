"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { assertSameOriginWrite } from "@/lib/request-guard";
import {
  getTicket,
  isAssignee,
  isCategory,
  isPriority,
  isStatus,
  nextTicketNumber,
  statusLabels,
} from "@/lib/tickets";

function readString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function createTicket(formData: FormData) {
  await assertSameOriginWrite();
  const title = readString(formData, "title");
  const description = readString(formData, "description");
  const requesterName = readString(formData, "requester_name");
  const requesterEmail = readString(formData, "requester_email");
  const category = readString(formData, "category");
  const priority = readString(formData, "priority");

  if (
    !title ||
    !description ||
    !requesterName ||
    !requesterEmail ||
    !isCategory(category) ||
    !isPriority(priority)
  ) {
    throw new Error("Fill in every required ticket field.");
  }

  const number = await nextTicketNumber();
  const rows = await sql<{ id: number }>(
    `insert into tickets (
       number, title, description, requester_name, requester_email, category, priority, status, assignee
     ) values ($1, $2, $3, $4, $5, $6, $7, 'open', 'Unassigned')
     returning id`,
    [
      number,
      title,
      description,
      requesterName,
      requesterEmail,
      category,
      priority,
    ],
  );
  const ticketId = rows[0]?.id;
  if (!ticketId) throw new Error("The ticket could not be created.");

  await sql(
    `insert into ticket_events (ticket_id, actor, message) values ($1, $2, $3)`,
    [ticketId, requesterName, "Ticket opened from the help desk queue."],
  );

  revalidatePath("/");
  redirect(`/tickets/${ticketId}`);
}

export async function updateTicket(formData: FormData) {
  await assertSameOriginWrite();
  const id = Number(readString(formData, "id"));
  const status = readString(formData, "status");
  const priority = readString(formData, "priority");
  const assignee = readString(formData, "assignee");
  const actor = readString(formData, "actor");
  if (!isAssignee(actor) || actor === "Unassigned") {
    throw new Error("Choose the technician who is updating the ticket.");
  }

  if (!Number.isInteger(id) || !isStatus(status) || !isPriority(priority) || !isAssignee(assignee)) {
    throw new Error("The ticket update is missing a valid status, priority, or assignee.");
  }

  const current = await getTicket(id);
  if (!current) throw new Error("That ticket was not found.");

  await sql(
    `update tickets
     set status = $2, priority = $3, assignee = $4, updated_at = now()
     where id = $1`,
    [id, status, priority, assignee],
  );

  const changes: string[] = [];
  if (current.status !== status) {
    changes.push(`status to ${statusLabels[status]}`);
  }
  if (current.priority !== priority) {
    changes.push(`priority to ${priority}`);
  }
  if (current.assignee !== assignee) {
    changes.push(`assignee to ${assignee}`);
  }
  if (changes.length > 0) {
    await sql(
      `insert into ticket_events (ticket_id, actor, message) values ($1, $2, $3)`,
      [id, actor, `Updated ${changes.join(", ")}.`],
    );
  }

  revalidatePath("/");
  revalidatePath(`/tickets/${id}`);
}

export async function addComment(formData: FormData) {
  await assertSameOriginWrite();
  const id = Number(readString(formData, "id"));
  const author = readString(formData, "author");
  if (!isAssignee(author) || author === "Unassigned") {
    throw new Error("Choose the technician who is writing the note.");
  }
  const body = readString(formData, "body");
  if (!Number.isInteger(id) || !body) {
    throw new Error("Write a comment before saving.");
  }
  const current = await getTicket(id);
  if (!current) throw new Error("That ticket was not found.");

  await sql(
    `insert into ticket_comments (ticket_id, author, body) values ($1, $2, $3)`,
    [id, author, body],
  );
  await sql(
    `insert into ticket_events (ticket_id, actor, message) values ($1, $2, $3)`,
    [id, author, "Added a work note."],
  );
  await sql(`update tickets set updated_at = now() where id = $1`, [id]);

  revalidatePath("/");
  revalidatePath(`/tickets/${id}`);
}
