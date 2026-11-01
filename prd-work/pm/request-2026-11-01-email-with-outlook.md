---
who: Apoorva Ankit
date: 2026-11-01
kind: request
part: part-4-requests
source: pasted in chat, "Clavia — Email with Outlook: Feature Spec & Runtime Connection Guide"
---

# Request: Email with Outlook — Feature Spec & Runtime Connection Guide

Clavia — Email with Outlook: Feature Spec & Runtime Connection Guide
1 Nov 2026 · @ap

## Overview
Email with Outlook lets a deal owner send the current document versions to the counterparty from inside a request, with Clavia writing the subject, a plain-English "what changed" summary and the cover note. It is a two-step modal (Compose → Review) that ends by handing a ready draft to Outlook, then logs every attachment sent to the request's Activity.
Walked in the prototype on RQ-1050 (Mutual NDA with Gulf Systems, status Negotiation), signed in as Roger Bennett.

| Item | Observed in prototype |
|---|---|
| Entry point | Outlook icon in the document viewer toolbar, between Download and Open in Word. No entry in the Documents tab row menu. |
| Default document | The document open in the viewer, at its current version (Mutual NDA v3; Schedule 1 v2 when opened from Schedule 1). |
| Default recipients | The counterparty contacts on the deal: Omar Haddad, Layla Mansour. |
| Sender | The signed-in user's mailbox (Roger Bennett, roger.bennett@clavia.app). |
| Steps | Compose → Review before Outlook → Open in Outlook (draft) |
| After handoff | Toast "Opened in Outlook as a draft to <first recipient>", modal closes, one Activity line per attachment. |
| Inbound | Counterparty replies appear in Activity with an Outlook badge. |

## Micro-interactions
Every interaction below was exercised in the prototype; "Expected" is the behaviour to build.

### 1. Entry
| # | Element | Trigger | Expected behaviour |
|---|---|---|---|
| 1.1 | Outlook icon button (doc viewer toolbar) | Hover | Pressed-state background tint; no tooltip today (add "Email with Outlook"). |
| 1.2 | Outlook icon button | Click | Opens the "Email with Outlook" modal over a dimmed page; doc viewer stays visible behind. |
| 1.3 | Modal state on open | Every open | Always a fresh draft: the open document pre-ticked at its current version, deal counterparties in To, AI panel starts loading. Earlier edits are not kept. |

### 2. To field
| # | Element | Trigger | Expected behaviour |
|---|---|---|---|
| 2.1 | Recipient chip | Render | Initials avatar + full name; × on the right. |
| 2.2 | Chip × | Click | Removes the chip instantly; remaining chips and "+ Add" shift left. No undo. |
| 2.3 | "+ Add" | Click | Dropdown of deal people as "Name · Role" (e.g. Priya Shah · Submitter · Partnerships, Roger Bennett · General Counsel, Leo Park · Head of Product, Omar Haddad · Managing Director, Layla Mansour · Legal Counsel). People already in To are hidden. |
| 2.4 | Dropdown option | Click | Appends a chip, closes the dropdown. |
| 2.5 | Free-text address | Typing | Not supported today: picker only. No Cc/Bcc rows. |
| 2.6 | Empty To | Last chip removed | Review button disables (greyed, not clickable). |

### 3. Subject
| # | Element | Trigger | Expected behaviour |
|---|---|---|---|
| 3.1 | Subject input | Open | Auto-built as "<Counterparty short name>: <Doc> v<n>[, <Doc> v<n>]" e.g. "Gulf: Mutual NDA v3, Schedule 1 — Workshop Attendees v2". |
| 3.2 | Subject | Attachment or version change | Rebuilds live while the user has not typed in it. |
| 3.3 | Subject | User types | Becomes user-owned: later attachment changes no longer rewrite it. |

