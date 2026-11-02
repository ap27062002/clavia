# Notes: playbooks-thing-writer (wave 1, 2026-11-02)

Pages written (handed to the folder owners for wave 2):
- prd/part-2-playbooks/obj-lb-playbook/00-about.md -> playbooks-writer
- prd/part-2-playbooks/obj-lb-playbook-clause/00-about.md -> playbooks-clause-writer
- prd/part-2-playbooks/obj-lb-playbook-version/00-about.md -> playbooks-clause-writer
- prd/part-2-playbooks/e-playbook/00-about.md -> playbooks-clause-writer

`build.py prd` was run, so prd/generated/* and prd/00-contents.md changed. The integrator runs it again.

## 1. Rule ids my link rows name on other pages (create them with these ids)

| rule id | owner | what it must say | answer word my cell gives (K53) |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | playbooks-writer | a real delete removes every clause row and every version row, then the playbook row | cascade, on obj-lb-playbook-clause.l.playbook and obj-lb-playbook-version.l.playbook. The ripple rows on the delete page must say cascade too |
| obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | playbooks-writer | archiving changes only `status`; clauses and versions stay | keep, on the same two links. Ripple rows on the archive page: keep |
| obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries | playbooks-writer | the copy writes name, description, status draft, version 1, updated_at, applies_to (live:playbook.duplicate.v2.ts:417-425); it does not carry audience, shared_with, unique_name, source_eb_*; owner and last editor become the caller (platform stamp); old `owner` is not written | clear, on obj-lb-playbook.l.owner, .l.last-editor, .l.shared-with, .l.old-member-owner, .l.source-eb-playbook, .l.source-eb-artifact |
| obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause | playbooks-clause-writer | removing a clause leaves every version snapshot as it was; restoring that version writes the clause again under the same key | keep, on obj-lb-playbook-version.l.snapshot-clauses. Ripple row on remove.md: keep |
| conv.deleted-link.r.a-deleted-link-reads-as-deleted | playbooks-clause-writer (wave 3) | the PM's whole-app rule (pm:answers.md:203) | keep, on obj-lb-playbook.l.owner, .l.last-editor, .l.shared-with, obj-lb-playbook-version.l.author |

`obj-lb-playbook-clause.remove` must have `verb: delete` (my actions table puts it on the delete row).

## 2. Verbs my actions tables fix (K12 matches them)

obj-lb-playbook: create = create and lb-playbook-import-from-eb (each needs its own started_from);
update = lb-playbook-on-clause-change only; delete = lb-playbook-archive-delete; archive =
lb-playbook-archive-archive; restore = lb-playbook-archive-unarchive and lb-playbook-restore-version;
copy = lb-playbook-duplicate. **Domain verb** (`verb: domain`): rename, edit-description,
set-audience, set-link-name, change-owner, save-chat-id. set-audience and set-link-name share the
Publish button, so they cannot both sit on `update`.

obj-lb-playbook-clause: add = create, edit = update, remove = delete; reorder and rename-section =
domain.

obj-lb-playbook-version: lb-playbook-publish = domain (the inventory says `send`, not a book verb).

## 3. Ids I need from others (named, not yet defined)

- Decisions (front-pages, wave 3): dec.2026-10-31.playbook-publish-follows-chargepoint,
  dec.2026-11-02.who-may-see-and-change-a-playbook, dec.2026-11-02.playbook-stored-shape,
  dec.2026-11-02.playbook-versions-and-history, and **one new one**:
  `dec.2026-11-02.playbook-new-controls-place` (two-way, decided_by: project owner lead call
  2026-11-02; step: recommended; answers q.obj-lb-playbook-new-controls-place: Change owner and
  Restore version sit in the playbook's title menu). The plan's §7.2 has no page for it.
- Features (front-pages): feat.playbooks-list, feat.playbooks-build, feat.playbooks-publish,
  feat.playbooks-archive-and-delete.
- Kinds (playbooks-writer): kind.playbook-history.published, .deleted, .restored, .owner-changed.
- The `live` alias row in prd/README.md (front-pages). Until then K24 lists 49 `live:` quotes. I
  checked every one of them by script against prd-work/spec/live-2026-11-02: all match.
- Every action page id in section 2.
- q.obj-lb-playbook-new-controls-place blocks obj-lb-playbook.change-owner and
  obj-lb-playbook.lb-playbook-restore-version, so K23 passes once those pages exist.

## 4. What I dropped or changed from the plan

- The plan's two "keep today's checks" questions are not written (lead: dropped).
  q.obj-lb-playbook-server-refuses-non-editor-writes carries it; the rule
  obj-lb-playbook.r.every-write-checks-the-editor says today's checks move into the automations.
- q.obj-lb-playbook-new-controls-place is written as answered (lead's call), not open.
- I did not use actor.direct-api-caller (it does not exist yet). The examples say "calls the server
  directly" in words. front-pages may still add the actor.
- `owner` (playbook) and `by` (version) are marked personal: yes, to match
  obj-lb-document-version.f.by (K62). Their link `to` text is the same as that page's.
- Quotes in the scope file with `\"` inside cannot pass K24 (a quote may hold no `"`). I quoted a
  part of each line with no double quote. Several scope line numbers were off by one (for example
  live:clavia.read_playbooks.v7.ts audience filter is line 64, not 63).

## 5. New questions I added (open)

| id | door | recommended | why |
|---|---|---|---|
| q.obj-lb-playbook-publish-from-archived | one-way (people part way through: reviews start using it) | as today: publish puts an archived playbook live again | the Publish button shows on an archived playbook (fe:clavia/artifact/viewers/PlaybookArtifact.tsx:457) and publish v3 never reads `status` |
| q.obj-lb-playbook-chat-id-when-copied-or-gone | two-way | a copy starts with no chat id; a deleted chat leaves the id, the screen shows the deleted state, the next first turn stores a new id | the decided `chat_id` link needs a delete and a copy answer |
| q.obj-lb-playbook-history-kept-for | one-way (law, privacy) | for ever, as a request's activity thread | the four decided history rows have no keeping period |

## 6. Findings for the findings owner (new, not in the plan's §14)

- **f.playbook-list-clause-count-undercounts-past-300**: the list's Clauses column reads all listed
  playbooks' clauses in one read capped at 300 rows and ignores the `complete` flag
  (fe:data/playbooks.ts:298 vs fe:clavia/playbooks/PlaybooksListScreen.tsx:114). Past 300 clause
  rows the counts are short and shown as true.
- **f.playbook-import-deletes-cited-clauses**: the import deletes clause rows the agent's copy no
  longer holds (live:playbook.import_from_eb.v3.ts:571) with no check for a contract review that
  cites them. Restore keeps cited clauses (live:playbook.restore_version.v2.ts:6). The import page's
  ripple row on obj-lb-contract-review-clause.l.playbook-clause must say this.
- **f.playbook-publish-ignores-status**: an archived playbook can be published straight back to live
  (see q.obj-lb-playbook-publish-from-archived).
- Past 200 playbooks the list, past 300 clauses the sheet, and past 100 versions the Versions list
  show the first rows and say nothing.
- Today a person the platform cannot name shows as "Unknown user" (fe:data/users.ts:66). The PM's
  rule wants a plain deleted state. Every person cell on part-2 screens is a gap until it does.

## 7. Notes for wave 2 writers

- The newer-wins check for the import is in the browser, not in the automation:
  fe:clavia/playbooks/PlaybookAgentThread.tsx:370 compares the reply's time with our `updated_at`.
- The import also writes our row itself first (tag `source_eb_playbook_id`, name, description):
  fe:clavia/playbooks/PlaybookAgentThread.tsx:380.
- Import v3 still has a `has_versions` step, but `versionOut` is never filled, so no
  version is written (live:playbook.import_from_eb.v3.ts:459, the "No version snapshot (LB-209)" lines).
- The publish automation updates the playbook with `recordId: playbook_key`
  (live:playbook.publish.v3.ts:490), while fe:data/playbooks.ts:16 says a new playbook's record id is
  not its key. If the platform does not read the primary key there, publishing a hand-made playbook
  fails at its last step. Worth one proof on the publish page.
- Restore v2 sets `status` draft only when nothing was ever published (`set_draft`,
  live:playbook.restore_version.v2.ts:300); it does not leave an archived playbook archived. Check
  this on the restore-version page.
- The Versions menu is the owner's alone; others use the switcher at 2+ versions; the link page has
  no switcher (fe:clavia/artifact/viewers/PlaybookArtifact.tsx:341, :373).
- `pm:answers.md:94` says an Admin "sees every playbook". I read it as every playbook, drafts too,
  as the words say. The reviewer should check that reading.
