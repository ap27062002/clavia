---
nebula: 3
slug: "legal-email"
name: "Legal Email (Email with Outlook)"
summary: "Seven automations behind Email with Outlook: What Changed for the dialog's panel, Create on Open in Outlook (a draft with clean copies of the ticked versions, never sent), Reply To Version on a reply's Add as new version, and Clean Copy, Outlook, Check and Sync on the server's side."
entities: [{"kind":"automation","name":"Legal Email | What Changed"},{"kind":"automation","name":"Legal Email | Create"},{"kind":"automation","name":"Legal Email | Reply To Version"},{"kind":"automation","name":"Legal Email | Clean Copy"},{"kind":"automation","name":"Legal Email | Outlook"},{"kind":"automation","name":"Legal Email | Check"},{"kind":"automation","name":"Legal Email | Sync"}]
planIds: []
updatedAt: "2026-11-16T17:30:00.000Z"
---
Book: `prd/part-4-requests/legal-email/` (legal-email.create, legal-email.mark-sent, legal-email.log-reply). Every automation is linked to the Legal Brain solution (`e_6ad809ea14919005cd488483`) by `entity read` on 2026-11-01. Exports are in `backend/entities/WORKFLOW_DEFINITION/`.

| Automation | Id | Export | Who calls it |
|---|---|---|---|
| Legal Email \| What Changed | `6ae729e1659a54485df3983a` | `_3.json` | nobody since 2026-11-14: the one-page modal offers no summary (dec.2026-11-14.the-email-modal-picks-documents-only). Kept, not deleted |
| Legal Email \| Create | `6ae729e16db84f2d754854ee` | `_4.json` | the app, on Open in Outlook |
| Legal Email \| Reply To Version | `6ae729e36db84f2d754854f6` | `_1.json` | the app, on "Add as new version" under a reply |
| Legal Email \| Clean Copy | `6ae729e13687116aed75546c` | `_5.json` | Create: a Word file of the version with no comments (also a .docx with no `word/_rels/document.xml.rels`), or, for a version made in the app, of its words in the live doc |
| Legal Email \| Outlook | `6ae729e0bd879d1920d2a88d` | `_0.json` | Create, Check, Reply To Version: the Microsoft Graph calls |
| Legal Email \| Check | `6ae729e2bd879d1920d2a8e5` | `_0.json` | Sync: writes "emailed" and "replied" lines |
| Legal Email \| Sync | `6ae729e36db84f2d754854f0` | `_0.json` | a 2-minute schedule |

## Data sources (app global page; cannot be linked to the solution)

| Export in `app/src/data/callables.ts` | Data source id | Automation |
|---|---|---|
| `LEGAL_EMAIL_WHAT_CHANGED` | `e_6ae740387a5baa53a9db6809` | What Changed |
| `LEGAL_EMAIL_CREATE` | `e_6ae74038417713780e559897` | Create |
| `LEGAL_EMAIL_REPLY_TO_VERSION` | `e_6ae74038417713780e55989a` | Reply To Version |

The app wraps them in `useEmailCreate` and `useEmailReplyToVersion` (`app/src/data/intakeActions.ts`). `useEmailWhatChanged` went with the summary on 2026-11-14; `LEGAL_EMAIL_WHAT_CHANGED` stays in the generated `callables.ts`.

## What Changed

In: `requestId`, `attachments: [{docId, version}]` (`version` is the stored `n`). Out: `{ok, error, status, blocks}`; one block per ticked document with `heading`, `bullets`, `since`, `sinceIsSent`, `from` (`stored`, `model`, `same`, `none`, `failed`). The model's bullets are kept on the version (`versions[n].whatChanged`, by the version compared with) and read back after.

