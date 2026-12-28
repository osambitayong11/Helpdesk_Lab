#!/usr/bin/env python3
"""Build the Northline Help Desk project and job-tips slide deck."""

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Emu, Inches, Pt

NAVY = RGBColor(0x1C, 0x2B, 0x3A)
INK = RGBColor(0x1F, 0x29, 0x33)
MUTED = RGBColor(0x5C, 0x6B, 0x76)
CREAM = RGBColor(0xF6, 0xF3, 0xEC)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
TEAL = RGBColor(0x2F, 0x5D, 0x62)
RULE = RGBColor(0xD9, 0xD2, 0xC5)

SLIDE_W = Inches(13.333)
SLIDE_H = Inches(7.5)


def set_run(run, text, size, color, bold=False, font="Calibri"):
    run.text = text
    run.font.size = Pt(size)
    run.font.color.rgb = color
    run.font.bold = bold
    run.font.name = font
    rpr = run._r.get_or_add_rPr()
    latin = rpr.find(qn("a:latin"))
    if latin is None:
        latin = rpr.makeelement(qn("a:latin"), {})
        rpr.append(latin)
    latin.set("typeface", font)


def add_text(slide, text, left, top, width, height, size=20, color=INK, bold=False, align=PP_ALIGN.LEFT):
    box = slide.shapes.add_textbox(left, top, width, height)
    frame = box.text_frame
    frame.word_wrap = True
    paragraph = frame.paragraphs[0]
    paragraph.alignment = align
    set_run(paragraph.add_run(), text, size, color, bold)
    return box


def add_bullets(slide, items, left, top, width, height, size=20, color=INK, spacing=10):
    box = slide.shapes.add_textbox(left, top, width, height)
    frame = box.text_frame
    frame.word_wrap = True
    for index, item in enumerate(items):
        paragraph = frame.paragraphs[0] if index == 0 else frame.add_paragraph()
        paragraph.alignment = PP_ALIGN.LEFT
        paragraph.level = 0
        paragraph.space_after = Pt(spacing)
        set_run(paragraph.add_run(), item, size, color)
    return box


def paint(slide, color):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color


def bar(slide, color=NAVY, height=Inches(0.18)):
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, SLIDE_W, height)
    shape.fill.solid()
    shape.fill.fore_color.rgb = color
    shape.line.fill.background()


def footer(slide, page, total):
    add_text(
        slide,
        "Northline Help Desk  ·  Helpdesk_Lab",
        Inches(0.55),
        Inches(7.12),
        Inches(8),
        Inches(0.28),
        size=12,
        color=MUTED,
    )
    add_text(
        slide,
        f"{page}  /  {total}",
        Inches(10.4),
        Inches(7.12),
        Inches(2.3),
        Inches(0.28),
        size=12,
        color=MUTED,
        align=PP_ALIGN.RIGHT,
    )


def content_slide(prs, title, page, total):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    paint(slide, CREAM)
    bar(slide)
    add_text(slide, title, Inches(0.55), Inches(0.38), Inches(12.2), Inches(0.6), size=30, color=NAVY, bold=True)
    rule = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.55), Inches(1.08), Inches(2.1), Inches(0.045))
    rule.fill.solid()
    rule.fill.fore_color.rgb = TEAL
    rule.line.fill.background()
    footer(slide, page, total)
    return slide


