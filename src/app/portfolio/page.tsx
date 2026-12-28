const bullets = [
  "Built a help desk ticketing queue with priority, assignment, work notes, and status history.",
  "Designed an AWS Active Directory lab with a domain controller, restricted admin access, and documented password-reset and unlock procedures.",
  "Practiced first-line support tasks: intake, triage, identity verification, account unlock, and clear ticket notes.",
  "Wrote runbooks a second technician could follow without tribal knowledge.",
];

const talkingPoints = [
  "Walk through HD-1002: verify identity, unlock the account, and write the note.",
  "Explain why RDP is limited to one admin IP and why SSM is the safer default.",
  "Show a new ticket from intake to assignment, then resolve it with a work note.",
  "Describe what you would escalate: repeated lockouts, suspected compromise, or a failed domain join after DNS checks.",
];

export default function PortfolioPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <p className="text-sm font-medium tracking-wide text-primary uppercase">
        Help desk applications
      </p>
      <h1 className="mt-2 font-heading text-3xl tracking-tight">
        How to use this project when you apply
      </h1>
      <p className="mt-4 leading-7 text-muted-foreground">
        Hiring managers want evidence that you can take a ticket, work it, and
        write it down. Put the GitHub link on your resume, then use the bullets
        and interview notes below. This page does not submit applications for
        you.
      </p>
      <section className="mt-8">
        <h2 className="font-heading text-xl">Resume bullets</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="font-heading text-xl">Interview demo</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
          {talkingPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="font-heading text-xl">GitHub checklist</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
          <li>Keep the README short: what the lab is, how to run the ticket app, and that AWS is optional.</li>
          <li>Add screenshots of the queue, one ticket, and Active Directory Users and Computers after you launch the lab.</li>
          <li>Do not commit AWS keys, RDP passwords, or a real public IP allow-list you still use.</li>
        </ul>
      </section>
    </main>
  );
}
