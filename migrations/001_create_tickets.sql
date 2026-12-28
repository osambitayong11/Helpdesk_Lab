create table if not exists tickets (
  id serial primary key,
  number text not null unique,
  title text not null,
  description text not null,
  requester_name text not null,
  requester_email text not null,
  category text not null,
  priority text not null,
  status text not null,
  assignee text not null default 'Unassigned',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists ticket_comments (
  id serial primary key,
  ticket_id integer not null references tickets(id),
  author text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists ticket_events (
  id serial primary key,
  ticket_id integer not null references tickets(id),
  actor text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists tickets_status_idx on tickets (status);
create index if not exists tickets_priority_idx on tickets (priority);
create index if not exists ticket_comments_ticket_id_idx on ticket_comments (ticket_id);
create index if not exists ticket_events_ticket_id_idx on ticket_events (ticket_id);

insert into tickets (
  number, title, description, requester_name, requester_email, category, priority, status, assignee
) values
  (
    'HD-1001',
    'Cannot sign in after password expiry',
    'Maya Chen cannot sign in to the finance workstation. Windows says the password has expired. She is on the VPN from home.',
    'Maya Chen',
    'maya.chen@northline.example',
    'Password reset',
    'high',
    'open',
    'Unassigned'
  ),
  (
    'HD-1002',
    'Account locked after failed logons',
    'Jordan Hale locked the CONTOSO account after several bad password attempts. Needs unlock before the 10:00 standup.',
    'Jordan Hale',
    'jordan.hale@northline.example',
    'Account unlock',
    'urgent',
    'in_progress',
    'Alex Rivera'
  ),
  (
    'HD-1003',
    'Need access to the payroll share',
    'New payroll analyst needs read access to \\dc01\payroll. Manager approval is attached in the original email.',
    'Priya Shah',
    'priya.shah@northline.example',
    'Access request',
    'medium',
    'waiting',
    'Sam Okonkwo'
  ),
  (
    'HD-1004',
    'Laptop will not join the domain',
    'Replacement laptop NL-LT-204 fails domain join with a DNS error. The user is on the office Wi-Fi.',
    'Chris Nguyen',
    'chris.nguyen@northline.example',
    'Network',
    'high',
    'open',
    'Unassigned'
  ),
  (
    'HD-1005',
    'Outlook keeps prompting for credentials',
    'Shared mailbox prompts every few minutes. Webmail works. Started after the weekend patch window.',
    'Elena Rossi',
    'elena.rossi@northline.example',
    'Software',
    'medium',
    'in_progress',
    'Alex Rivera'
  ),
  (
    'HD-1006',
    'Docking station has no display output',
    'Dual monitors stay black on the USB-C dock. Laptop screen works. Tried a second cable.',
    'Owen Brooks',
    'owen.brooks@northline.example',
    'Hardware',
    'low',
    'resolved',
    'Sam Okonkwo'
  ),
  (
    'HD-1007',
    'VPN disconnects every few minutes',
    'Remote user drops from VPN during calls. Home internet is otherwise stable.',
    'Hannah Cole',
    'hannah.cole@northline.example',
    'Network',
    'high',
    'waiting',
    'Alex Rivera'
  ),
  (
    'HD-1008',
    'New starter laptop setup',
    'Prepare a domain-joined laptop for Monday start: standard apps, mailbox, and Help Desk Users group.',
    'IT Onboarding',
    'onboarding@northline.example',
    'Access request',
    'medium',
    'open',
    'Sam Okonkwo'
  )
on conflict (number) do nothing;

insert into ticket_comments (ticket_id, author, body)
select t.id, c.author, c.body
from tickets t
join (
  values
    ('HD-1002', 'Alex Rivera', 'Verified the lockout in Active Directory Users and Computers. Waiting on identity check before unlock.'),
    ('HD-1003', 'Sam Okonkwo', 'Asked the payroll manager to confirm the access request in writing.'),
    ('HD-1006', 'Sam Okonkwo', 'Replaced the dock firmware and confirmed both displays. Closing the ticket.')
) as c(number, author, body) on c.number = t.number
where not exists (
  select 1 from ticket_comments existing
  where existing.ticket_id = t.id and existing.body = c.body
);

insert into ticket_events (ticket_id, actor, message)
select t.id, e.actor, e.message
from tickets t
join (
  values
    ('HD-1001', 'Queue', 'Ticket opened from the employee portal.'),
    ('HD-1002', 'Alex Rivera', 'Assigned to Alex Rivera and moved to In progress.'),
    ('HD-1003', 'Sam Okonkwo', 'Moved to Waiting on manager approval.'),
    ('HD-1006', 'Sam Okonkwo', 'Marked resolved after dock replacement.')
) as e(number, actor, message) on e.number = t.number
where not exists (
  select 1 from ticket_events existing
  where existing.ticket_id = t.id and existing.message = e.message
);
