---
id: dec.2026-11-01.email-with-outlook-is-the-spec
kind: decision
title: Email with Outlook is built to the PM's own spec — a drafted, reviewed handoff to Outlook, never a direct send
status: agreed
---

# Email with Outlook is built to the PM's own spec — a drafted, reviewed handoff to Outlook, never a direct send

## 1. Question
The prototype's Outlook icon in the document viewer toolbar is a stub that toasts "Sending from Outlook comes with the connector, in a later phase" and sends nothing (`fe:clavia/intake/RequestPage.tsx:2143`, `feat.intake-documents.scope.send-by-outlook` on [feature-intake-documents.md](../part-4-requests/feature-intake-documents.md), `out` until now). The PM gave a full feature spec and runtime connection guide, by name and with acceptance criteria, rather than a short answer: a Compose-then-Review modal that drafts the current document version(s) to the counterparty, with Clavia writing the subject, summary and message, ending by handing a ready draft to Outlook — never sending it itself — and logging what was actually sent and replied to.

## 2. Choice

```decision
id: dec.2026-11-01.email-with-outlook-is-the-spec
question: What does Email with Outlook do, and how is it built?
options: [build exactly what the PM's spec describes — Compose, Review, a drafted-not-sent handoff to Microsoft Graph, Sent Items and Inbox sync — and treat its own listed gap fixes (G1-G11) as decided build items rather than open questions (recommended); treat the spec as a starting proposal and open a question for each of its choices; keep the stub and revisit later]
chosen: build exactly what the PM's spec describes — Compose, Review, a drafted-not-sent handoff to Microsoft Graph, Sent Items and Inbox sync — and treat its own listed gap fixes (G1-G11) as decided build items rather than open questions
reason: pm:request-2026-11-01-email-with-outlook.md:15 "Clavia writing the subject, a plain-English" and pm:request-2026-11-01-email-with-outlook.md:149 "Nothing is sent by Clavia itself unless we later add a Send button" settle the shape and the one-way door (draft-only, never a direct send) in the PM's own words, not as options still open. The gap rows (G1-G11) each carry their own "Fix:", which is a decision already made in the text, not a question put to a reader
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-01
answers: []
changes: [legal-email.r.never-sends-only-drafts, feat.intake-documents.scope.send-by-outlook, legal-email.history.activity-line]
may_change_if: a Send button is added later under Mail.Send, which the spec itself marks "No" for v1 and leaves for a future decision
```

## 3. Why

**Draft-only is a one-way door, closed in the PM's own words.** `Mail.Send` is listed in the spec's
own scopes table as "Only if Clavia sends directly (no Outlook handoff)" and marked "No" for v1
(`pm:request-2026-11-01-email-with-outlook.md:162`). That is not silence to be read into a question;
it is the PM naming the door and closing it. `legal-email.r.never-sends-only-drafts` carries it.

**The gap rows are fixes, not proposals.** Each of G1 through G11 names a severity, an issue found
in the prototype, and a "Fix:" — language a product spec uses for "build this", not "pick one of
these". They become decided rules on [legal-email.create](../part-4-requests/legal-email/create.md),
quoting the gap row directly, rather than open questions asking whether to adopt them.

**What this does not settle.** Where the Outlook connection record itself is stored — as a page of
this book or as Settings' own connector infrastructure, the way the SharePoint/Google editor
connection was deferred under
[dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder](dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder.md) —
is a stored-data-shape choice the spec's dev guide describes concretely but does not itself frame as
a product decision between options, so it is its own question
(`q.legal-email-connection-object-lives-where`). Whether G11's extra entry points (the Documents row
menu, the request's own ⋯ menu) ship now or later is also still open, because the spec's own
micro-interaction table records the prototype's narrower entry point as the "Observed" column and
G11 as a low-severity gap, not a decided scope line either way.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
