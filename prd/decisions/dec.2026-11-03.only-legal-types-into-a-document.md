---
id: dec.2026-11-03.only-legal-types-into-a-document
kind: decision
title: Only the legal side types into a request's document; everyone else reads it with a line that says why
status: agreed
---

# Only the legal side types into a request's document; everyone else reads it with a line that says why

## 1. Question
Typing into a document in place (dec.2026-11-03.a-document-is-typed-into-in-place) changes the words
the counterparty will be sent. Who on a request may do it?

## 2. Choice

```decision
id: dec.2026-11-03.only-legal-types-into-a-document
question: Who may type into a request's document in place, and Save it as a version?
options: [legal side only: the assignee, the request owner and the legal deal team; requesters and the business side read it, with a line that says why (recommended) | anyone who can open the request page | the assignee only]
chosen: legal side only: the assignee, the request owner and the legal deal team; requesters and the business side read it, with a line that says why (recommended)
reason: decided in chat by Vinay Khatri, who owns Intake, on 2026-11-03, pm:answers.md "legal side only: the assignee, the request owner and the legal deal team edit; requesters and the business side see it read only, with a line that says why"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-03
answers: [q.legal-document-edit-who-may, q.legal-document-edit-who-may-team]
changes: [legal-document.edit-in-place.r.who-may, legal-document.edit-in-place.r.a-read-only-document-says-why, legal-document.save-version.r.who-may, legal-document.edit-in-place.t.read-only]
may_change_if: the PM team widens document controls to the deal team's business side, or narrows them to the assignee
```

## 3. Why
**One-way door.** A permission.

**How the legal side is known.** The screen reads it off the Legal or Admin app role, as Open in Word
does (legal-document.open-in-editor.r.who-may). That role
covers every lawyer, not only the request's assignee and legal deal team, so it is slightly wider than
the words of the answer; it is the one test of "legal" the app can read today. Narrowing it to the
people on this request is a later change.

**The screen gates it; the server does not yet.** `Legal Document | Save Version` and
`Legal Document | Doc API` do not read the caller's role. They run as the caller, so the platform's
own document permissions still apply, but a non-legal caller who reaches them directly is not refused
by this app. Recorded in `prd-work/findings.md`.
