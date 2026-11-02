# Notes: playbooks-front-pages (wave 3, 2026-11-02)

## Pages written
- prd/part-2-playbooks/feature-playbooks-list.md, feature-playbooks-build.md, feature-playbooks-publish.md, feature-playbooks-archive-and-delete.md (all `depth: full`).
- prd/part-0-front/features.md: 4 feature rows; q.playbook-depth (answered, pm:answers.md:192); the empty-parts line now says part-2 holds pages; 12 not-written rows removed (4 things, 8 actions); e-artifact-detail and obj-lb-contract.lb-playbook-match-contract reworded; 3 new rows (chargepoint-legal-playbook-final, ms-addin-contract-review, ms-addin-contract-review.playbook-analyse-document).
- prd/part-0-front/glossary.md: 13 new words. actors.md: one Playbooks sentence on lawyer, legal-admin, requester, clavia. overview.md: 4 feature rows, and the out list and last line no longer say Playbooks is empty.
- prd/README.md: the `live` alias row, and one line saying it is code.
- Decisions: 7 new, 2 existing filled (see the report's counts).
- prd-work/findings.md: 29 rows appended under "## 2026-11-02 Playbooks scope".

## Choices I made
- q.playbook-two-way-delegated is NOT on features.md. The router said the playbooks writer defines it on obj-lb-playbook/00-about.md.
- dec.2026-11-02.playbook-new-controls-place: decided_by Saumya Pandey (delegated in chat 2026-11-02); step: recommended, quoting pm:answers.md:224. The question block on 00-about.md still says "project owner lead call"; its owner may want to match.
- dec.2026-10-27.pm-is-the-reference: not changed. The plan does not ask for it, and its own page says a floor decision keeps `changes` empty.
- No actor.direct-api-caller row: no who-may example uses it, so K27 would block.
- No targets: the four feature pages say "None". f.playbook-no-targets asks for them.
- `changes` holds every rule that names the decision, plus the rows K57 and K68 asked for (link, ripple, history, screen text rows that name those rules).

## Left open
- dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat has empty `changes` (R16; D2 under --done). Every rule now names the newer decision. A person should say whether to mark it replaced (f.playbook-sharing-decision-carries-no-row).
- R17 lists 3 rules that sit in two decisions' changes (they wait on a question the other decision answers). Report only.

## Second pass (router, 2026-11-02, rows 225-227 and the new inventory)
- dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat: a note on top marks it old and points to dec.2026-10-31.playbook-publish-follows-chargepoint, quoting pm:answers.md:227. Status stays `agreed`, the shape dec.2026-10-28.intake-documents-out already uses. check.py reads no status as "replaced" for a decision. D2 and R16 skip only `reference:`. So `changes` stays empty, and D2 under --done still lists it (f.decision-has-no-replaced-shape, a skill gap).
- q.dec-playbook-sharing-follows-the-enterprise-chat-replaced: an answered block on features.md, so D3 finds row 227.
- Row 225: obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy is now in who-may-see's changes, and q.obj-lb-playbook-non-legal-clone is in its answers. Row 226: obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only is now in delete-and-archive's changes, and q.obj-lb-playbook-clause-archived-is-read-only is in its answers. The import-for-any-editor rule is now in publish-follows-chargepoint's changes.
- New inventory: not-written rows for chargepoint-document-text and e-asset. INV3 obj-lb-request.l.? (thread_ref.message_id -> service-hub-message) is part 4's, so it is a finding only (f.request-thread-ref-has-no-link-row).
- New findings: f.part-4-owes-three-stories (J3), f.no-main-flow-story-crosses-every-part (J7), f.part-7-has-no-review-start-or-pin, f.playbook-thread-describes-nothing-drawn.

## Third pass (router, review r1.15 and rows 228-229)
- Repointed 4 link rows. On each, only the `to` and the end-of-life cells changed, copied from part 2's ripple rows:
  - chat-thread.l.playbook (part-1): to obj-lb-playbook; deleted `keep conv.deleted-link.r.a-deleted-link-reads-as-deleted`; archived `keep obj-lb-playbook.r.editors-are-the-owner-and-chat-openers`.
  - canvas.l.playbook (part-1): to obj-lb-playbook; deleted unchanged (`keep canvas.r.the-frame-never-checks-what-it-points-at`); archived `keep obj-lb-playbook.r.who-may-see-a-playbook`.
  - legal-request.l.playbook (part-4): to obj-lb-playbook; deleted `keep conv.deleted-link.r.a-deleted-link-reads-as-deleted`; archived `keep obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions`.
  - obj-lb-contract-review-clause.l.playbook-clause (part-7): to obj-lb-playbook-clause; deleted `keep obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too`. Archived stays n/a, because a clause has no archive action.
- Merged and copied cells, and every other cell, are as they were. Some of their n/a reasons still say "part-2 is not written". Their owners should reword them.
- These four link rows are now in the `changes` of the decisions whose rules they name (K68).
- Rows 228 and 229, and the archived read-only rule, are in their decisions. The writers' latest findings are in findings.md.

## Fourth pass (review round 2, rows 230-232)
- r2.02: actors.md requester row now says a Non-Legal person may view and download, and may not clone (pm:answers.md:225).
- r2.06, decision side: dec.2026-11-02.who-may-see-and-change-a-playbook answers q.obj-lb-playbook-server-keeps-todays-details (231) and q.obj-lb-playbook-editor-sees-the-draft (230). Its reason quotes both. Its Why says row 200 decides who checks, and row 231 decides the details.
- Row 232: q.obj-lb-playbook-version-publish-no-clauses and lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused are in dec.2026-11-02.playbook-versions-and-history.
- r2.17: written as f.part-1-one-conversation-per-playbook-handle (part 1's owner). r2.12: written as f.new-controls-place-names-two-deciders (the question block is the playbooks-writer's).

## Fifth pass (review round 3, rows 233-234)
- r3.03: dec.2026-10-31.playbook-publish-follows-chargepoint now says only "Publish picks the audience" still stands from the old decision. A draft is seen by its owner, editors and an Admin (rows 217, 230), an editor sees every state (233), and only Legal may clone (225).
- The old sharing decision's top note now says its Clone and draft-privacy parts are replaced too (rows 225, 230). Its "Why changes is empty" line now matches. Its history text is not rewritten.
- Row 233: the answer went into who-may-see's `answers`. The rule obj-lb-playbook.r.who-may-see-a-playbook went into its `changes`, plus 3 rows that K68 then asked for.
- Row 234: the answer went into delete-and-archive's `answers`. The rename and edit-description archived rules went into its `changes`.

## Sixth pass (K78, home feature rows)
- Each of the 20 action pages names `feature: feat.<page>.scope.<action>`. Each id is now an `in` row on its feature page.
- Ten rows were renamed in place, because they already said the same thing. Nothing else pointed at their old ids.
  - build: by-hand -> create, with-clavia -> import-from-eb, one-chat -> save-chat-id.
  - publish: one-dialog -> publish, audience -> set-audience, link-name -> set-link-name.
  - archive-and-delete: copy -> duplicate, archive -> archive-archive, restore-to-drafts -> archive-unarchive, delete -> archive-delete.
- Two rows already had the right id: publish restore-version and archive-and-delete change-owner.
- 8 new rows on build: rename, edit-description, on-clause-change, add, edit, remove, reorder, rename-section.
- Code sources on the new rows carry no line number, as main's source shape asks.
- feat.playbooks-list is home to no action. Its controls only read.
