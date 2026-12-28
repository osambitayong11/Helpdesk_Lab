# Northline Help Desk

A portfolio project for help desk and IT support roles. It includes a working ticketing queue and an optional AWS Active Directory lab kit.

## What you can do

- Triage sample tickets, create new ones, assign them, and add work notes
- Follow the AD lab guide when you are ready to launch Windows servers in your own AWS account
- Use the portfolio page for resume bullets and interview talking points
- Open `docs/Northline-Help-Desk-Guide.pptx` for a walkthrough of the code and help desk job tips

The ticketing app stores data in Postgres when `DATABASE_URL` is set. Local development uses an embedded database in `.pglite/`.

## Run the ticketing app

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js.

## AWS lab

The Terraform and PowerShell are in `infra/` and `scripts/`. Read `docs/aws-lab.md` before you apply. Nothing in this repository launches AWS resources by itself. Windows instances cost money.

## Scripts

- `npm run dev` — start the ticketing app
- `npm run build` — production build and database migrate
- `npm run start` — serve the production build
- `npm run lint` — run ESLint

## Safety

- Do not commit AWS keys, `terraform.tfvars`, or Windows passwords
- Keep RDP limited to your admin IP
- Verify identity before password resets or unlocks, even in the lab
