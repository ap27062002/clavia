---
id: dec.2026-11-17.outlook-not-connected-snackbar
kind: decision
title: Without an Outlook connection of the person's own, Email with Outlook stays on and a click offers Connect in a snackbar
status: agreed
---

# Without an Outlook connection of the person's own, Email with Outlook stays on and a click offers Connect in a snackbar

## 1. Question
What does Email with Outlook do for a person with no active Outlook connection of their own? On
2026-11-16 the answer was "Disable + tooltip" (q.legal-email-no-own-outlook-connection, carried by
dec.2026-11-16.connector-levels): the button was greyed and did nothing, with the tooltip Connect
Outlook in Settings first. On 2026-11-17 the same person asked for the button to stay clickable
instead (q.legal-email-not-connected-offers-connect).

## 2. Choice

```decision
id: dec.2026-11-17.outlook-not-connected-snackbar
question: What does Email with Outlook do for a person with no active Outlook connection of their own?
options: [greyed and doing nothing, with the tooltip Connect Outlook in Settings first. (the 2026-11-16 answer); on and looking normal, and a click opens no modal and shows a snackbar at the bottom right, Outlook isn't connected., with a Connect button that opens Settings on the Connectors tab with the Outlook row pointed at]
chosen: on and looking normal, and a click opens no modal and shows a snackbar at the bottom right, Outlook isn't connected., with a Connect button that opens Settings on the Connectors tab with the Outlook row pointed at
reason: the person's answer, pm:answers.md "Clickable, with a snackbar: with no active Outlook connection of the person's own, Email with Outlook is on and looks normal"
door: two-way
decided_by: person: Harshal Kotti, 2026-11-17
date: 2026-11-17
answers: [q.legal-email-not-connected-offers-connect]
cases: []
row_answer: n/a: no ripple row is answered; the rows are a rule and screen rows
reference: pm:request-2026-11-17-outlook-not-connected-snackbar.md "I want it to be clickable. But on click, a snack bar should come at the bottom right."
reference_option: on and looking normal, and a click opens no modal and shows a snackbar at the bottom right, Outlook isn't connected., with a Connect button that opens Settings on the Connectors tab with the Outlook row pointed at
changes: [legal-email.create.r.off-without-an-own-outlook-connection, legal-email.create.t.connect-outlook-first, screen.request-page.email-outlook, screen.request-document-artifact.email-outlook]
rule_text:
- legal-email.create.r.off-without-an-own-outlook-connection: **While** the signed-in person has no active Outlook connection of their own, **the system shall** show the Email with Outlook button on and looking like every other toolbar button, and **when** they click it, **the system shall** open no modal and show a snackbar at the bottom right reading Outlook isn't connected. with a Connect button, whose press opens Settings on the Connectors tab with the Outlook row pointed at; **while** that connection is being read, or could not be read, it **shall** keep the button off with a tooltip saying so, and **shall** open the Email with Outlook modal on a click once the person's own active connection is found.
may_change_if: the PM wants the modal to open by itself once the person connects, or the snackbar to connect without opening Settings
```

## 3. Why
Harshal Kotti said on 2026-11-17, for Atlas LB-902, that he does not want Email with Outlook disabled
when Outlook is not connected (prd-work/pm/request-2026-11-17-outlook-not-connected-snackbar.md). The
snackbar is the app's toast, which already shows at the bottom right. Its Connect reuses the way
every Connect SharePoint opens Settings on a pointed row (dec.2026-11-16.connector-levels). He
asked for no automatic step after connecting: in his words, the user "will himself close the
settings modal". **This replaces the Email with Outlook half of
dec.2026-11-16.connector-levels; the rest of that decision stands.**

Not said by the person, and kept as a recommended default for the PM to confirm: while the
connection is being read, and when it could not be read, the button stays greyed with its tooltip,
as before. The modal's refusal for `outlook-not-connected` (Connect Outlook in Settings first.
Nothing was sent.) is unchanged.
