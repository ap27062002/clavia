# Notes: playbooks-writer (wave 2 and 3, 2026-11-02)

## Pages
- prd/part-2-playbooks/obj-lb-playbook/: 14 action pages, and 00-about.md (taken over from wave 1).
- prd/part-2-playbooks/kinds-playbook-history.md (4 kinds, all `planned`).

Checked with `check.py prd --changed <my pages>` (and `--inventory`). What is left blocking on my pages:
- K03: the decision pages and feature ids (front-pages, wave 3).
- K08: decided rules name decisions that do not exist yet (same cause).
- K24: every `live:` quote, until the `live` alias row is in prd/README.md (front-pages). I checked
  every `live:` quote on my pages by script against prd-work/spec/live-2026-11-02: all match.
- INV1: lb-playbook-archive-unarchive and lb-playbook-import-from-eb, as the plan said (§11.3): the
  reader missed both starts. Not marked `ours: no-code-yet`, because the code runs them.

## 00-about.md changes (PM rows 214-217 came in after wave 1)
- q.obj-lb-playbook-publish-from-archived answered (pm:answers.md:214, refuse). Rule
  obj-lb-playbook.r.publish-from-archived is now decided and a lock rule (`cases: [locked]`). The
  states table no longer says publish or unarchive enter Published from Archived; the gaps are in prose.
- q.obj-lb-playbook-history-kept-for answered (pm:answers.md:215, for ever, ids only).
- q.obj-lb-playbook-chat-id-when-copied-or-gone answered (pm:answers.md:216). obj-lb-playbook.l.chat
  now says clear on both cells.
- New answered question q.playbook-admins-see-all-drafts-too (pm:answers.md:217) and new rule
  obj-lb-playbook.r.an-admin-reads-drafts-too.
- New today rule obj-lb-playbook.r.the-agent-reads-the-current-name-and-description and open
  question q.obj-lb-playbook-agent-reads-unpublished-name.
- q.obj-lb-playbook-new-controls-place now blocks the two rule ids, not the action ids.

## For front-pages (decisions)
Add to `changes` / answers of:
- dec.2026-11-02.playbook-delete-and-archive: q.obj-lb-playbook-publish-from-archived (one-way).
- dec.2026-11-02.playbook-versions-and-history: q.obj-lb-playbook-history-kept-for (one-way).
- dec.2026-11-02.who-may-see-and-change-a-playbook: q.playbook-admins-see-all-drafts-too (one-way).
- dec.2026-10-27.pm-is-the-reference: q.obj-lb-playbook-chat-id-when-copied-or-gone (two-way).
Every decided rule on my pages names one of: dec.2026-11-02.playbook-delete-and-archive,
dec.2026-11-02.playbook-versions-and-history, dec.2026-11-02.who-may-see-and-change-a-playbook,
dec.2026-11-02.playbook-stored-shape, dec.2026-11-02.playbook-new-controls-place,
dec.2026-10-31.playbook-publish-follows-chargepoint, dec.2026-10-27.pm-is-the-reference.

How I treated "today's browser checks move into the automations" (the lead's addition to
q.obj-lb-playbook-server-refuses-non-editor-writes): on the `ours: no-code-yet` pages each such check
is a decided rule under dec.2026-11-02.who-may-see-and-change-a-playbook, quoting pm:answers.md:200
and the fe line. Only where today's controls disagree (blank names) did I ask.

## For playbooks-clause-writer
- The publish page should cite obj-lb-playbook.r.publish-from-archived ("see"), not repeat it (K42 hit
  this once; it looks fixed now).
- obj-lb-playbook-version/00-about.md history row still says `unknown: q.obj-lb-playbook-history-kept-for`;
  it is answered now (pm:answers.md:215, for ever, ids only).
- New one-way question q.obj-lb-playbook-replaced-clause-a-review-cites (on my restore page) blocks
  my import and restore rules. Your clause `remove` page may want to name it too.