### 4. Attach list
| # | Element | Trigger | Expected behaviour |
|---|---|---|---|
| 4.1 | Header counter | Any tick change | "Attach n of N" updates immediately. |
| 4.2 | Row | Render | Checkbox, DOC icon, document name, one-line version note (e.g. "Gulf Systems' redline"), version pill. Unticked rows render at reduced opacity. |
| 4.3 | Checkbox | Click | Toggles the attachment; triggers subject rebuild (3.2), AI summary re-read (5.x) and message re-draft (6.2). |
| 4.4 | Version pill | Click | Menu of versions newest first, each with label + author · date (v3 Gulf Systems' redline · Gulf Systems LLC · 21 Oct; v2 Sent to Gulf Systems · Grace Coleman · 18 Oct; v1 First draft · Clavia · 17 Oct); tick on the current one. |
| 4.5 | Version option | Click | Swaps the version; row's note line changes to that version's label; subject, summary and message follow. |
| 4.6 | Ineligible document | Click checkbox | Stays unticked; toast "<Doc> has no approved version yet". Example: the v2 vs v3 comparison. |
| 4.7 | Untick | Click | The row's version resets to the latest when re-ticked. |
| 4.8 | Zero attachments | Last tick removed | Review disables; summary panel empties to its header. |

### 5. "What changed, for them" panel
| # | Element | Trigger | Expected behaviour |
|---|---|---|---|
| 5.1 | Loading | Open or attachment change | Sparkle + "Reading what changed…" with a three-dot pulse. |
| 5.2 | Result | Load completes | One block per ticked document, "<Doc> v<n>" heading, bullets written from our side ("we accept…", "we have kept our wording…", "still with us to decide"). |
| 5.3 | Multi-doc | Second document ticked | A second block appends; order follows the attach list. |
| 5.4 | Read-only | — | Not editable; it feeds the message draft. |

### 6. Message
| # | Element | Trigger | Expected behaviour |
|---|---|---|---|
| 6.1 | Label | Render | "Message · Drafted by Clavia". |
| 6.2 | Draft | Open or attachment change | Greeting to the first recipient, "Please find attached v<n> of <Doc>. In short:" (one doc) or "our latest versions" (several), the summary bullets per document, "Happy to take any of these on a call.", sign-off with sender's first name. |
| 6.3 | Textarea | Typing | Plain-text editing with an internal scrollbar. |
| 6.4 | Textarea | After first edit | User-owned: further attachment changes no longer re-draft it. |

### 7. Footer and dismiss
| # | Element | Trigger | Expected behaviour |
|---|---|---|---|
| 7.1 | Cancel | Click | Closes and discards the draft. |
| 7.2 | × / Esc / backdrop click | Any | Same as Cancel. Today no confirmation even after edits. |
| 7.3 | Review | Click | Enabled only with ≥ 1 recipient and ≥ 1 attachment; swaps the modal body to Review. |

### 8. Review before Outlook
| # | Element | Trigger | Expected behaviour |
|---|---|---|---|
| 8.1 | Header | Render | Title "Review before Outlook" with Outlook glyph. |
| 8.2 | Envelope block | Render | From (name + address), To chips, Subject — read-only. |
| 8.3 | Body | Render | The message exactly as it will go, followed by attachment cards (DOC icon, file name e.g. "GS-Lumen MNDA - GS comments (…", version · note). |
| 8.4 | Back | Click | Returns to Compose with all edits intact. |
| 8.5 | Open in Outlook | Click | Creates the draft in the sender's mailbox and closes the modal (Section 5 of the dev guide). |

### 9. After handoff
| # | Element | Trigger | Expected behaviour |
|---|---|---|---|
| 9.1 | Toast | Handoff succeeds | "Opened in Outlook as a draft to <first recipient>", bottom centre, auto-dismisses. |
| 9.2 | Activity | Handoff succeeds | Grouped entry under Today: "You emailed v<n> of <Doc> to <recipient>" per attachment, each tagged "on v<n>". |
| 9.3 | Inbound reply | Counterparty replies | Activity entry "<Name> replied" with Outlook badge and the reply text; hover shows the time (e.g. 08:50). |

## State and logic rules
The attachment selection is the single source of truth; subject, summary and message are derived from it until the user takes ownership of a field.

| Field | Derived from | Re-derives when | Stops re-deriving when |
|---|---|---|---|
| Subject | Counterparty short name + each ticked doc's name and version, comma-joined | Tick, untick, version change | User types in Subject |
| What changed panel | Diff between the chosen version and the version the counterparty last received, written from our side | Tick, untick, version change | Never (read-only) |
| Message | First recipient's first name, panel bullets, sender's first name | Tick, untick, version change | User types in Message |
| Attach counter | Ticked rows / eligible + ineligible rows | Any tick change | Never |
| Review enabled | To ≥ 1 AND attachments ≥ 1 | Any recipient or tick change | Never |

Eligibility: a document can be attached only if it has an approved version; otherwise the checkbox rejects the tick with a toast. Fields reset to defaults on every open; nothing persists after Cancel or close.

Model the compose state as one object so Back from Review restores it exactly:
```
{
  "requestId": "RQ-1050",
  "to": ["contact_omar", "contact_layla"],
  "subject": { "value": "Gulf: Mutual NDA v3", "userEdited": false },
  "attachments": [{ "docId": "doc_mnda", "version": 3, "selected": true }],
  "summary": { "status": "ready", "blocks": [] },
  "message": { "value": "Hi Omar, ...", "userEdited": false }
}
```

## Gaps and bugs in the prototype
The most serious issue: once the message is edited, it stops tracking attachments, so the email can describe versions it does not attach. In testing, the Review showed "Mutual NDA, v2" and Schedule 1 in the body while v3 alone was attached.

| # | Severity | Issue | Fix |
|---|---|---|---|
| G1 | High | Edited message goes stale after attachment changes (body cites v2 + Schedule 1, attachment is v3 only). | On attachment change after an edit, show an inline banner "Attachments changed — Redraft / Keep mine". Block Review if the body names a doc or version not attached. |
| G2 | High | Review step clips attachment cards; second card unreachable, body does not scroll. | Make the Review body scroll; list every attachment card in full. |
| G3 | Medium | Esc, × and backdrop discard edits with no warning. | Confirm "Discard this email?" when subject or message is user-edited; backdrop click does nothing. |
| G4 | Medium | "Drafted by Clavia" label stays after the user rewrites the message. | Switch to "Edited" once userEdited is true; offer "Redraft". |
| G5 | Medium | Zero attachments leaves a dangling subject "Gulf:". | Keep the last valid subject, or show placeholder text. |
| G6 | Medium | Toast names only the first recipient. | "…as a draft to Omar Haddad and 1 other". |
| G7 | Low | No free-text email, Cc or Bcc. | Allow typed addresses with validation; add Cc/Bcc toggles. |
| G8 | Low | Untick resets the chosen version to latest. | Remember the picked version until the modal closes. |
| G9 | Low | Outlook toolbar icon has no tooltip or visible label. | Tooltip "Email with Outlook"; aria-label on the button. |
| G10 | Low | Activity logs the email when the draft opens, not when it is sent. | Log "Draft created" on handoff; log "Emailed" only when the sent item is detected (dev guide, inbound sync). |
| G11 | Low | Only entry is the doc viewer. | Add "Email with Outlook" to the Documents row menu and request ⋯ menu. |

## Dev guide: Outlook runtime connection
Build it on Microsoft Graph with delegated, per-user OAuth: Clavia creates the draft in the user's own mailbox, opens it in Outlook, then watches Sent Items and Inbox to log what was actually sent and replied to. Nothing is sent by Clavia itself unless we later add a Send button.
Clavia never sends: it writes the draft, and the Sent Items notification is what turns it into an "Emailed" Activity line.

### 5.1 App registration (Microsoft Entra ID)
1. Register one multi-tenant app; add the web redirect URI of the runtime's OAuth callback.
2. Use a certificate credential (preferred) or client secret, stored in the platform secret vault.
3. Delegated permissions:

| Scope | Why | Needed for v1 |
|---|---|---|
| User.Read | Sender name and address for the From line | Yes |
| Mail.ReadWrite | Create draft, add attachments, read Sent/Inbox for sync | Yes |
| offline_access | Refresh token, so the connection survives sessions | Yes |
| Mail.Send | Only if Clavia sends directly (no Outlook handoff) | No |

4. Enterprise tenants often block user consent: ship an admin-consent link and a one-page IT note.

### 5.2 Connection object and states
Store one connection per user, not per request.
```
{
  "connectionId": "conn_8f2",
  "provider": "microsoft_outlook",
  "userId": "u_roger",
  "tenantId": "<entra tenant guid>",
  "mailbox": "roger.bennett@clavia.app",
  "scopes": ["User.Read", "Mail.ReadWrite", "offline_access"],
  "refreshToken": "<encrypted>",
  "accessTokenExpiresAt": "2026-11-01T09:10:00Z",
  "status": "connected",
  "subscriptions": { "sent": "sub_1", "inbox": "sub_2" }
}
```

| Status | Set when | UI in the modal |
|---|---|---|
| not_connected | No record | Primary button becomes "Connect Outlook"; opens the Microsoft sign-in popup, returns to the same draft state. |
| connected | Token exchange succeeds | Normal flow; From line shows the mailbox. |
| needs_reauth | Refresh fails with invalid_grant, or password/MFA/policy change | Inline banner "Reconnect Outlook"; draft state kept. |
| consent_required | 403 on first Graph call, admin consent missing | Banner with "Send admin request" (copies the admin-consent link). |

### 5.3 Open in Outlook: request sequence
1. On click, open a blank window synchronously (avoids the popup blocker), show a spinner in it.
2. Create the draft:
```
POST https://graph.microsoft.com/v1.0/me/messages
{
  "subject": "Gulf: Mutual NDA v3",
  "body": { "contentType": "HTML", "content": "<p>Hi Omar,</p>..." },
  "toRecipients": [{ "emailAddress": { "address": "omar@gulfsystems.ae", "name": "Omar Haddad" } }],
  "singleValueExtendedProperties": [
    { "id": "String {<clavia-guid>} Name ClaviaEmailId", "value": "em_4471" }
  ]
}
```
3. For each attachment, render the chosen version to .docx (file name as in Review, e.g. "GS-Lumen MNDA - GS comments (…"), then:
    - small file: POST /me/messages/{id}/attachments with a fileAttachment and base64 contentBytes;
    - large file: POST /me/messages/{id}/attachments/createUploadSession, then PUT byte ranges to the returned uploadUrl.
4. GET /me/messages/{id}?$select=webLink and point the opened window at webLink (Outlook on the web, draft open). The draft also appears in desktop Outlook's Drafts after sync.
5. Save the email record (status draft) and fire the toast and the "Draft created" Activity line.
On any failure after step 2, DELETE the half-built draft and keep the modal open with an inline error; never leave orphan drafts.

### 5.4 Sent detection and replies
- Subscribe (POST /subscriptions) to me/mailFolders('sentitems')/messages and me/mailFolders('inbox')/messages, changeType created, with a clientState secret and lifecycleNotificationUrl.
- Webhook: echo validationToken on creation; verify clientState on every call; enqueue, return 202 fast.
- Sent: fetch the message, read the ClaviaEmailId extended property, mark the record sent, store internetMessageId and conversationId, log "You emailed v<n> of <Doc> to <recipients>" per attachment.
- Inbox: match conversationId to a known email → log "<Name> replied" with the Outlook badge. If the reply carries a .docx, offer "Add as new version" on the request.
- Subscriptions expire within days: renew on a schedule well before expirationDateTime; handle reauthorizationRequired and missed lifecycle events by running a delta query on both folders to catch up.

### 5.5 Errors, limits and edge cases

| Case | Handling |
|---|---|
| 401 | Refresh token once, retry; second failure → needs_reauth. |
| 429 / 503 | Honour Retry-After, exponential backoff with jitter; per-mailbox request queue. |
| Attachment over the small-file limit | Upload session path (5.3 step 3). |
| Total size over the tenant's max send size | Block Review with "Too large for Outlook — attach fewer files". |
| Recipient without an email on the contact | Chip shows a warning; Review disabled until fixed. |
| User deletes the draft in Outlook | Record stays draft; no Activity "Emailed" line ever fires. |
| User edits the draft in Outlook before sending | Activity uses the sent message's actual recipients and attachments. |
| Shared or delegate mailbox | Out of scope for v1; /users/{id}/messages + Mail.ReadWrite.Shared later. |
| Signature | Outlook signatures are applied by the client, not Graph; keep the sign-off in the drafted body. |

Security: encrypt refresh tokens at rest, request only the v1 scopes, store message ids and metadata (not full bodies) for sync, and audit-log every draft created.

Limits to confirm against Microsoft docs before build (from memory, approximate): small-attachment ceiling about 3 MB per request with upload sessions up to about 150 MB; Outlook throttling of roughly 10,000 requests per 10 minutes and 4 concurrent requests per app per mailbox; message-subscription lifetime of a few days; Exchange Online default max send size around 35 MB (admin-configurable).

References to check: Large attachments · Subscription resource · Message resource · Outlook throttling

## Build checklist and acceptance criteria
Ship in three slices: connection, draft handoff, then sync. Each slice is usable on its own.

### Slice 1 — Connection
- [ ] Entra app registered (multi-tenant, certificate credential, v1 scopes only)
- [ ] OAuth popup from the modal returns to the same compose state
- [ ] Connection record with encrypted refresh token; statuses not_connected / connected / needs_reauth / consent_required
- [ ] Admin-consent link and IT note

### Slice 2 — Compose and handoff
- [ ] Compose state object; Back from Review restores it exactly
- [ ] Subject and message re-derive until userEdited; G1 redraft banner
- [ ] Version picker, eligibility guard toast, Review enable rules
- [ ] Draft creation with ClaviaEmailId tag; small and large attachment paths
- [ ] webLink opened in the pre-opened window; orphan draft cleanup on failure
- [ ] Fixes G2–G6, G9

### Slice 3 — Sync
- [ ] Sent Items and Inbox subscriptions with renewal job and lifecycle handling
- [ ] Delta-query catch-up
- [ ] Activity: "Draft created" on handoff, "Emailed v<n>" on sent, "<Name> replied" on inbound (G10)
- [ ] Reply .docx → "Add as new version"

### Acceptance criteria
1. From RQ-1050, opening the modal on Mutual NDA pre-selects v3, Omar Haddad and Layla Mansour, and shows the summary within 3 s.
2. Ticking Schedule 1 updates the counter to 2 of 3, the subject, the summary and an unedited message in under 1 s after the summary returns.
3. After editing the message, changing attachments shows the redraft banner; Review is blocked while the body names a version not attached.
4. Open in Outlook produces exactly one draft in the sender's Drafts with every selected attachment at the selected version, and opens it in a new tab.
5. Sending that draft from Outlook logs one "Emailed" line per attachment within 2 minutes; deleting it logs nothing.
6. A reply on the same thread appears in Activity with the Outlook badge within 2 minutes.
7. Revoking the app in the Microsoft account moves the connection to needs_reauth on next use without losing the draft state.
