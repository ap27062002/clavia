# tpl-thing-writer (wave 1, Templates book run, 2026-11-27)

Wrote the five thing pages of plan-templates.md §2, §3 and §12.1, and this file. Nothing else.

| page | rules (decided / unknown) | examples | questions (open / answered) | fields | conditions | links | history rows |
|---|---|---|---|---|---|---|---|
| prd/part-3-templates/legal-template/00-about.md (rewritten) | 64 (62 / 2) | 66 | 13 (8 open / 5 answered: 4 old + q.legal-template-where-the-contract-types-live) | 22 (4 removed) | 13 | 4 | 17 |
| prd/part-3-templates/legal-template-version/00-about.md (new) | 5 (3 / 2) | 5 | 4 open | 7 | 1 | 2 | 1 (none) |
| prd/part-3-templates/legal-template-field/00-about.md (new) | 11 (9 / 2) | 11 | 3 open | 4 (1 removed) | 0 | 1 | 1 (none) |
| prd/part-3-templates/legal-template-suggestion/00-about.md (new) | 7 (5 / 2) | 7 | 3 open | 8 | 0 | 3 | 1 (none) |
| prd/part-3-templates/legal-template-comment/00-about.md (new) | 6 (5 / 1) | 6 | 2 open | 7 | 0 | 3 | 1 (none) |

Every id of plan §16.1 for these five pages is defined (91 + 3 + 10 + 5 + 5, checked by script), and
every §2.2 id. No `today` rule. No plan id renamed; `old_ids: []` on all five (no rename here).

## 1. Check state (`check.py prd --changed <the five pages>`)
Every blocking line left is a forward reference or another owner's file:
- K03 (81): ids waves 2–3 define (action pages, feat.*, kind.legal-template-activity.*, conv.template-drafting.*,
  decisions, legal-request/legal-document cross-part rules, q.legal-template-delete-is-for-good) plus the
  rule ids requested in §2 below.
- K08 (4): rules naming the wave-3 decisions. K08b (11): end-of-life cells naming ids not yet defined.
- K12 (2): legal-template.create and legal-template.reclaim-as-version still have live files: tpl-library-writer
  marks create.md removed and renames reclaim-as-version.
- K54 (1): chat-thread.remove~legal-template.l.conversation (see §3). K59 (1): open-in-editor's writes_history.
- K65 cleared once the four new thing ids existed.

## 2. Requests to other owners: define these ids exactly (my link and history rows name them)

**tpl-library-writer**
- legal-template/archive.md: rule `legal-template.archive.r.archive-keeps-versions-comments-and-activity` (keep).
  Ripple rows `legal-template.archive~legal-template-version.l.template`, `~legal-template-field.l.template`,
  `~legal-template-suggestion.l.template`, `~legal-template-comment.l.template`, all `keep` that rule (K53).
- legal-template/delete.md: ripple rows on the same four links, all `unknown q.legal-template-delete-is-for-good` (K53).
- legal-template/clone.md: rules `legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner` and
  `legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing` (say in it that the copy has
  no conversation: one share list is the chat share). Copy ripple rows: `legal-template.clone~legal-template.l.owner`
  (clear, first rule), `~legal-template.l.shared-with` and `~legal-template.l.conversation` (clear, second rule).
- legal-template-field/delete.md: ripple `legal-template-field.delete~legal-template-suggestion.l.field`,
  `unknown q.legal-template-suggestion-whose-text-or-field-is-gone` (K53/K54).
- writes_history (K59), one entry per action in my history rows: describe/upload/extract → legal-template.history.created;
  legal-template-version.publish → .published; archive → .archived; restore → .restored; restore-a-version →
  .version-restored; set-detail and legal-template-suggestion.accept → .detail-changed; legal-template-field.add →
  .field-added; .rename → .field-renamed; .delete and .delete-placeholder → .field-deleted; set-placeholder-style →
  .placeholder-style-changed; open-in-editor → .opened-in-word; make-a-draft → .draft-made; clone → .cloned.
- Part-way state `legal-template.s.open-in-word` exists for part-way rows (publish, archive, delete,
  restore-a-version, update while Word has the file; q.legal-template-publish-while-open-in-word and
  q.legal-template-archive-while-open-in-word). No reach row forces them.
- Cite `legal-template.r.what-undo-takes-back` (unknown) from every Undo rule; `legal-template.c.may-manage` is the
  owner-or-Legal-Admin test for publish, archive, restore, delete, restore-a-version, status cell, list share.
- `legal-template-field.r.how-field-names-are-compared` (unknown) is the home of a rename to a taken name.

**tpl-clavia-writer**: describe/upload/extract → writes_history `legal-template.history.created`; cite
`legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1`, `.r.the-chat-a-template-was-made-in-is-its-conversation`,
`.r.every-change-goes-into-the-draft`, `legal-template-field.r.an-example-is-never-a-deal-value` (unknown, privacy).

**tpl-review-writer**: legal-template-suggestion.create → writes_history `legal-template.history.change-suggested`;
.accept → `.change-accepted` (and `.detail-changed` for a detail); .reject → `.change-rejected`;
legal-template-comment.add → `.commented`. Comment delete keeps `legal-template-comment.delete.r.who-may`
(my condition note names it).