def build():
    prs = Presentation()
    prs.slide_width = SLIDE_W
    prs.slide_height = SLIDE_H
    total = 16

    # 1 title
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    paint(slide, NAVY)
    add_text(slide, "NORTHLINE HELP DESK", Inches(0.7), Inches(1.7), Inches(11.5), Inches(0.4), size=16, color=RGBColor(0xC9, 0xD6, 0xD4), bold=True)
    add_text(slide, "How to code the projects", Inches(0.7), Inches(2.2), Inches(11.8), Inches(0.9), size=40, color=WHITE, bold=True)
    add_text(slide, "and prepare for IT help desk jobs", Inches(0.7), Inches(3.05), Inches(11.8), Inches(0.7), size=32, color=WHITE)
    add_text(
        slide,
        "A walkthrough of the ticketing app, the AWS Active Directory lab,\nand the habits hiring managers look for.",
        Inches(0.7),
        Inches(4.15),
        Inches(10),
        Inches(0.9),
        size=18,
        color=RGBColor(0xD5, 0xDE, 0xE3),
    )
    add_text(slide, "github.com/osambitayong11/Helpdesk_Lab", Inches(0.7), Inches(6.5), Inches(10), Inches(0.35), size=16, color=RGBColor(0xC9, 0xD6, 0xD4))

    # 2 agenda
    slide = content_slide(prs, "What this deck covers", 2, total)
    add_bullets(
        slide,
        [
            "The two portfolio pieces: a ticketing queue and an optional AWS domain lab",
            "How the ticketing app is organized, run, and changed",
            "How the lab is coded with Terraform and PowerShell",
            "How to practice a real help desk ticket from intake to close",
            "Tips for the work itself, applications, and interviews",
        ],
        Inches(0.7),
        Inches(1.45),
        Inches(11.5),
        Inches(5.2),
        size=22,
        spacing=16,
    )

    # 3 two projects
    slide = content_slide(prs, "Two projects, one story", 3, total)
    add_text(slide, "Ticketing app", Inches(0.7), Inches(1.45), Inches(5.6), Inches(0.4), size=22, color=TEAL, bold=True)
    add_bullets(
        slide,
        [
            "Northline Help Desk is a working queue.",
            "Create, assign, update, and note tickets.",
            "Sample tickets cover password, lockout, access, and network issues.",
            "Runs locally with npm install and npm run dev.",
        ],
        Inches(0.7),
        Inches(2.0),
        Inches(5.6),
        Inches(4.4),
        size=18,
        spacing=12,
    )
    add_text(slide, "AWS domain lab", Inches(7.0), Inches(1.45), Inches(5.6), Inches(0.4), size=22, color=TEAL, bold=True)
    add_bullets(
        slide,
        [
            "Optional Windows lab in your own AWS account.",
            "Terraform builds the network and servers.",
            "PowerShell promotes the domain and handles account tasks.",
            "Nothing launches until you run terraform apply.",
        ],
        Inches(7.0),
        Inches(2.0),
        Inches(5.6),
        Inches(4.4),
        size=18,
        spacing=12,
    )

    # 4 ticket flow
    slide = content_slide(prs, "How a ticket moves through the app", 4, total)
    steps = [
        ("1", "Intake", "Requester, symptom, category, and priority"),
        ("2", "Queue", "Search, filter, and pick the next ticket"),
        ("3", "Work", "Assign it, change status, add a note"),
        ("4", "Close", "Resolve only after the note says what you did"),
    ]
    for index, (num, title, body) in enumerate(steps):
        left = Inches(0.6 + index * 3.15)
        card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, Inches(1.7), Inches(2.95), Inches(3.6))
        card.fill.solid()
        card.fill.fore_color.rgb = WHITE
        card.line.color.rgb = RULE
        add_text(slide, num, left + Inches(0.2), Inches(1.9), Inches(2.5), Inches(0.5), size=28, color=TEAL, bold=True)
        add_text(slide, title, left + Inches(0.2), Inches(2.55), Inches(2.5), Inches(0.45), size=22, color=NAVY, bold=True)
        add_text(slide, body, left + Inches(0.2), Inches(3.15), Inches(2.5), Inches(1.6), size=16, color=INK)
    add_text(
        slide,
        "Statuses in the app: Open, In progress, Waiting, Resolved. Priority comes from impact, not from how loudly someone asks.",
        Inches(0.7),
        Inches(5.6),
        Inches(12),
        Inches(0.8),
        size=16,
        color=MUTED,
    )

    # 5 file map
    slide = content_slide(prs, "Where the ticketing code lives", 5, total)
    rows = [
        ("src/app/page.tsx", "Queue page: counts, search, and the ticket list"),
        ("src/app/tickets/new/page.tsx", "New ticket form"),
        ("src/app/tickets/[id]/page.tsx", "One ticket: update, notes, and activity"),
        ("src/app/actions.ts", "Server actions that create, update, and comment"),
        ("src/lib/tickets.ts", "Database reads and ticket helpers"),
        ("src/lib/db.ts", "Postgres when DATABASE_URL is set, otherwise local PGlite"),
        ("migrations/001_create_tickets.sql", "Tables and the sample tickets"),
    ]
    top = 1.4
    for path, meaning in rows:
        add_text(slide, path, Inches(0.7), Inches(top), Inches(5.3), Inches(0.38), size=16, color=NAVY, bold=True)
        add_text(slide, meaning, Inches(6.1), Inches(top), Inches(6.5), Inches(0.38), size=16, color=INK)
        top += 0.7

    # 6 run the app
    slide = content_slide(prs, "How to run the ticketing app", 6, total)
    add_bullets(
        slide,
        [
            "Open a terminal in the Helpdesk_Lab folder, not a parent folder.",
            "Install once: npm install",
            "Start the app: npm run dev",
            "Open the local URL Next.js prints.",
            "If install fails with a missing package.json, you are in the wrong folder.",
            "Local tickets are stored in .pglite/. That folder stays off GitHub.",
        ],
        Inches(0.7),
        Inches(1.45),
        Inches(12),
        Inches(5.2),
        size=22,
        spacing=14,
    )

    # 7 new ticket code
    slide = content_slide(prs, "How a new ticket is coded", 7, total)
    add_bullets(
        slide,
        [
            "The form on /tickets/new posts to the createTicket server action.",
            "The action reads title, description, requester, category, and priority.",
            "It rejects the write if required fields are missing or invalid.",
            "It assigns the next number, such as HD-1009, and saves status Open.",
            "It writes an activity event, then opens the new ticket page.",
            "Updates and notes follow the same pattern in updateTicket and addComment.",
        ],
        Inches(0.7),
        Inches(1.45),
        Inches(12),
        Inches(5.2),
        size=20,
        spacing=12,
    )

    # 8 database
    slide = content_slide(prs, "Database and sample data", 8, total)
    add_bullets(
        slide,
        [
            "tickets holds the queue: number, requester, category, priority, status, assignee.",
            "ticket_comments holds work notes. ticket_events holds the activity trail.",
            "Queries use parameters such as $1 and $2. Do not paste user text into SQL.",
            "The first migration creates the tables and inserts the sample tickets.",
            "On a published host, DATABASE_URL points at Postgres. Locally, PGlite is enough.",
            "Change the schema with a new migration file. Do not edit a migration already applied.",
        ],
        Inches(0.7),
        Inches(1.45),
        Inches(12),
        Inches(5.2),
        size=20,
        spacing=12,
    )

    # 9 change the app
    slide = content_slide(prs, "Safe ways to change the app", 9, total)
    add_bullets(
        slide,
        [
            "Start with one small change: a new category, a clearer empty state, or a required note before resolve.",
            "Keep ticket rules in src/lib/ticket-meta.ts so the queue and forms stay in sync.",
            "After a change, create a ticket, update it, and reload the page to confirm it saved.",
            "Run npm run lint and npm run build before you push.",
            "Commit, then git push. GitHub does not update until you push.",
            "Do not commit .pglite/, AWS keys, terraform.tfvars, or Windows passwords.",
        ],
        Inches(0.7),
        Inches(1.45),
        Inches(12),
        Inches(5.2),
        size=20,
        spacing=12,
    )

    # 10 lab overview
    slide = content_slide(prs, "What the AWS lab is for", 10, total)
    add_bullets(
        slide,
        [
            "Help desk jobs often touch Active Directory: unlocks, password resets, and group access.",
            "The lab gives you a domain controller and an optional Windows client to practice on.",
            "The domain is northline.lab. Sample users include maya.chen and jordan.hale.",
            "RDP is limited to your admin IP. Systems Manager is the safer way in.",
            "Windows instances cost money. Destroy the lab when you finish screenshots and practice.",
            "Call this a lab in interviews. Do not describe it as production administration.",
        ],
        Inches(0.7),
        Inches(1.45),
        Inches(12),
        Inches(5.2),
        size=20,
        spacing=12,
    )

    # 11 lab code
    slide = content_slide(prs, "How the lab is coded", 11, total)
    rows = [
        ("infra/*.tf", "VPC, subnet, security groups, Windows instances, and SSM role"),
        ("infra/terraform.tfvars.example", "Copy this, then set your IP and key pair"),
        ("scripts/Promote-DomainController.ps1", "Installs AD DS and creates the forest"),
        ("scripts/New-HelpDeskDirectory.ps1", "Creates OUs, groups, and sample users"),
        ("scripts/Reset-HelpDeskPassword.ps1", "Resets a password and forces a change at logon"),
        ("scripts/Unlock-HelpDeskAccount.ps1", "Unlocks an account after you verify identity"),
        ("docs/aws-lab.md", "Apply, promote, join the client, and destroy"),
    ]
    top = 1.4
    for path, meaning in rows:
        add_text(slide, path, Inches(0.7), Inches(top), Inches(5.6), Inches(0.38), size=16, color=NAVY, bold=True)
        add_text(slide, meaning, Inches(6.4), Inches(top), Inches(6.2), Inches(0.38), size=16, color=INK)
        top += 0.7

    # 12 practice path
    slide = content_slide(prs, "Practice one ticket end to end", 12, total)
    add_bullets(
        slide,
        [
            "Open HD-1002, the locked-account ticket for Jordan Hale.",
            "Write the first note: what you know, and what you still need to verify.",
            "If the lab is up, check lockout status in Active Directory Users and Computers.",
            "Verify identity before you unlock. Record the method in the ticket.",
            "Run Unlock-HelpDeskAccount.ps1 for jordan.hale, then ask for one sign-in.",
            "Resolve the ticket only after the note says what you checked and what happened.",
        ],
        Inches(0.7),
        Inches(1.45),
        Inches(12),
        Inches(5.2),
        size=20,
        spacing=12,
    )

    # 13 explain the code
    slide = content_slide(prs, "How to explain the code in an interview", 13, total)
    add_bullets(
        slide,
        [
            "Start with the user problem: a technician needs a queue, not a spreadsheet.",
            "Show the path: form, server action, database, ticket page.",
            "Name one safety choice: parameterized SQL, identity check before unlock, RDP limited to one IP.",
            "Name one limit: sample data is fictional, and the AWS lab is optional.",
            "If you changed something, say what you changed and how you tested it.",
            "If you did not launch AWS, say that clearly and walk through the Terraform and scripts.",
        ],
        Inches(0.7),
        Inches(1.45),
        Inches(12),
        Inches(5.2),
        size=20,
        spacing=12,
    )

    # 14 job tips work
    slide = content_slide(prs, "Help desk job tips: the work itself", 14, total)
    add_bullets(
        slide,
        [
            "Get the name, callback, and a one-sentence symptom before you start changing things.",
            "Set priority from business impact: a locked payroll user beats a cosmetic request.",
            "Write notes a second technician can follow tomorrow.",
            "Verify identity before password resets, unlocks, or access changes.",
            "Fix DNS first when a machine will not join the domain.",
            "Escalate repeated lockouts, suspected compromise, and outages that affect many users.",
        ],
        Inches(0.7),
        Inches(1.45),
        Inches(12),
        Inches(5.2),
        size=20,
        spacing=12,
    )

    # 15 applications
    slide = content_slide(prs, "Help desk job tips: applications", 15, total)
    add_bullets(
        slide,
        [
            "Search Help Desk Technician, IT Support Specialist, Service Desk Analyst, and Desktop Support.",
            "Put the GitHub link on the resume, with one sentence about the ticketing app and the AD lab.",
            "Use bullets you can defend: created tickets, wrote notes, documented unlock and reset steps.",
            "Add screenshots after you run the app: queue, one ticket, and later AD users if you launch the lab.",
            "Match the posting: ticketing, Active Directory, Windows, customer communication, escalation.",
            "Do not claim production domain admin work unless you actually did it.",
        ],
        Inches(0.7),
        Inches(1.45),
        Inches(12),
        Inches(5.2),
        size=20,
        spacing=12,
    )

    # 16 next steps
    slide = content_slide(prs, "Next steps", 16, total)
    add_bullets(
        slide,
        [
            "Run the ticketing app and close HD-1002 with a real note.",
            "Read docs/aws-lab.md before you spend money on Windows instances.",
            "Make one small code change, test it, commit it, and push it.",
            "Practice saying the project out loud in under two minutes.",
            "Apply with the GitHub link and a resume bullet tied to work you actually did.",
        ],
        Inches(0.7),
        Inches(1.45),
        Inches(12),
        Inches(5.2),
        size=22,
        spacing=14,
    )

    out = "/agent/repos/helpdesk-lab/docs/Northline-Help-Desk-Guide.pptx"
    prs.save(out)
    print(out)


if __name__ == "__main__":
    build()