Since 2026-11-06 (LB-518, draft v3, deployed as v4), a side whose version keeps no `text` is read from the live doc, as Compare reads it: `n_need` lists the reads, `n_reads` makes them in one batch through `Legal Document | Doc API` (the newest text version from `/api/doc/<artifactId>`, an older one from `…/snapshot?entityVersion=<docVersion>`), and `n_plan` turns each into plain words (`plainOf`: open marks and tags dropped). When neither side has any words, the block is `from: failed` instead of a model guess. The prompt asks for 2 to 6 bullets naming the clause and the old and new wording.

## Create

Since 2026-11-14 (draft v4, deployed as v5; dec.2026-11-14.the-email-modal-picks-documents-only) the modal is one page of documents: the app sends `to: []`, `subject: ""` and `message: ""`, and the person addresses, titles and writes the draft in Outlook. Create no longer refuses an empty To or an empty subject; the trigger requires only `requestId` and `attachments`. With nobody in To, the toast is "Opened in Outlook as a draft" and the history line is "Draft created: <documents>", with no " to …". A caller that still sends To gets the old behaviour, names included. Test run `6af8675e9dc78e2f47a98fcd` on 2026-11-14 made a draft with empty To and subject.

In: `requestId`, `documentId`, `to: [{name, email, userId, kind}]` (`kind` is `deal-team` or `external`), `subject`, `message`, `attachments: [{docId, version}]`. Out: `{ok, emailId, webLink, toast}` or `{ok: false, error}`.

Who may: the request's assignee (`assignee.userId`) or a legal admin, the Admin app role (`66f6619ee1b7374cd11869e1`, `69d62dc61f85b1915f7de6fd`), read by the node "Who is asking: their roles" (`standard_entities_fetch_users_roles`). The member record is not read (Harshal Kotti, 2026-11-01). The app draws the Outlook icon from the same test (`canEmail`, `app/src/data/members.ts`).

Any version may be attached since 2026-11-06 (LB-518, draft v3, deployed as v4; legal-email.create.r.any-version-may-be-attached): the check that refused an unapproved version is gone. It still refuses a document from another request, someone in To with no email, and a second handoff for the same request and document within 2 minutes. On any failure after the draft exists, the draft is deleted from Outlook and no row is kept. On success it writes a `legal_email` row (status `draft`) and a `legal_activity` line with `ev: "email"`, `via: "outlook"`, "Draft created: …".

### Whose mailbox: each person's own (PM, 2026-11-16)

Harshal Kotti decided on 2026-11-16 ("Own mailbox"): Email with Outlook sends, reads and attaches through the signed-in person's own Outlook connection. On UAT this is switched on by data, not code: `legal_intake_settings.outlook.mode` was set from `org` to `person` on 2026-11-16 (row `e_6ae1c9e541396c4fb6aa5e86`, version 1168 to 1169; every other field kept). Create's deployed definition (v5) already has the person branch:

- Node `n_mine` reads the caller's own active Outlook connections (`standard_entities_get_connections`, `appName = microsoft_outlook`, `oUId = RUN.userId`, `active = true`). The newest one is used and passed to `Legal Email | Outlook` as `runtimeConnections.microsoft_outlook`; the organization connection on the row (`outlook.connectionId`, kept only for reference) is not used.
- The mailbox Outlook must sign in as is the caller's own platform email. A connection that signs in as another address is refused with `code: outlook-wrong-account` and nothing is made.
- A caller with no Outlook connection of their own is refused before anything is written: `{ok: false, code: "outlook-not-connected", error: "Connect your Outlook first: the draft is made in your own mailbox."}`. The UI shows "Connect Outlook in Settings first. Nothing was sent." for this code.
- The `legal_email` row keeps that connection id, so Check (run by Sync) and Reply To Version keep reading the draft's own mailbox through the sender's connection, whoever triggers them. Rows made before 2026-11-16 keep the old organization connection until their 30-day watch ends.

The code could not be changed to match the PM's words exactly: Create, Outlook, Check and Reply To Version are `standard: true` on UAT, and a save answers "User cannot update a standard automation" (2026-11-16, Create save at expectedVersion 6 refused, nothing written). A draft v6 (saved, not deployed, not by this change) sits on Create.