- obj-lb-playbook-clause.r.typing-saves-after-700-ms is cited by rename and edit-description.

## For part-1's owner
- Deleting a chat (part-1) owes a ripple on obj-lb-playbook.l.chat: clear, rule
  obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id.

## Findings for the findings owner (new)
- f.playbook-delete-takes-500-clauses-at-most: the delete's clause and version steps take at most 500
  rows (be:...6ae182ccf0959a6e5a711f6f_1.json:1241); more would be left behind.
- f.playbook-import-is-owner-only: the import skips anyone but the owner, so a chat-opener who may
  edit (pm:answers.md:92) cannot import. Same for the archive automation and restore v2.
- f.playbook-import-reads-500-clauses-of-all-playbooks: the import's clause read has no filter.
- f.playbook-on-clause-change-delete-unproved: no real DELETED event has run.
- f.playbook-change-owner-stamp: whether an automation may set the platform's `ownerUserId` is unknown.
- f.playbook-duplicate-ignores-may-see: duplicate does not check who may see the source.
- Clone's failure toast drops the reason and says "artifact".

## Ids I needed and did not find
- The decision pages and feature ids above (front-pages).
- The `live` alias row in prd/README.md.
- actor.direct-api-caller: not used; examples say "calls ... directly, going round the screens".

## Round 2 (PM rows pm:answers.md:218-224, 2026-11-02)

Carried into my pages. Decision each answer belongs to (for front-pages, `changes` and answers):

| question | row | door | decision | rules it now decides |
|---|---|---|---|---|
| q.obj-lb-playbook-replaced-clause-a-review-cites | 218 | one-way | dec.2026-11-02.playbook-versions-and-history | obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed (was conflict), obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too (new id; old id ...r.a-clause-a-review-cites-is-kept in old_ids), ripple rows ...import-from-eb~obj-lb-contract-review-clause.l.playbook-clause and ...restore-version~obj-lb-contract-review-clause.l.playbook-clause (keep) |
| q.obj-lb-playbook-archive-reviews-under-way | 220 | one-way | dec.2026-11-02.playbook-delete-and-archive | ...archive-archive.r.a-review-under-way-keeps-its-version, ripple ...archive-archive~obj-lb-contract-review-clause.l.playbook-clause (keep) |
| q.obj-lb-playbook-delete-half-done | 221 | one-way | dec.2026-11-02.playbook-delete-and-archive | ...archive-delete.r.a-failed-step-stops-the-run |
| q.obj-lb-playbook-new-owner-who | 222 | one-way | dec.2026-11-02.who-may-see-and-change-a-playbook | ...change-owner.r.who-may-be-the-new-owner |
| q.obj-lb-playbook-hand-over-and-the-chat | 223 | one-way | dec.2026-11-02.who-may-see-and-change-a-playbook | ...change-owner.r.the-chat-after-a-hand-over, ripple ...change-owner~obj-lb-playbook.l.chat (clear, new row) |
| q.playbook-two-way-delegated (new block on 00-about) and the 9 two-way questions | 224 | two-way | dec.2026-10-27.pm-is-the-reference (decided_by: Saumya Pandey (delegated in chat 2026-11-02); step: recommended) | archive-archive.r.archiving-an-archived-playbook, restore-version.r.which-version-is-restored, restore-version.r.the-restore-keeps-the-automations-checks, duplicate.r.two-copies-at-once, create.r.a-create-that-stops-half-way, rename.r.a-blank-name, rename.r.how-a-live-name-is-compared, save-chat-id.r.two-first-chats-at-once, obj-lb-playbook.r.the-agent-reads-the-current-name-and-description (stays today; now names the decision) |

Row 219 (q.obj-lb-playbook-clause-remove-a-cited-clause) is the clause writer's.
Front-pages may prefer one delegated decision page for row 224; then repoint the 9 rules.

