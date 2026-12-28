export default function LabPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <p className="text-sm font-medium tracking-wide text-primary uppercase">
        AWS lab kit
      </p>
      <h1 className="mt-2 font-heading text-3xl tracking-tight">
        Domain controller lab for help desk practice
      </h1>
      <p className="mt-4 leading-7 text-muted-foreground">
        This repository includes Terraform and PowerShell for a small Windows
        Active Directory lab in AWS. Nothing is launched until you run it in
        your own account. Windows instances cost money, so review the estimate
        before you apply.
      </p>
      <section className="mt-8 space-y-3">
        <h2 className="font-heading text-xl">What the lab builds</h2>
        <ul className="list-disc space-y-2 pl-5 leading-7">
          <li>A VPC and public subnet for a Windows Server domain controller</li>
          <li>An optional Windows client for domain-join practice</li>
          <li>Security groups that keep RDP limited to your admin IP</li>
          <li>SSM access so you can manage the instance without opening RDP to the internet</li>
          <li>Scripts to promote the forest, create users, reset passwords, and unlock accounts</li>
        </ul>
      </section>
      <section className="mt-8 space-y-3">
        <h2 className="font-heading text-xl">Where to start</h2>
        <ol className="list-decimal space-y-2 pl-5 leading-7">
          <li>Read <code>docs/aws-lab.md</code> for cost, prerequisites, and the apply steps.</li>
          <li>Copy <code>infra/terraform.tfvars.example</code> and set your IP and key pair.</li>
          <li>After the domain is up, practice the tasks in <code>docs/helpdesk-runbook.md</code>.</li>
          <li>Record screenshots for GitHub: AD users, a password reset, and a resolved ticket.</li>
        </ol>
      </section>
    </main>
  );
}