Test, 2026-11-16: deployed run `6afb3cf079808f402757f3a6` as bridge user 51870 (no Outlook connection of their own) on request `e_6aef571b50d33919878c6f0b`, document `e_6afb2d022674b11ab65d77e9` v1: `n_mine` answered no connections and Create refused with `outlook-not-connected`. No draft, no `legal_email` row, no activity line. The success path on a person's own connection is not yet seen (no test user with an Outlook connection of their own was used; no email was made or sent).

#### On QA (qa.unifyapps.com), 2026-11-16

QA's settings row `legal_intake_settings` (key `default`, row `e_6adca3ee45359d0b508ab722`) had
`outlook: {mode: "org"}` with no `connectionId`. On 2026-11-16 `outlook.mode` was set to `person`
(version 686 to 687). Read again afterwards: `outlook` is the only field that changed.

QA's `Legal Email | Create` (`6ae729e16db84f2d754854ee`) has the person branch in its saved code
(v16): the `standard_entities_get_connections` read of the caller's own Outlook connections, and
the `outlook-not-connected` refusal. The deployed definition is from v15 (deployed 2026-11-16
13:04 IST, saved again after the deploy). It could not be read on its own. A deployed check run
`6afb45f8b752bd0ad1d6df13` (a request id that does not exist, so it writes nothing) COMPLETED. Its
node list was not yet indexed after two reads, so it is not yet proven that the deployed version
runs the person branch.

### How the app reads the person's own Outlook connection

The same way it reads the person's own SharePoint (`app/src/data/ownConnection.ts` `ownConnectionsQuery`, `findOwnConnection`): the platform CONNECTION lookup (`lookupAnswer` in `app/src/data/composerPlatform.ts`) with `type: ByQuery`, `lookupType: CONNECTION`, filter `oUId = <signed-in user id>`, `appName = microsoft_outlook`, `active = true`, then keep only rows whose `ownerUserId` is the user. The connect popup is the app's own route with the connector key `microsoft_outlook` (`connectUrl(appRoot, 'microsoft_outlook')`). Create picks the newest active one of the same rows (`modifiedTime`).

## Clean Copy

In: `documentId`, `version`, `fileName` (default `<document> v<n>.docx`). Out: `{ok, error, file, name, documentId, version}`; `file` is the Word file Create attaches.

- A version with a .docx: the file is downloaded as base64 and written back without its comments. A version with stored `text`: the file is written from that text.
- A version made in the app (no file, no `text`, a `docVersion` on the document's live doc), since 2026-11-06 (LB-518, draft v5, deployed as v3): `n_pick` gives a `docPath` read as Compare reads it, `n_live` reads it through `Legal Document | Doc API`, `n_lmd` takes its markdown, and the python node writes a Word file from it: headings, paragraphs with their alignment and indent, lists, tables, bold, italic, underline, and every open mark as a real Word tracked change by its author and date.
- The python node returns the file as base64 and `n_up1` (`utility_by_unifyapps_upload_base_64_content`) stores it: orbit's code-node blacklist (`e_black_listed_command`, since 2026-11-05) refuses `open(`, `import os` and `from pathlib import` in any python node of an automation being saved.

## Reply To Version

In: `emailId`, `messageId`, `documentId` (only when the email attached several). Out: `{ok, error, documentId, versionN}`. Legal only: the Legal or Admin app role.

## Check and Sync

Sync runs every 2 minutes and calls Check for each watched email: a draft for 30 days, a sent email's replies for 30 days after sending. Check writes one "emailed" line per attachment when Outlook shows the draft sent, and a "replied: …" line per reply, the replier as `{name, email, external: true}` and `ref` with `emailId`, `messageId`, `subject`, `hasAttachments`, `docIds`. Not yet seen working: it needs a real send and a real reply.
