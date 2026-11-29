# gap-confirmer-templates-list-unplaced

List: `todo/unplaced.json`, 6 seeded rows from `prd-work/findings`. All 6 dropped as book questions: no code is clearly wrong against them. Nothing added, nothing unplaced.

## Book work

- **Clone dialog's refused state has no rule** (seed:legal-template-r-a-dialog-while, F-2026-11-29-958905). `legal-template.r.a-dialog-while-its-call-runs` says "keep it open with its message when the call is refused", but `legal-template.clone` names no refusal a Clone can reach (not allowed, template deleted, never published for a non-owner) and no words for it. Write the refusals and their messages on `legal-template/clone.md`. Related, the same finding file: F-2026-11-29-231417, `legal-template.clone.k.deleted-link` points at `legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends`, whose sentence leaves out clone.
- **Wrong speed target** (seed:screen-template-clone-dialog-k-speed, F-2026-11-29-798128). `prd/screens/part-3-templates.md` row `screen.template-clone-dialog.k.speed | speed | target.templates-library-load` names feat.templates-library's target. It should probably be `target.templates-list-load` (dec.2026-11-29.templates-list-load-and-cost).
- **No longest name** (seed:legal-template-f-title-has-no, F-2026-11-29-966497). `legal-template.f.title` gives no longest length, so no proof can test the limit. A PM question is needed: how long may a template name be, and what does the screen do past it?
- **legal-comment fields table misses columns other parts store** (the 3 seed:f-legal-comment-page-lists-no-* rows, one finding, part-4-requests/legal-comment/00-about.md). Its fields table, links and "Points at me" should name `playbookId`, `playbookClauseId` (dec.2026-11-02.playbook-comments-are-legal-comments) and the template id (dec.2026-11-29.template-threads-are-legal-comment-rows), with part-2 and part-3 as the owning pages. This belongs to part-4-requests' book work.

## Seen on the way (other rows, not mine)

- The Templates list row ⋯ has `Duplicate`, not Clone: `app:src/clavia/templates/TemplatesListScreen.tsx "{ label: 'Duplicate', onSelect: (row) => duplicate(row.id) }"`. It copies in the browser with no dialog, names the copy "<name> copy" (`templateStore.ts "name: \`${src.name} copy\`,"`), not "<name> (copy)", and keeps the original's owner (it spreads `structuredClone(src)` and sets no owner). The book's Clone is `ours: no-code-yet`, so this belongs to the `missing-action:legal-template.clone` confirmer. That confirmer should also judge whether Duplicate is stale code or an early Clone that breaks `legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner` (the owner is kept) and `the-name-starts-as-a-copy`.
