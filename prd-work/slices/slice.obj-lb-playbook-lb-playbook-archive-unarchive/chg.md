---
id: chg.2026-11-03.playbook-restore-to-drafts
kind: change
title: A restored archived playbook always comes back as a draft
slice: slice.obj-lb-playbook-lb-playbook-archive-unarchive
status: open
skill_version: git:none files:e3b0c442
---

# A restored archived playbook always comes back as a draft

## 1. Why
LB-304. The PM decided a restored archived playbook always comes back as a draft. Today one that was ever published goes back to live, and the screen says so from the row it held before the call.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | target text kept; the code must follow it: the job unarchive always sets draft; why: rule-differs:obj-lb-playbook.lb-playbook-archive-unarchive.t.toast, d.01 |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.today-a-published-one-goes-back-live | removed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | stops being true once the build lands; write-back removes it then; why: t.02, d.01 |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | target text kept; the code must follow it: refuse the job unarchive on a playbook that is not archived, before any write; why: rule-differs:obj-lb-playbook.lb-playbook-archive-unarchive.t.toast, t.04 |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | the words become "Restored to drafts." every time, said only when the answer's action_taken is unarchive; why: rule-differs:obj-lb-playbook.lb-playbook-archive-unarchive.t.toast, t.07 |
| obj-lb-playbook.lb-playbook-archive-unarchive.t.toast | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | text shown becomes "Restored to drafts." and match yes once built; why: rule-differs:obj-lb-playbook.lb-playbook-archive-unarchive.t.toast, t.07 |
| screen.playbook-artifact | changed | screens/part-2-playbooks.md | target text kept; the code must follow the not-ok answer rule: an answer with no success is not a success, and Restore reads action_taken; why: rule-differs:screen.playbook-artifact.not-ok-answer, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.playbook-restore-to-drafts
why: build the decided restore to drafts and make the screen read the answer
decisions: []
added: []
changed: [obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft, obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored, obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so, obj-lb-playbook.lb-playbook-archive-unarchive.t.toast, screen.playbook-artifact]
removed: [obj-lb-playbook.lb-playbook-archive-unarchive.r.today-a-published-one-goes-back-live]
```

### part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md, 2. Rules

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft · A restored playbook always comes back as a draft
**When** the owner restores an archived playbook, **the system shall** set its status to draft, whether or not it was ever published, and keep its published version number, its link name and who can view it, so reviews and its audience use it again only after it is published.

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored · Only an archived playbook is restored to drafts
**If** a call asks to restore a playbook that is not archived, **then the system shall** refuse and write nothing, so a restore never takes a published playbook back to a draft.

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so · After a restore the playbook is read again and the screen says where it went
**When** the restore answers that it restored the playbook, **the system shall** read the playbook again and say "Restored to drafts."; when it is refused, fails, or answers with no success, it shall say why, or "This playbook could not be changed.", and leave the playbook archived on screen.

### part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-unarchive.t.toast | screen.playbook-artifact.restore-to-drafts | Restored to drafts. | the playbook is a draft again, whether or not it was ever published | obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft | yes |

The screen row screen.playbook-artifact keeps its text; the not-ok answer it must follow is the scan-gaps target quoted in the gap row. PR #256 does not touch Restore; LB-304 needs its own small UI change in PlaybookArtifact.tsx (restoredWords and restore()).

**Build notes (LB playbook.archive 6ae182ccf0959a6e5a711f6f, job unarchive).**
- Gate: keep the owner check on RUN.userId (t.05, t.06).
- Refusal: on the job unarchive, when the status is not archived, answer success false and write nothing (t.04).
- Write: always set status draft and stamp updated_at; drop the `Put the playbook back to live` branch; keep published_version, unique_name and the audience (t.01 to t.03). Message: restored to drafts.
- UI (PlaybookArtifact.tsx): restoredWords becomes "Restored to drafts." every time; restore() says it only when the answer's action_taken is unarchive, else shows the answer's words or "This playbook could not be changed." (t.07, t.08); it already re-reads the playbook.