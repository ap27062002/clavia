---
id: dec.2026-11-02.playbook-comments-are-legal-comments
kind: decision
title: A playbook comment is a legal_comment row with a playbook and a clause, read and written through one gated automation
status: agreed
---

# A playbook comment is a legal_comment row with a playbook and a clause, read and written through one gated automation

## 1. Question
Where is a playbook comment stored: on `legal_comment`, which already holds a request document's threads, or in the platform's comments service, which ChargePoint's artifacts use?

## 2. Choice

```decision
id: dec.2026-11-02.playbook-comments-are-legal-comments
question: Where is a playbook comment stored?
options: [on legal_comment, with two new fields, playbookId and playbookClauseId, read and written only through one gated automation that checks the signed-in person against the playbook; in the platform's comments service, keyed by the playbook record]
chosen: on legal_comment, with two new fields, playbookId and playbookClauseId, read and written only through one gated automation that checks the signed-in person against the playbook
reason: decided in chat on 2026-11-02 ("yes go ahead with legal_comment"). One thread model for request documents and playbooks: author, text, replies, status, edited and removed already exist; the automation can check the playbook's owner and audience, which the platform's comments service does not know.
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-02
answers: []
changes: []
may_change_if: playbook comments need something the platform's comments service gives for free, such as its notifications
```

## 3. Why
**What is stored.** A playbook thread sets `playbookId` (the playbook's record id) and, when it is on a clause, `playbookClauseId`; `requestId` and `documentId` stay empty, so no request read ever lists it. It reuses `version` (the playbook version it was left on), `clause` (the clause title then), `quote` (the words it was left on), `author`, `text`, `replies`, `status` (open or resolved), `at`, `editedAt` and `removed`.

**Who may do what, on the server.** One callable automation, Legal Playbook | Comments, takes an `op` and the playbook. It reads the playbook and refuses, as "not found", anyone who is not its owner and not in its live audience. A new thread or reply is refused on any version but the current one. Edit and delete are refused to anyone but the author; resolve is open to anyone who may comment.
