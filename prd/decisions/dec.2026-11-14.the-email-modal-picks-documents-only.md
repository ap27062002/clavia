---
id: dec.2026-11-14.the-email-modal-picks-documents-only
kind: decision
title: Email with Outlook picks documents only, and the draft opens with nothing else
status: agreed
---

# Email with Outlook picks documents only, and the draft opens with nothing else

## 1. Question
The modal let the person choose an AI summary for the body (q.legal-email-the-modal-offers-a-summary),
and what else the body carries was open (q.legal-email-what-the-handed-off-body-carries). Keep the
summary, or offer only the documents, and what does the Outlook draft open with?

## 2. Choice

```decision
id: dec.2026-11-14.the-email-modal-picks-documents-only
question: Does the Email with Outlook modal keep the AI summary, and what does the Outlook draft open with?
options: [the documents and their versions only, and a draft with only the attachments | the documents and an AI summary carried in the body]
chosen: the documents and their versions only, and a draft with only the attachments
reason: pm:answers.md "the documents and their versions only, with Cancel and Open in Outlook on the one page and no next step" and pm:answers.md "the draft opens with only the attachments: no summary, no message and no subject"
door: one-way
decided_by: Harshal Kotti (in chat, 2026-11-14)
date: 2026-11-14
answers: [q.legal-email-the-modal-offers-a-summary, q.legal-email-what-the-handed-off-body-carries]
changes: [legal-email.create.r.the-modal-picks-documents, legal-email.create.r.the-modal-picks-documents-and-a-summary, legal-email.create.r.the-handoff-opens-a-draft-in-outlook, legal-email.create.r.what-the-body-carries, legal-email.create.k.empty, legal-email.create.k.bad-input]
may_change_if: people ask for the summary or a drafted message back in the body
```

## 3. Why
Harshal Kotti answered in chat on 2026-11-14, looking at the modal on a local build. It replaces
the AI summary in Apoorva Ankit's handoff of 2026-11-11; the rest of that handoff stands: the
person addresses, titles, writes and sends the mail in Outlook, and Clavia never sends. It is a
one-way door because it changes what goes out to people outside the app. The standing authority for
answers of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
