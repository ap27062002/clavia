---
id: nebula-brief.invoice-void
kind: nebula-brief
slice: slice.invoice-void
book: book
status: draft
---

# UnifyApps Headless briefs: slice.invoice-void

One ## heading per UnifyApps Headless agent call. Send them wave by wave. A brief waits for every brief it names.

**Build order**

| wave | brief | agent | side | tasks | waits on |
|---|---|---|---|---|---|
| 1 | brief.1 | ua:automation-agent | backend | task.1 | nothing |
| 2 | brief.2 | ua:code-app-agent | frontend | task.2 | brief.1 |
| 3 | brief.3 | ua:test-author-agent | test | task.3 | brief.2 |

**Every task and its brief**

| task | side | brief |
|---|---|---|
| task.1 | backend | brief.1 |
| task.2 | frontend | brief.2 |
| task.3 | test | brief.3 |

## brief.1 · Invoice void refuses paid invoices, stops reminders and keeps the number

```brief
id: brief.1
agent: ua:automation-agent
side: backend
wave: 1
tasks: [task.1]
proofs: [proof.invoice-void-paid-refused, proof.invoice-void-reminder-stops, proof.invoice-void-history-keeps-number]
waits_on: []
```

### What to build

| task | nebula kind | entity | done when |
|---|---|---|---|
| task.1 | automation | automation: Invoice void | a paid invoice answers already_paid; an open one is void, its waiting reminders are cancelled, and its voided event holds the id and the number |

### How to think about it

| id | role | text in the book | what it means for this build |
|---|---|---|---|
| invoice.void.r.paid-refused | build | **If** the invoice is paid, **then the system shall** refuse with `already_paid` and change nothing. | check the status before any write; refuse before the reminders are touched |
| invoice.void~reminder.s.waiting | build | clear: the waiting reminder is cancelled; the customer gets no reminder for a void invoice | cancel every waiting reminder of this invoice, not only the next one |
| invoice.void.r.history-keeps-number | build | **When** a clerk voids an invoice, **the system shall** write the voided event with the invoice id and the invoice number. | the event row gets the invoice number as well as the id |
| invoice.void.k.void-twice | build | block: a second void of the same invoice changes nothing | a void of a void invoice writes no second event and cancels nothing |
| invoice.void~invoice.history.voided | build | keep-name: the voided event copies the invoice number, so it reads after the invoice is erased | the event row holds the number, read from the invoice before the write |
| invoice.void~payment.l.invoice | keep | block: a paid invoice is refused, so no payment points at a void invoice | keep as is |

A customer can have three reminders waiting for one invoice. Cancelling only the next one leaves two that still go out. The refusal must come first, or a paid invoice loses its reminders and then is refused.

### What to take care of

| care | for this build | source |
|---|---|---|
| read-limit | the reminder read stops at 100 rows; page through all of them | app:server/billing.py "reminders.list(inv.id, limit=100)" |
| paging | n/a: no list is shown | n/a |
| tree-read | n/a: invoices are not a tree | n/a |
| lock | a payment can land while the void runs; refuse if the status changed since the read | see invoice.void.k.same-time |
| history-name | the voided event keeps the invoice number | see invoice.void.r.history-keeps-number |
| hidden-json-link | n/a: no id inside JSON | n/a |

### What not to touch

- Releases: no deploy and no publish. release-to-test (S7) does them with the person's yes.
- Old rows: no backfill and no data fix. release-to-test (S7) moves old data.
- Payment automations: leave Payment record as it is.

### Proofs it must pass

| proof | expected |
|---|---|
| proof.invoice-void-paid-refused | screen: voiding paid invoice I1 answers already_paid and I1 stays paid; fail if: I1 is no longer paid |
| proof.invoice-void-reminder-stops | stored: after voiding I2, Ana's waiting reminder is cancelled and no reminder is sent on Friday; fail if: a reminder for I2 is sent |
| proof.invoice-void-history-keeps-number | stored: the voided event of I4 holds the invoice id and the invoice number; fail if: the voided event holds the id alone |

### Read-back evidence to return

