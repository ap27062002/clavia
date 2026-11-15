# Review round share-2: Repository Share rewrite (uncommitted)

Reviewer: repository-share-reviewer-2. Scope: `git diff HEAD` (38 files). Truth: prd-work/pm/request-2026-11-15-repository-share.md, second request and its four cards. Not edited: any book page.

- action pages checked: 2 (legal-repository-document/share.md, add.md), plus 00-about rules access-by-source-and-share, viewer-and-editor, a-clavia-documents-viewers-are-copied-once
- started_from sources opened: 3 of 3 (screen.repository-share-dialog.invite, .remove-access, .general-access)
- automations checked for version: 0 (ours: no-code-yet)
- today rows sampled: 0 of 0
- cases tried: 6
- pm: quotes opened: 14 of 14
- eye-read controls checked: 0 (none)
- "silent" claims searched again: 0 (none)
- reference code opened: app/src/clavia/playbooks/playbookRowDialogs.tsx SharePlaybookDialog, lines 155-463
- check.py: only K83, K92, K87 block (as on main); no repository-share id among them

| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| rs2.01 | journeys.md (people list before journey.kestrel-msa-from-ask-to-repository) | not-carried | prd/journeys.md "Ana (Legal Senior), Ben (Legal Junior) and Lena (Legal Admin) may all do everything in the Repository" — the second request makes only the Owner and Legal Admin Editors | yes |
| rs2.02 | journeys.md journey.kestrel-msa-from-ask-to-repository steps 14, 16, 17 | not-carried | step 14 "Ana's and Ben's lists both show it"; step 16 Ana deletes. RQ-1101's assignee, deal team and shares are never named, so neither Ana (owner, needed to delete) nor Ben (Viewer) is grounded; under legal-repository-document.r.a-clavia-documents-viewers-are-copied-once neither need see it. Name Ana as assignee and Ben on the deal team, or change the steps | yes |
| rs2.03 | journeys.md journey.ana-fills-and-corrects-the-repository steps 22, 26 | not-carried | step 22 "Ben picks Delete in its row menu" on Ana's upload Orbit SOW; Ben is neither owner nor Legal Admin,, so he sees no Delete (legal-repository-document.r.viewer-and-editor); step 26 "Ben reloads his list and sees one Orbit SOW" — a Restricted upload of Ana's is not in Ben's list. Steps 20-21 (Share) themselves match the rules | yes |
| rs2.04 | journeys.md journey.lena-and-the-retention-erase steps 6, 8 | not-carried | Ben terminates Orion SOW 2016 and edits Birch Labs NDA 2016, both uploaded by Lena; Ben is not owner or Legal Admin and is not a Viewer | yes |
| rs2.05 | part-6-vault/legal-repository-import/00-about.md:377, :600; legal-repository-import/add-signed-in-clavia.md:188 | not-carried | "once Added, every Legal user sees the Kestrel MSA, Source Clavia"; "when it is Added, every Legal user sees the document"; "every Legal user's Repository list shows both documents" — now owner, Legal Admin and copied Viewers only | yes |
| rs2.06 | part-6-vault/legal-repository-document/share.md r.invite-adds-viewers / r.general-access | missing | Playbook invite narrows: playbookRowDialogs.tsx "people are invited to a restricted playbook; one shared with the workspace is narrowed to them" / "write({ audience: 'restricted', people: ..." . The book is silent on an Invite while General access is Everyone; either copy (Invite sets Restricted) or mark `ours: yes` and add an example | yes |
| rs2.07 | share.md k.call-fails | missing | Playbook reverts and toasts: playbookRowDialogs.tsx "toast(failureMessage(failure, 'Something went wrong'))"; book says "n/a: a failed write changes nothing" with no words shown, though the flow is to be copied | yes |
| rs2.08 | share.md / screens/part-6-vault.md screen.repository-share-dialog.general-access | screen-text | Playbook shows sub-lines "Only the people above can view it" / "Anyone at the workspace can view it"; no row gives them, and the Restricted line is false here since Legal Admins also see it (same fault in 00-about f.general-access "Restricted: only the people above see the document"). Playbook also offers the workspace choice only when Settings allows (workspaceOffered(sharing)); the book does not say whether that gate is copied | no |
| rs2.09 | share.md r.the-dialog-lists-who-has-access (note) | unclear | "Legal Admins are not listed one by one" is a choice no quote makes and carries no `ours: yes` | no |
| rs2.10 | 00-about r.viewer-and-editor | unclear | cites first-request card text "When sharing you pick Viewer (read and download only)", which the second request says it replaces ("This replaces the levels ... answers above"); keep the Viewer meaning but mark it `ours: yes` or quote the replaced card as still holding for Viewer | no |
| rs2.11 | journeys.md Kestrel step 17; screens/part-6-vault.md:476 | not-carried | "Waits on q.legal-repository-document-its-own-address" and screen.repository-details.k.direct-link → the question, though r.a-document-has-its-own-address is now decided by dec.2026-11-15 (Copy Link) | no |
| rs2.12 | decisions/dec.2026-11-14.repository-access-follows-source-and-share-not-every-legal-role.md | not-carried | "A document from Intake is seen by ... the assignee, the request's deal team ..." still reads as live with no pointer to dec.2026-11-15 replacing its Intake part | no |

Checked and fine: no page outside generated/ and answers/ still says shared people are Editors, anyone with access invites, levels change, the request's people follow the request, or no General access/Copy Link. Dialog title, Invite people, People with access (n), Owner row with "you", Viewer button menu with Remove access, invite-step chips with ×/Back/Cancel/Invite, "Loading…", "Couldn’t load who has access", Copy Link tick and "Could not reach the clipboard." all match SharePlaybookDialog. Owner fixed at signing, copy-once and Legal-only filters match the cards.