New gaps for the findings owner:
- f.playbook-restore-keeps-cited-clauses: restore v2 keeps a clause a review cites (live:...restore_version.v2.ts:6); decided: remove it.
- the sheet's title saves an empty name; decided: keep the old name everywhere.
- archiving an archived playbook is not refused by the automation; decided: refuse.
- a duplicate at the same moment may collide on the key; decided: the second takes -2 (to prove).
- change-owner must also clear the chat id.

Still open on my pages: q.obj-lb-playbook-applies-to-has-no-editor only (one-way, the PM team).

## Round 3 (journey writer's clashes, pm:answers.md:225, 2026-11-02)

- Import by an editor: new decided rule obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook
  (dec.2026-10-31.playbook-publish-follows-chargepoint, pm:answers.md:92). Old id
  ...r.only-the-owner-imports-into-a-playbook is in old_ids. Gap: f.playbook-import-owner-only.
- Clone and Delete starts: duplicate and delete keep the list controls in started_from (the code runs
  them today and the inventory names them; dropping them would fail INV1), and their pages now say
  those are today's gap. The decided starts already named: screen.playbook-artifact.clone,
  screen.playbook-details-page.clone, screen.playbook-chat-gate.clone, screen.confirm-delete-playbook.delete
  (from the title menu's screen.playbook-artifact.delete). All are on prd/screens/part-2-playbooks.md.
- pm:225: new decided rule obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy under
  dec.2026-11-02.who-may-see-and-change-a-playbook; q.obj-lb-playbook-non-legal-clone answered there.
  Front-pages: add it to that decision's changes. Clause writer: the screens page's Clone rows still
  list actor.requester in who-may; under pm:225 a requester is refused.
- Rename with a taken live name: the rule now says the words "Another live playbook already has this
  name." (decided under row 224, delegated). New screen text row obj-lb-playbook.rename.t.name-taken
  (match: no, not built).
- Finding for part-1 (f.playbook-chat-keyed-by-playbook-id): chat-thread.playbook-thread keys a
  playbook's chat by the playbook id (`pb-ses-<key>`), so after a hand-over Edit with chat returns
  the old chat. The decided rules obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over and
  obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id stand; part-1 must stop keying by the
  playbook id and use the stored chat id. Owner: the part-1 chat writer.

## Round 4 (review round 1, prd-work/review/playbooks-round-1.md)

Fixed on my pages: r1.04, r1.05, r1.06 (import half), r1.07, r1.08, r1.09 (restore and import ripple
rows), r1.10, r1.11, r1.12, r1.14, r1.16 (my actions table), r1.18, r1.22.

New rules and their decisions (for front-pages `changes`):
- obj-lb-playbook.r.a-write-changes-only-what-was-edited: dec.2026-10-27.pm-is-the-reference, row 224 (q.obj-lb-playbook-stale-write, new, answered)
- obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import: dec.2026-11-02.playbook-delete-and-archive, row 226
- obj-lb-playbook.lb-playbook-import-from-eb.r.a-taken-live-name-is-not-brought-in: pm-is-the-reference, row 224 (q.obj-lb-playbook-import-taken-name, new, answered)
- obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored: dec.2026-11-02.playbook-delete-and-archive, row 226
- obj-lb-playbook.lb-playbook-restore-version.r.two-restores-at-once: pm-is-the-reference, row 224 (q.obj-lb-playbook-restore-same-time, new, answered)
- obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view: dec.2026-11-02.playbook-versions-and-history, row 228
- obj-lb-playbook.change-owner.r.where-the-new-owner-is-kept: unknown, new one-way q.obj-lb-playbook-owner-stamp-cannot-be-set
- Also: obj-lb-playbook.r.every-write-checks-the-editor now says audience and link name are the owner's (row 228); s.draft and s.archived cells name the Admin rule.

For the clause writer: please widen obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only
to name the import and Restore version; my two rules cite it. Row 228's question
(q.obj-lb-playbook-version-who-publishes) has no block in the book yet; it belongs on your publish page.

New findings: f.playbook-stale-tab-undoes-a-publish, f.playbook-import-writes-into-archived,
f.playbook-import-ignores-live-names, f.playbook-restore-takes-a-playbook-out-of-the-archive,
f.review-clause-fk-blocks-clause-delete (the review clause's foreign key to OBJ_lb_playbook_clause
must let a cited clause row be deleted, which pm:218-219 requires; a stored-shape change for the
developers to prove).

## Round 5 (pm:answers.md:229)

- obj-lb-playbook.change-owner.r.where-the-new-owner-is-kept is now decided under dec.2026-11-02.playbook-stored-shape, quoting row 229; q.obj-lb-playbook-owner-stamp-cannot-be-set answered. Proof examples: obj-lb-playbook.change-owner.x.the-stamp-is-tested (the developer test), obj-lb-playbook.change-owner.x.the-stamp-is-fixed (the owner-field branch). Front-pages: add the rule and the question to that decision.

## Round 6 (review round 2, prd-work/review/playbooks-round-2.md; pm:answers.md:230-231)

Fixed on my pages: r2.01, r2.04, r2.05, r2.06 (my 17 rules on create, rename, edit-description,
set-audience, set-link-name now quote pm:231 and name q.obj-lb-playbook-server-keeps-todays-details),
r2.08, r2.09, r2.10, r2.11, r2.12 (question side), r2.14 (rename, restore), r2.16 (rule side), r2.18,
r2.19, r2.20.

New question blocks on 00-about, answered:
- q.obj-lb-playbook-editor-sees-the-draft (one-way, pm:230) -> dec.2026-11-02.who-may-see-and-change-a-playbook; it changes obj-lb-playbook.c.may-see and the s.draft / s.archived rows.
- q.obj-lb-playbook-server-keeps-todays-details (two-way, pm:231) -> dec.2026-11-02.who-may-see-and-change-a-playbook; its blocks list holds my 13 rules. The clause writer's rules need it too.

New rules, decided under row 224 (dec.2026-10-27.pm-is-the-reference, delegated, step: recommended), each with its own answered question:
- obj-lb-playbook.lb-playbook-on-clause-change.r.a-gone-playbook-is-not-stamped (q.obj-lb-playbook-stamp-when-playbook-gone)
- obj-lb-playbook.lb-playbook-restore-version.r.an-edit-to-a-removed-clause-is-refused (q.obj-lb-playbook-edit-of-a-removed-clause)
- obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook (q.obj-lb-playbook-new-playbook-hidden-for-non-legal)

For front-pages:
- add the rules above to their decisions' changes; r2.12: the decision page and the question now both say Saumya Pandey (delegated).
- K43 on decisions/dec.2026-11-02.who-may-see-and-change-a-playbook.md:30 ("231 says that and lists 2") is on your page.
- obj-lb-playbook.r.who-may-see-a-playbook quotes pm:230; please list it in dec.2026-11-02.who-may-see-and-change-a-playbook changes.

For the journey writer:
- journeys.md:94 (the stamp after a real delete shows no error): that is the decided rule
  obj-lb-playbook.lb-playbook-on-clause-change.r.a-gone-playbook-is-not-stamped, not proved today. Say the step tests the target.
- Ben steps 17-18: an editor sees the draft and the archived playbook (pm:230); on an archived one the sheet is read only.
- Nora step 3: New Playbook is not shown to a Non-Legal person (obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook); she may still call it directly and be refused.
- Ana step 23: hold the pointer on the Deleted message to keep Undo open after 6 seconds.

New findings: f.playbook-save-over-a-removed-clause.

## Round 7 (review round 3, prd-work/review/playbooks-round-3.md; pm:answers.md:233-234)

Fixed: r3.01, r3.02, r3.04, r3.05, r3.06, r3.07, r3.08, r3.11, r3.12 (my duplicate page; the screens row is the clause writer's).

New rules and decisions (for front-pages `changes`):
- obj-lb-playbook.c.may-see and obj-lb-playbook.r.who-may-see-a-playbook now carry pm:233; new answered
  q.obj-lb-playbook-editor-sees-it-in-every-state (one-way) -> dec.2026-11-02.who-may-see-and-change-a-playbook.
- obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed and
  obj-lb-playbook.edit-description.r.an-archived-description-is-read-only -> dec.2026-11-02.playbook-delete-and-archive
  (q.obj-lb-playbook-archived-name-is-read-only, answered on 00-about, pm:234).
- obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused -> dec.2026-10-27.pm-is-the-reference,
  row 224 (q.obj-lb-playbook-save-after-a-real-delete).
- obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run -> dec.2026-10-27.pm-is-the-reference,
  row 224 (q.obj-lb-playbook-clone-on-an-unpublished-draft).

For the clause writer: screens row screen.playbook-artifact.clone should say Clone is not offered to a
non-owner while the playbook was never published (r3.12); the rename and title rows should say an
archived playbook offers no rename (pm:234).

For the journey writer (r3.04): Ben, as an editor, sees "Vendor MSA" in every state, published too,
even when Ana publishes it Restricted to Nora and not to Ben (pm:233); the audience only adds viewers.
Ben steps that read a published v1 hold. On an archived playbook Ben's title and description are read
only as well as the clauses (pm:234).

New findings: f.playbook-import-older-copy-when-asked, f.playbook-save-after-delete-writes-an-orphan-clause,
f.playbook-archived-name-editable.

## Round 8 (merge with main: K77, K78, K24, K62)

K78 home features, one per action. Front-pages: please define each as a row marked `in` in section 2
of its feature page, with exactly these ids:

| action | feature scope row |
|---|---|
| obj-lb-playbook.lb-playbook-archive-delete | feat.playbooks-archive-and-delete.scope.archive-delete |
| obj-lb-playbook.lb-playbook-archive-archive | feat.playbooks-archive-and-delete.scope.archive-archive |
| obj-lb-playbook.lb-playbook-archive-unarchive | feat.playbooks-archive-and-delete.scope.archive-unarchive |
| obj-lb-playbook.lb-playbook-duplicate | feat.playbooks-archive-and-delete.scope.duplicate |
| obj-lb-playbook.change-owner | feat.playbooks-archive-and-delete.scope.change-owner |
| obj-lb-playbook.create | feat.playbooks-build.scope.create |
| obj-lb-playbook.rename | feat.playbooks-build.scope.rename |
| obj-lb-playbook.edit-description | feat.playbooks-build.scope.edit-description |
| obj-lb-playbook.lb-playbook-import-from-eb | feat.playbooks-build.scope.import-from-eb |
| obj-lb-playbook.lb-playbook-on-clause-change | feat.playbooks-build.scope.on-clause-change |
| obj-lb-playbook.save-chat-id | feat.playbooks-build.scope.save-chat-id |
| obj-lb-playbook.set-audience | feat.playbooks-publish.scope.set-audience |
| obj-lb-playbook.set-link-name | feat.playbooks-publish.scope.set-link-name |
| obj-lb-playbook.lb-playbook-restore-version | feat.playbooks-publish.scope.restore-version |

K77: every one of my 14 pages now has `<action>.k.empty-input` and `<action>.k.deleted-link`, each
pointing at a rule already in the book (or an n/a reason). No new question was needed.

K24: no line on my pages fails (the upgrade dropped line numbers; every quote still matches).
K62: the one K62 item (`by`) is between obj-lb-playbook-version.f.by (clause writer) and part-7's
obj-lb-document-version.f.by; not on my pages. Clause writer: match the `holds ids of` text, or add a
conflict row naming the field.