**K109 will ask** (who-may rules name these fields in `uses`): every create/update/copy action of legal-template
(describe, upload, extract, update, set-detail, set-placeholder-style, restore-a-version, share,
reclaim-into-the-draft, take-a-new-version-from-a-file, edit-with-chat, rework-with-chat, clone) for one rule naming
`legal-template.f.owner` and one naming `legal-template.f.shared-with` (add, replace or leave alone);
legal-template-suggestion.create/.accept/.reject for `legal-template-suggestion.f.author`;
legal-template-comment.add/.reply/.resolve/.reopen for `legal-template-comment.f.author`.

**tpl-front-pages**: the Q4(c) decision has no fixed id in the plan; my pages name
`dec.2026-11-26.clavia-offers-the-template-that-fits` (answers q.legal-template-request-type-picks-nothing again,
quoting "Submit with AI, upload both should both be able to understand the type" and "Yes, that's it"). Please
make it with that id, or tell the integrator to rename. `dec.2026-11-26.contract-types-stay-in-part-6` answers
q.legal-template-where-the-contract-types-live (new, answered, on legal-template/00-about.md). Add to `changes:`:
owner-or-legal-admin-publishes → legal-template.r.three-statuses; word-edits-go-into-the-draft →
legal-template.r.every-change-goes-into-the-draft, legal-template.r.wording-changes-in-clavia-and-in-word,
legal-template.f.version, q.legal-template-storage-versions, q.legal-template-storage-folder;
template-comments-live-in-part-3 → legal-template-comment (page).

**Part-1 owner (chat-thread/remove.md, not in tpl-chat-crosspart's list)**: ripple row
`chat-thread.remove~legal-template.l.conversation`, `unknown q.legal-template-the-conversation-is-deleted` (K54).

**Integrator (change note)**: ids added beyond the plan: legal-template.c.may-manage, .s.open-in-word,
.r.a-status-change-and-last-updated, .r.what-undo-takes-back, .history.* (17), .keep.until-deleted,
.conflict.the-draft-made-line-keeps-a-counterparty, q.legal-template-who-sees-an-archived-template,
q.legal-template-does-a-status-change-move-last-updated, q.legal-template-wording-is-kept-as,
q.legal-template-where-the-contract-types-live; legal-template-version.f.template, .f.details, .l.published-by,
.c.is-the-last-published, .r.a-version-never-changes, .r.version-numbers-are-never-reused,
.r.how-many-versions-the-list-reads, .history.none, .keep.with-its-template, q.legal-template-what-a-version-holds;
legal-template-field.f.from, .r.one-field-per-name, .r.how-field-names-are-compared,
.r.how-many-places-a-field-is-used, .r.an-example-is-never-a-deal-value, .history.none, .keep.with-its-template,
q.legal-template-field-names-match-how, q.legal-template-field-example-is-never-a-deal-value;
legal-template-suggestion.f.template, .f.state, .l.field, .r.a-suggestion-whose-text-or-field-is-gone,
.r.the-author-takes-it-back, .history.none, .keep.with-its-template,
q.legal-template-suggestion-whose-text-or-field-is-gone, q.legal-template-suggestion-the-author-takes-it-back;
legal-template-comment.f.template, .f.anchor, .f.made-on, .f.state, .l.reply-author,
.r.an-archived-templates-threads-are-read-only, .history.none, .keep.with-its-template,
.conflict.two-homes-for-comments, q.legal-template-comment-on-an-archived-template; every `.x.` example.
Gone from legal-template/00-about.md (the note listed them "as they change"): legal-template.history.none and
legal-template.keep.for-ever (replaced by the 17 history rows and legal-template.keep.until-deleted).

## 3. New questions I opened (not in plan §7.2)
- q.legal-template-who-sees-an-archived-template (one-way, permissions, edge): §3.2 says who sees a draft and a
  published template, not an archived one.
- q.legal-template-wording-is-kept-as (one-way, stored data, main): the wording is laid out as its Word file
  (numbering, bold, tables), and `blocks` holds plain paragraphs.
- q.legal-template-what-a-version-holds (one-way, main): does a version keep the name and details too, so a
  change after Publish waits in the draft, and the name check at Publish means something?
- q.legal-template-field-example-is-never-a-deal-value (one-way, privacy, main): "e.g. Northwind Ltd" may be a
  real counterparty read from an uploaded signed contract.
- q.legal-template-does-a-status-change-move-last-updated, q.legal-template-field-names-match-how,
  q.legal-template-suggestion-whose-text-or-field-is-gone, q.legal-template-suggestion-the-author-takes-it-back,
  q.legal-template-comment-on-an-archived-template (two-way, edge).
- Conflict: the draft-made Activity line keeps a counterparty, which may be a person (privacy) →
  q.legal-template-activity-store-and-keep.

## 4. Could not do, or did differently
- **K47 and request tables.** A `pm:` quote found only on table rows of the request fails K47 (it reads a table row
  as a PM answer row). Many request facts live only in tables (§2.1 fields, §2.4 statuses and refusal messages,
  §3.2 roles, B1.7, §14 messages). Rows state those facts in words and quote the nearest non-table line of the
  request instead. Action writers quoting §14 messages will meet the same trap. Skill note: K47 should accept a
  request file's own table rows (the file has `who:` and `date:`).
- **Quotes with double quotes** cannot be quoted (the source regex stops at `"`); messages are quoted without
  their quote marks.
- legal-template-field.l.template is kept (plan id) though a field stores no id: its `stored at` names the parent
  row, so the template's delete and archive still answer for it.
- The old q.legal-template-request-type-picks-nothing had two `answer:` lines; now one.