| task | read with | the read-back must show |
|---|---|---|
| task.1 | inspect_workflow_run | the test run of I2 shows status void and 3 reminders cancelled |

## brief.2 · The void dialog says the reminders stop

```brief
id: brief.2
agent: ua:code-app-agent
side: frontend
wave: 2
tasks: [task.2]
proofs: [proof.invoice-void-confirm-text]
waits_on: [brief.1]
```

### What to build

| task | nebula kind | entity | done when |
|---|---|---|---|
| task.2 | code-app | code-app: Billing | the dialog reads "Void this invoice? Its payment reminders stop." |

### How to think about it

| id | role | text in the book | what it means for this build |
|---|---|---|---|
| invoice.void.t.confirm | build | screen.invoice-list.void · Void this invoice? · the invoice is void and its reminders stop · invoice.void.r.reminders-stop · no | the dialog must say the reminders stop, so the text matches what the backend does |
| invoice.void~payment.l.invoice | keep | block: a paid invoice is refused, so no payment points at a void invoice | keep as is |
| invoice.void~reminder.s.waiting | keep | clear: the waiting reminder is cancelled; the customer gets no reminder for a void invoice | keep as is |

The dialog text is the only change. The backend already does what the new words say once brief.1 is built.

### What to take care of

| care | for this build | source |
|---|---|---|
| read-limit | n/a: the dialog reads one invoice | n/a |
| paging | n/a: no list changes | n/a |
| tree-read | n/a: no tree | n/a |
| lock | n/a: the button is disabled while the call runs | n/a |
| history-name | n/a: the screen shows no history | n/a |
| hidden-json-link | n/a: no JSON | n/a |

### What not to touch

- Releases: no deploy and no publish. release-to-test (S7) does them with the person's yes.
- Old rows: no backfill and no data fix. release-to-test (S7) moves old data.
- The landing pages: no change.

### Proofs it must pass

| proof | expected |
|---|---|
| proof.invoice-void-confirm-text | screen: the void dialog says the reminders stop; fail if: the dialog does not mention the reminders |

### Read-back evidence to return

| task | read with | the read-back must show |
|---|---|---|
| task.2 | get_code_app | head.sha is the pushed commit that changes the dialog text |

## brief.3 · A UI test for voiding an invoice

```brief
id: brief.3
agent: ua:test-author-agent
side: test
wave: 3
tasks: [task.3]
proofs: [proof.invoice-void-paid-refused]
waits_on: [brief.2]
```

### What to build

| task | nebula kind | entity | done when |
|---|---|---|---|
| task.3 | test-scenario | test: void an invoice | one scenario in Test Studio voids open invoice I2 and sees paid invoice I1 refused |

### How to think about it

| id | role | text in the book | what it means for this build |
|---|---|---|---|
| invoice.void.r.paid-refused | build | **If** the invoice is paid, **then the system shall** refuse with `already_paid` and change nothing. | the test tries a paid invoice and expects the refusal toast |
| invoice.void~payment.l.invoice | keep | block: a paid invoice is refused, so no payment points at a void invoice | keep as is |
| invoice.void~reminder.s.waiting | keep | clear: the waiting reminder is cancelled; the customer gets no reminder for a void invoice | keep as is |

The test makes its own invoices I1 and I2 and removes them by the ids it made.

### What to take care of

| care | for this build | source |
|---|---|---|
| read-limit | n/a: the test reads one invoice | n/a |
| paging | n/a: no list | n/a |
| tree-read | n/a: no tree | n/a |
| lock | n/a: one user | n/a |
| history-name | n/a: no history checked | n/a |
| hidden-json-link | n/a: no JSON | n/a |

### What not to touch

- Releases: no deploy and no publish. release-to-test (S7) does them with the person's yes.
- Old rows: no backfill and no data fix. release-to-test (S7) moves old data.
- Invoice void: the test does not change it.

### Proofs it must pass

| proof | expected |
|---|---|
| proof.invoice-void-paid-refused | screen: voiding paid invoice I1 answers already_paid and I1 stays paid; fail if: I1 is no longer paid |

### Read-back evidence to return

| task | read with | the read-back must show |
|---|---|---|
| task.3 | deliver_steps | the reply names the new test case id |
