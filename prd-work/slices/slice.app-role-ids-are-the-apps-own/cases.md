---
id: cases.app-role-ids-are-the-apps-own
kind: cases
slice: slice.app-role-ids-are-the-apps-own
change: chg.2026-11-17.app-role-ids-are-the-apps-own
status: draft
---

# Cases: slice.app-role-ids-are-the-apps-own

## 1. What changes
Which role ids the screens count as Admin (and so as legal): the app's own two Admin roles in
place of two tenant-wide UAT roles. No stored data, no automation changes in this slice.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-email.create | legal-email | create | Email with Outlook is drawn for a legal admin | yes |
| legal-document.open-in-editor | legal-document | open | Open in Word is drawn for legal | yes |
| obj-lb-playbook.create | obj-lb-playbook | create | New Playbook and Clone are drawn for legal | yes |
| legal-comment.sync-comment | legal-comment | sync | the Word tag prompt is drawn for an Admin | yes |

## 3. Ripple rows
None: no link changes.

## 4. Part-way rows
| case | answer |
|---|---|
| a person with a page open when the build lands | the next session read draws the controls by the new ids |
| a UAT user holding only a tenant-wide Admin role | no longer drawn as Admin; the server still lets them until the backend changes (questions.md q.app-role-ids-server-follows) |

## 5. Step kind rows
None.

## 6. History and privacy
None: only what a screen draws changes. The server still refuses whoever it refuses.
