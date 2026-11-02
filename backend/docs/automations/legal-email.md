---
nebula: 3
slug: "legal-email"
name: "Legal Email (Email with Outlook)"
summary: "Seven automations behind Email with Outlook: What Changed for the dialog's panel, Create on Open in Outlook (a draft with clean copies of approved versions, never sent), Reply To Version on a reply's Add as new version, and Clean Copy, Outlook, Check and Sync on the server's side."
entities: [{"kind":"automation","name":"Legal Email | What Changed"},{"kind":"automation","name":"Legal Email | Create"},{"kind":"automation","name":"Legal Email | Reply To Version"},{"kind":"automation","name":"Legal Email | Clean Copy"},{"kind":"automation","name":"Legal Email | Outlook"},{"kind":"automation","name":"Legal Email | Check"},{"kind":"automation","name":"Legal Email | Sync"}]
planIds: []
updatedAt: "2026-11-01T14:30:00.000Z"
---
Book: `prd/part-4-requests/legal-email/` (legal-email.create, legal-email.mark-sent, legal-email.log-reply). Every automation is linked to the Legal Brain solution (`e_6ad809ea14919005cd488483`) by `entity read` on 2026-11-01. Exports are in `backend/entities/WORKFLOW_DEFINITION/`.

| Automation | Id | Export | Who calls it |
|---|---|---|---|
| Legal Email \| What Changed | `6ae729e1659a54485df3983a` | `_1.json` | the app, when the dialog opens and on every tick or version change |
| Legal Email \| Create | `6ae729e16db84f2d754854ee` | `_1.json` | the app, on Open in Outlook |
| Legal Email \| Reply To Version | `6ae729e36db84f2d754854f6` | `_1.json` | the app, on "Add as new version" under a reply |
| Legal Email \| Clean Copy | `6ae729e13687116aed75546c` | `_1.json` | Create: a Word file of the version with no comments (also a .docx with no `word/_rels/document.xml.rels`) |
| Legal Email \| Outlook | `6ae729e0bd879d1920d2a88d` | `_0.json` | Create, Check, Reply To Version: the Microsoft Graph calls |
| Legal Email \| Check | `6ae729e2bd879d1920d2a8e5` | `_0.json` | Sync: writes "emailed" and "replied" lines |
| Legal Email \| Sync | `6ae729e36db84f2d754854f0` | `_0.json` | a 2-minute schedule |

## Data sources (app global page; cannot be linked to the solution)

| Export in `app/src/data/callables.ts` | Data source id | Automation |
|---|---|---|
| `LEGAL_EMAIL_WHAT_CHANGED` | `e_6ae740387a5baa53a9db6809` | What Changed |
| `LEGAL_EMAIL_CREATE` | `e_6ae74038417713780e559897` | Create |
| `LEGAL_EMAIL_REPLY_TO_VERSION` | `e_6ae74038417713780e55989a` | Reply To Version |

The app wraps them in `useEmailWhatChanged`, `useEmailCreate` and `useEmailReplyToVersion` (`app/src/data/intakeActions.ts`).

## What Changed

In: `requestId`, `attachments: [{docId, version}]` (`version` is the stored `n`). Out: `{ok, error, status, blocks}`; one block per ticked document with `heading`, `bullets`, `since`, `sinceIsSent`, `from` (`stored`, `model`, `same`, `none`, `failed`). The model's bullets are kept on the version (`versions[n].whatChanged`, by the version compared with) and read back after.

## Create

To is left for Outlook (legal-email.create.r.to-is-left-for-outlook, 2026-11-02): the app sends `to: []`, an empty To is allowed, and the toast reads "Opened in Outlook as a draft" with no name. **Pending on orbit:** the live automation still refuses an empty To with "Pick at least one person to send it to."; its `if (!to) return fail(...)` line must go.

In: `requestId`, `documentId`, `to: [{name, email, userId, kind}]` (`kind` is `deal-team` or `external`), `subject`, `message`, `attachments: [{docId, version}]`. Out: `{ok, emailId, webLink, toast}` or `{ok: false, error}`.

Who may: the request's assignee (`assignee.userId`) or a legal admin, the Admin app role (`66f6619ee1b7374cd11869e1`, `69d62dc61f85b1915f7de6fd`), read by the node "Who is asking: their roles" (`standard_entities_fetch_users_roles`). The member record is not read (Harshal Kotti, 2026-11-01). The app draws the Outlook icon from the same test (`canEmail`, `app/src/data/members.ts`).

It also refuses an unapproved version (`versions[n].approval.state` is not `approved`), a document from another request, someone in To with no email, an empty subject, and a second handoff for the same request and document within 2 minutes. On any failure after the draft exists, the draft is deleted from Outlook and no row is kept. On success it writes a `legal_email` row (status `draft`) and a `legal_activity` line with `ev: "email"`, `via: "outlook"`, "Draft created: …".

Every draft goes to the one mailbox in `legal_intake_settings.outlook` (`connectionId`, `mailbox`, `name`): a test mailbox for now.

## Reply To Version

In: `emailId`, `messageId`, `documentId` (only when the email attached several). Out: `{ok, error, documentId, versionN}`. Legal only: the Legal or Admin app role.

## Check and Sync

Sync runs every 2 minutes and calls Check for each watched email: a draft for 30 days, a sent email's replies for 30 days after sending. Check writes one "emailed" line per attachment when Outlook shows the draft sent, and a "replied: …" line per reply, the replier as `{name, email, external: true}` and `ref` with `emailId`, `messageId`, `subject`, `hasAttachments`, `docIds`. Not yet seen working: it needs a real send and a real reply.
