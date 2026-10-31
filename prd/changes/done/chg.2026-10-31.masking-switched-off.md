---
id: chg.2026-10-31.masking-switched-off
kind: change
title: Masking is switched off, and the code matches the decision that nothing is masked
status: done
---

# Masking is switched off, and the code matches the decision that nothing is masked

## 1. Why

The PM dropped masking on 2026-10-29: pm:answers.md:36 "nothing is masked at all: masking is the
wrong tool and it is dropped" (dec.2026-10-29.nothing-is-masked-access-is-the-protection). LB-95 had
already built masking for the decision that answer replaced
(dec.2026-10-29.kept-for-ever-and-only-free-text-masked): a move into Done called
`Legal Intake | Mask at completion`, which replaced a request's `detail`, the words of its notes and
replies and every message body with "Masked once the request was done."

**The code now matches the decision.** On orbit UAT the deployed `Legal Intake | Update Field` is
version 7 and `Legal Intake | Signing` is version 3. Neither calls `Mask at completion`; the app reads
no masked count and shows no masking warning (PR #121). This change brings what is on main into line
with that:

- **The test rows.** u20 to u25 of `tests/automations/6adca4097922217b4163b717.json` asserted
  masking and failed against the live run (4 of them). They now assert that at Done the detail, a
  note, a reply, every other thread line and a message body read back exactly as written. All 25 rows
  pass, the 19 LB-88 guard rows included.
- **The backend folder.** It now holds Update Field v7 and Signing v3, the deployed versions, in place
  of v4 and v2. The book's quotes are re-pointed at them.
- **A gate this sync uncovered.** Update Field v7 reads no member row and checks no role
  (dec.2026-10-31.intake-people-are-platform-users), so the rule that said only a member may change a
  field was no longer true. It is renamed to say any signed-in user may, until roles exist.

**Requests masked while the step ran cannot be restored.** The mask replaced the words whole and kept
no copy, so a request masked between the LB-95 deploy and the switch-off has lost them for good. On
2026-10-31 no `legal_request` row's detail and no `legal_activity` line holds the mask sentence, so on
UAT no request lost its words; but nothing could bring them back if one had.

**What is left.** `Legal Intake | Mask at completion` is still deployed and nothing calls it. It is
not changed or deleted here; retiring it is a separate step for the owner. Update Field and Signing
still declare `masked` and `maskError` in their answer, marked as no longer returned; nothing fills
them. The four masking questions LB-95 added (q.legal-request-mask-*) are already gone from the
book's pages, and they are moot: there is no masking for them to ask about.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.legal-intake-update-field.r.a-move-into-done-masks-nothing | changed | part-4-requests/legal-activity/legal-intake-update-field.md | the backend folder now holds what runs; the test rows prove it |
| legal-activity.legal-intake-update-field.r.any-signed-in-user-may-change | added | part-4-requests/legal-activity/legal-intake-update-field.md | v7's gate: only a caller who is not signed in is refused |
| legal-activity.legal-intake-update-field.r.only-a-member-may-change | removed | part-4-requests/legal-activity/legal-intake-update-field.md | now an old id of the rule above |
| legal-activity.legal-intake-update-field.x.a-requester-on-someone-elses-request | changed | part-4-requests/legal-activity/legal-intake-update-field.md | now accepted, as the gate is |
| dec.2026-10-29.masked-text-reads-masked-once-done | changed | decisions/dec.2026-10-29.masked-text-reads-masked-once-done.md | says it no longer applies |
| dec.2026-10-29.kept-for-ever-and-only-free-text-masked | changed | decisions/dec.2026-10-29.kept-for-ever-and-only-free-text-masked.md | quotes v7, the file now on main |

## 3. New and changed rows in full

The rows are written in full on their pages; this note lists them by id. The finding this change
closes is `f.backend-folder-lags-the-deployed-update-field` in `prd-work/findings.md` (fixed).

```change
id: chg.2026-10-31.masking-switched-off
why: the code had already stopped masking, as the PM decided; main's tests, backend files and book now say so too
decisions: [dec.2026-10-29.nothing-is-masked-access-is-the-protection, dec.2026-10-31.intake-people-are-platform-users]
added: [legal-activity.legal-intake-update-field.r.any-signed-in-user-may-change]
changed: [legal-activity.legal-intake-update-field.r.a-move-into-done-masks-nothing, legal-activity.legal-intake-update-field.x.a-requester-on-someone-elses-request, dec.2026-10-29.masked-text-reads-masked-once-done, dec.2026-10-29.kept-for-ever-and-only-free-text-masked]
removed: [legal-activity.legal-intake-update-field.r.only-a-member-may-change]
```
