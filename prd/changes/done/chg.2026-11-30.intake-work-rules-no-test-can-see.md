---
id: chg.2026-11-30.intake-work-rules-no-test-can-see
kind: change
title: Ten feat.intake-work rules no test can see go back as questions, and one stale rule is narrowed
status: done
---

# Ten feat.intake-work rules no test can see go back as questions, and one stale rule is narrowed

## 1. Why
The write-proofs step for feat.intake-work wrote no row for ten rules, because the book gives no result a test
can see for them (prd-work/proofs/drafts/feat.intake-work.chunk1.findings.md and chunk2.findings.md). A rule
the writer cannot turn into a seen result goes back to the book as `unknown` with a question. One of the ten,
legal-activity.legal-intake-add-note.r.nothing-leaves-the-app, was stale `today` text: the saved Add Note
(version 49) now hands legal's line to the person who asked to the send on a request joined to a channel
thread. It is narrowed to what Add Note does itself, from the code, which changes no decided rule. The other
nine are set to `unknown`, each with one open question naming what the book must say for a test to see it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.legal-intake-add-note.r.nothing-leaves-the-app | changed | part-4-requests/legal-activity/legal-intake-add-note.md | narrowed: Add Note itself sends nothing; it hands legal's line to the asker to the send only on a request joined to a channel thread, so nothing leaves the app on a request with no channel thread, for a note that tags nobody who asked, or for a line from outside legal; still `today`, quoting the saved run's goesOut and its call to the send |
| legal-activity.legal-intake-add-note.x.nothing-leaves-the-app | changed | part-4-requests/legal-activity/legal-intake-add-note.md | the example is a request raised in the app, with no channel thread |
| legal-activity.legal-intake-add-note.r.a-failed-stamp-never-takes-the-line-back | changed | part-4-requests/legal-activity/legal-intake-add-note.md | `unknown`, q.legal-activity-add-note-how-a-test-sees-a-failed-stamp |
| q.legal-activity-add-note-how-a-test-sees-a-failed-stamp | added | part-4-requests/legal-activity/legal-intake-add-note.md | how a test can see the retry of a failed stamp |
| legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps | changed | part-4-requests/legal-activity/legal-intake-update-field.md | `unknown`, q.legal-activity-update-field-how-a-test-sees-the-two-writes |
| q.legal-activity-update-field-how-a-test-sees-the-two-writes | added | part-4-requests/legal-activity/legal-intake-update-field.md | how a test can see the two writes and their order |
| legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work | changed | part-4-requests/legal-activity/legal-intake-update-field.md | `unknown`, q.legal-activity-update-field-how-a-request-reaches-clavia |
| q.legal-activity-update-field-how-a-request-reaches-clavia | added | part-4-requests/legal-activity/legal-intake-update-field.md | how a request reaches Clavia while the routing rules are off |
| legal-request.r.a-send-shows-the-working-card | changed | part-4-requests/legal-request/00-about.md | `unknown`, q.legal-request-the-working-card-for-a-docusign-handoff |
| q.legal-request-the-working-card-for-a-docusign-handoff | added | part-4-requests/legal-request/00-about.md | what the working card shows for a DocuSign handoff |
| legal-request.r.the-app-carries-the-prototypes-signing-surface | changed | part-4-requests/legal-request/00-about.md | `unknown`, q.legal-request-what-is-left-of-the-prototypes-signing-surface |
| q.legal-request-what-is-left-of-the-prototypes-signing-surface | added | part-4-requests/legal-request/00-about.md | is the rule removed, or which parts stand |
| legal-request.r.a-junior-reports-to-one-named-senior | changed | part-4-requests/legal-request/00-about.md | `unknown`, q.legal-request-where-a-juniors-senior-is-set |
| q.legal-request-where-a-juniors-senior-is-set | added | part-4-requests/legal-request/00-about.md | where the reporting line is set, or which feature holds the rule |
| legal-request.r.settings-signing-is-admin-only-in-part-1 | changed | part-4-requests/legal-request/00-about.md | `unknown`, q.legal-request-where-signing-settings-live |
| q.legal-request-where-signing-settings-live | added | part-4-requests/legal-request/00-about.md | which screen holds the signing settings, and who sees it |
| legal-request.r.reminders-are-off-by-default-and-links-follow-the-account | changed | part-4-requests/legal-request/00-about.md | `unknown`, q.legal-request-where-reminders-and-link-validity-are-set |
| q.legal-request-where-reminders-and-link-validity-are-set | added | part-4-requests/legal-request/00-about.md | where reminders are set and the link validity shown |
| legal-request.r.disconnecting-docusign-asks-first | changed | part-4-requests/legal-request/00-about.md | `unknown`, q.legal-request-where-docusign-is-disconnected |
| q.legal-request-where-docusign-is-disconnected | added | part-4-requests/legal-request/00-about.md | where Disconnect is, and whose confirm it is |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.intake-work-rules-no-test-can-see
why: the write-proofs step for feat.intake-work could not turn ten rules into a result a test sees; one was stale code text and is narrowed, nine go back as questions
decisions: []
added: [q.legal-activity-add-note-how-a-test-sees-a-failed-stamp, q.legal-activity-update-field-how-a-test-sees-the-two-writes, q.legal-activity-update-field-how-a-request-reaches-clavia, q.legal-request-the-working-card-for-a-docusign-handoff, q.legal-request-what-is-left-of-the-prototypes-signing-surface, q.legal-request-where-a-juniors-senior-is-set, q.legal-request-where-signing-settings-live, q.legal-request-where-reminders-and-link-validity-are-set, q.legal-request-where-docusign-is-disconnected]
changed: [legal-activity.legal-intake-add-note.r.nothing-leaves-the-app, legal-activity.legal-intake-add-note.x.nothing-leaves-the-app, legal-activity.legal-intake-add-note.r.a-failed-stamp-never-takes-the-line-back, legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps, legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work, legal-request.r.a-send-shows-the-working-card, legal-request.r.the-app-carries-the-prototypes-signing-surface, legal-request.r.a-junior-reports-to-one-named-senior, legal-request.r.settings-signing-is-admin-only-in-part-1, legal-request.r.reminders-are-off-by-default-and-links-follow-the-account, legal-request.r.disconnecting-docusign-asks-first]
removed: []
```

The rows in full are on their pages: each rule block now says `status: unknown`, `decision: none` and names its
new question, and each question sits in its page's open questions.
