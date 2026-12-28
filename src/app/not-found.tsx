import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col items-start px-4 py-16 sm:px-6">
      <h1 className="font-heading text-3xl tracking-tight">Page not found</h1>
      <p className="mt-3 leading-7 text-muted-foreground">
        That page or ticket is not in the help desk. Return to the queue and
        search by requester or ticket ID.
      </p>
      <Link href="/" className={`${buttonVariants()} mt-6`}>
        Back to queue
      </Link>
    </main>
  );
}
