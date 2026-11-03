---
id: chg.2026-11-03.playbook-restore-version
kind: change
title: An owner or an editor restores an older version into the draft
slice: slice.obj-lb-playbook-lb-playbook-restore-version
status: open
skill_version: git:none files:e3b0c442
---

# An owner or an editor restores an older version into the draft

## 1. Why
LB-307. The PM asked for Restore version in the title menu, for owners and editors, refused on an archived playbook, removing even a clause a review cites, and writing one history row. The automation exists and nothing calls it.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-restore-version | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | target text kept; the code must follow it: the title menu calls the restore; ours: no-code-yet goes once built (write-back); why: missing-action:obj-lb-playbook.lb-playbook-restore-version, d.02 |
| obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | target text kept; the code must follow it; why: missing-action:obj-lb-playbook.lb-playbook-restore-version, d.02 |
| obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | target text kept; the code must follow it once the server can tell an editor, which needs the playbook to keep its chat id (slice.obj-lb-playbook-save-chat-id); why: access:obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore, d.01 |
| obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | target text kept; the code must follow it: refuse before any write, and never set the status; why: seed:obj-lb-playbook-restore-v2-writes, d.04 |
| obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | target text kept; the code must follow it once the review clause stops enforcing its foreign key to the clause row (f.review-clause-fk-blocks-clause-delete); the PM decided the review keeps the key (dec.2026-11-02.playbook-versions-and-history), so this is a stored-shape build step that waits, not a new door; why: seed:obj-lb-playbook-restore-v2-keeps, d.03 |
| obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | target text kept; the code must follow it once a person picks the store (o.01); why: d.05 |
| legal-comment.l.playbook-clause | added | part-4-requests/legal-comment/00-about.md | the link a clause thread keeps to its clause; what a removed clause does to it is decided in decide-cases (o.02); why: d.06, h.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.playbook-restore-version
why: build the decided Restore version
decisions: []
added: [legal-comment.l.playbook-clause]
changed: [obj-lb-playbook.lb-playbook-restore-version, obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu, obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore, obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored, obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too, obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row]
removed: []
```

### part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md, 2. Rules

#### obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu · Restore version is an item in the playbook's title menu
**When** an owner or an editor opens the title menu, **the system shall** offer Restore version beside Versions; which version it restores is obj-lb-playbook.lb-playbook-restore-version.r.which-version-is-restored.

#### obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore · The owner or an editor may restore a version
**If** the person who asks may not edit the playbook, **then the system shall** refuse and write nothing.

#### obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored · Restore version is refused on an archived playbook
**If** an owner or an editor asks to restore a version of an archived playbook, **then the system shall** refuse, write nothing, and say to restore it to a draft first (in words such as "Restore it to a draft first.", which the developers may change).

#### obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too · A clause the older version lacks is removed, even one a review cites
**When** a restore removes the clause rows the older version does not hold, **the system shall** take out a cited clause as well, and the review that cites it carries on from its pinned version.

#### obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row · A restore writes one history row of ids
**When** a version is restored, **the system shall** write one history row of kind kind.playbook-history.restored that holds who restored it, as a platform user id, which playbook, which version number, and when.

### part-4-requests/legal-comment/00-about.md, 6. Links it stores

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-comment.l.playbook-clause | obj-lb-playbook-clause | `playbookClauseId` | one | nothing | id only | unknown: decided in decide-cases (o.02) | n/a: a clause has no archived state of its own | n/a: clauses are never merged | n/a: a copy of a playbook starts with no threads | be:entities/ENTITY_TYPE/legal_comment_4.json "\"reference\": \"ENTITY_ID:OBJ_lb_playbook_clause\"" |

The comment link row is the same one the import slice raises (slice.obj-lb-playbook-lb-playbook-import-from-eb); write-back adds it once.

**Open PR #256 and this slice.** Branch `fix/playbook-title-menu-archive-restore` (unmerged, stacked on unmerged #258) adds Restore version beside Versions while an older version is on screen, hidden on an archived playbook; it saves typing first, calls `useRestorePlaybookVersion`, goes back to the newest, refreshes the playbook and clause lists, and runs once per press. Its app files merge into main with no conflict; its book files conflict. Reusable as the UI half of LB-307 once #258 is merged, with one change: its toast says how many cited clauses were kept (`kept_cited`), which the decided rule ends once the cited-clause part is built. Its item shows for every editor, but its handler still runs only for `owner` (canEdit), which is right while canEdit is isOwner.

**Build notes (LB playbook.restore_version 6ae185a8dd4a2e2af451e16b; start from the tenant v2).**
- Gate: keep RUN.userId; owner only until the server can tell an editor (slice.obj-lb-playbook-save-chat-id), then owner or editor (t.01, t.02).
- Refusals: add "archived: Restore it to a draft first.", before any write; drop the `Stamp the playbook and mark it a draft` branch so a restore never sets the status (t.06). Keep the existing refusals (t.10).
- Cascade: delete every clause row the snapshot lacks, cited or not, once OBJ_lb_contract_review_clause.playbook_clause stops enforcing its foreign key (t.04, t.05); until then today's keep stays.
- History: one row of kind restored (RUN.userId, playbook key, version number, time), once o.01 names the store (t.08, t.09).
- UI: Restore version in the title menu, as PR #256 builds it; drop its kept-cited words when the cascade lands.