# playbooks-planner

Job: plan `part-2-playbooks` (Way 3, one whole part). Wrote two files only:
`prd-work/plan-playbooks.md` and this one. Nothing in `prd/` was written.

## 1. Checked, not taken on trust

| claim | verdict | evidence |
|---|---|---|
| the inventory has 9 playbook automation actions | true, counted as 7 on obj-lb-playbook + 1 on obj-lb-playbook-version + obj-lb-contract.lb-playbook-match-contract (part-7's) | `prd-work/inventory-2026-11-02/inventory.json` actions |
| only 6 playbook screen controls are in the inventory | true | screen.playbook-chat-gate.clone, screen.playbooks-list-screen.delete, .duplicate, screen.publish-playbook-dialog.publish-changes-publish, screen.share-playbook-dialog.copy-link, screen.url-field.copied-copy-link (and screen.playbook-picker.run-2, which is part-4/7's) |
| archive-archive, archive-unarchive, import-from-eb, on-clause-change, restore-version have no inventory start | true | inventory `gaps.actions_with_no_start` |
| Restore to drafts and the import are started by code today | true | `fe:clavia/artifact/viewers/PlaybookArtifact.tsx:367`, `fe:clavia/playbooks/PlaybookAgentThread.tsx:386` |
| INV1 skips a marked page only when the inventory lacks the action or lists no start | true | `.claude/skills/write-prd/book/scripts/check.py` `no_code_yet_actions` and `inv1` |
| INV1 already fails book-wide | true: 34 items; INV4: 4 (chargepoint-document-text, chargepoint-legal-playbook-final, e-asset, ms-addin-contract-review) | `check.py prd --inventory prd-work/inventory-2026-11-02/inventory.json --only INV1,INV2,INV4,K44`, run 2026-11-02 |
| the book has no `verb: read` page | true | `grep -rln "^verb: read" prd` finds none |
| no conventions page for a deleted linked thing exists | true | `prd/conventions/` holds money.md and not-built-yet.md |
| Harshal's q.playbook-* questions have no block in the book | true | `grep -rl "id: q.playbook-" prd` finds none |
| q.canvas-escape-is-playbook-only is already on part-1 | true | `prd/part-1-chat/canvas/00-about.md` |
| part-1 defines screen.playbooks-list-screen.open-playbook and the screen.canvas.* playbook header ids | true | `prd/screens/part-1-chat.md:377-400` |
| the code has a declared Section shape | false | `app/src/data/playbooks.ts` declares PlaybookRow, PlaybookClauseRow, PlaybookVersionRow only |

## 2. Doubts for the lead

1. **INV1 will list unarchive and import.** Marking them `ours: no-code-yet` would pass INV1 and be
   false. The plan leaves them unmarked. The real fix is the reader (it misses a `run:` menu handler
   and a hook call). Skill issue for `unify-apps/product-book`.
2. **K75 vs the brief's choice.** Pages marked `ours: no-code-yet` for writes the browser does today
   cannot hold today's behaviour. The plan puts it on the thing page as one `today` rule per thing,
   and adds two two-way questions on keeping today's checks. The lead may drop the two questions.
3. **Section is a field, not a folder.** Split leg 1 holds; the `chat-turn` precedent would give a
   folder. Chosen field because a section has no row, no id and no code shape.
4. **The publish history row is not an action.** The brief listed it as one. A history row is
   written by the action that writes it; it sits in `writes_history` on publish, with a kind on
   `kinds-playbook-history.md`.
5. **Two PM answers read together.** Harshal: the list row menu holds Copy Link and Download only.
   Saumya: one name "<name> copy", "from the list and from Clone alike". Read as no conflict; the
   reviewer should check.
6. **dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat is out of date** against Harshal's
   own answers of the same day (editors besides the owner; the server enforces). A new decision
   covers his 7 answers; the old one gets a pointer.
7. **The 10-31 sharing request** said only the owner may see versions
   (`pm:request-2026-10-31-playbook-sharing.md:19`). Saumya's 11-02 answer row says every version, as
   today (`pm:answers.md:196`). The plan follows the answer row.
8. **History rows have no store.** Four are decided; none has a table. Left as the developers' call,
   the way `pm:answers.md:65` left a store to the data layer.

## 3. Ids needed from others

- part-4, part-7, part-1 owners: repoint `legal-request.l.playbook`,
  `obj-lb-contract-review-clause.l.playbook-clause`, `canvas.l.playbook`, `chat-thread.l.playbook`
  to the part-2 things. Default: the integrator, in this run's change note.
- the backend: the six live automation exports and the live clause object, saved into
  `backend/entities/`.
- `q.playbook-list-row-menu-prototype` (cited by commit 465a8ec7): not in `pm/answers.md`.

## 4. Could not do

- Could not read `clavia_agent` (no export) or the deployed `import_from_eb` v2 (not in the repo).
