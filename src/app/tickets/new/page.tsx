import type { ReactNode } from "react";
import { createTicket } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { categories, priorities, priorityLabels } from "@/lib/tickets";

export default function NewTicketPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6">
      <h1 className="font-heading text-3xl tracking-tight">New ticket</h1>
      <p className="mt-2 text-muted-foreground">
        Capture the caller, the symptom, and the impact. The ticket starts as
        Open and Unassigned.
      </p>
      <form action={createTicket} className="mt-8 space-y-5">
        <Field label="Requester name" htmlFor="requester_name">
          <Input id="requester_name" name="requester_name" required />
        </Field>
        <Field label="Requester email" htmlFor="requester_email">
          <Input id="requester_email" name="requester_email" type="email" required />
        </Field>
        <Field label="Title" htmlFor="title">
          <Input id="title" name="title" required />
        </Field>
        <Field label="Description" htmlFor="description">
          <Textarea id="description" name="description" required rows={6} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Category" htmlFor="category">
            <select
              id="category"
              name="category"
              required
              className="h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm"
              defaultValue="Password reset"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Priority" htmlFor="priority">
            <select
              id="priority"
              name="priority"
              required
              className="h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm"
              defaultValue="medium"
            >
              {priorities.map((priority) => (
                <option key={priority} value={priority}>
                  {priorityLabels[priority]}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <Button type="submit">Create ticket</Button>
      </form>
    </main>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
