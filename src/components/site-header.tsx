import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

const links = [
  { href: "/", label: "Queue" },
  { href: "/tickets/new", label: "New ticket" },
  { href: "/lab", label: "AD lab" },
  { href: "/portfolio", label: "Job portfolio" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-[oklch(0.27_0.03_250)] text-[oklch(0.97_0.01_90)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link href="/" className="min-w-0">
          <p className="font-heading text-lg tracking-tight">Northline Help Desk</p>
          <p className="text-sm text-[oklch(0.82_0.02_90)]">
            Ticketing queue and AWS Active Directory lab
          </p>
        </Link>
        <nav className="flex flex-wrap gap-1" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={buttonVariants({
                variant: "ghost",
                className:
                  "text-[oklch(0.97_0.01_90)] hover:bg-white/10 hover:text-white",
              })}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
