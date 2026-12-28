# Help desk runbook

Use this with the ticketing app and, after you launch it, the Active Directory lab.

## Intake

1. Get the requester name, callback, and a one-sentence symptom.
2. Set category and priority from impact, not from how loudly the caller asks.
3. Write the first note with what you already know. Do not leave the ticket blank.

## Identity check before account work

Before a password reset or unlock:

1. Confirm the caller matches the directory record.
2. Use a second factor your lab policy defines, such as employee ID plus manager name.
3. Record the verification method in the ticket.

## Password reset

1. Open ticket HD-1001 or create a new Password reset ticket.
2. Verify identity.
3. Run `scripts/Reset-HelpDeskPassword.ps1 -SamAccountName maya.chen -NewPassword (Read-Host -AsSecureString)`.
4. Tell the user to change the password at next logon.
5. Resolve the ticket with the note.

## Account unlock

1. Open HD-1002.
2. Check lockout status in Active Directory Users and Computers.
3. Verify identity.
4. Run `scripts/Unlock-HelpDeskAccount.ps1 -SamAccountName jordan.hale`.
5. Ask the user to try one sign-in. If it locks again, escalate.

## Access request

1. Confirm manager approval.
2. Add the user to the requested group only.
3. Move the ticket to Waiting if approval is missing.

## Escalate

Escalate repeated lockouts, suspected compromise, domain-wide outages, and domain join failures that remain after DNS is pointed at the domain controller.
