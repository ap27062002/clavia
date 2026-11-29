# Gap review, round 1

Sample: `review/sample-round-1.json`. Rows in the sample: 36. Rows checked: 36. Rows upheld: 36. Rows refuted: 0.

Reviewer: fresh agent, confirmed or dropped no row of this scan. Target book: prd. As-built book: none. No `slices.md` in prd, so each slice was checked as `slice.<thing>-<action>` of its book id; all 36 match, and rows of one action share one slice (publish x2, set-placeholder-style x2, delete x2, comment.add x2, update x2).

How each row was checked:
- Source: every quote was found in the current file (app/src/clavia/...). The 7 saved automations that name legal_template are each the highest saved version (_41, _3, _42, _19, _18, _6, _49) and each only searches it (`object_type: legal_template`, `numberOfRecordsToFetch: MULTIPLE`). No template comment, suggestion, version or share object exists in backend/entities/ENTITY_TYPE.
- Target: every `target_says` matches its book page and rule status (all rules `decided`, all action pages `ours: no-code-yet`). `feature` matches each action page front matter; `level` matches each rule (`edge`), blank on action rows.
- Gap: the template screens are a zustand seed list (fe:clavia/data/templateStore.ts "templates: SEED_TEMPLATES,") with no server call, and `/templates` is in HIDDEN_THIS_PHASE with ThisPhaseOnly sending it to New Chat (fe:App.tsx "return inHiddenSection(pathname) ? <Navigate to"). No second code path does any of these actions. The browser stubs for clone, delete, update, rename, field delete, download and publish are unreachable and unsaved, so `missing-action` (not `marked-not-built`) is right.
- Severity: all `normal`, and that is right. No row sends, charges, shows personal data or loses data for good; the browser delete comes back from the seed on reload.

| id | gap row id | kind | evidence (alias:path "quote") | refuted |
|---|---|---|---|---|
| g1.01 | missing-action:legal-template-field.add.r.empty-brackets-and-two-at-once | upheld | fe:clavia/templates/TemplatePage.tsx "x.fields.push({ key, label: 'New field', hint: '' })" is the only field maker (Add Field button), browser store only; no server; route hidden (fe:clavia/railNav.ts "new Set(['/templates', '/agents', '/requests', '/projects'])"). Note: "brackets are never read" is loose: fe:clavia/templates/TemplatePage.tsx "const m = /^\{\{([a-z0-9_]+)\}\}$/i.exec(part)" draws a typed {{key}} as a chip on repaint, but makes no field, so the gap stands | no |
| g1.02 | missing-action:legal-template.edit-with-chat | upheld | fe:clavia/templates/TemplatePage.tsx "navigate(`/templates/${t.id}/use`)}>": bar has Publish, Open in Word, Use Template only; no Edit with Chat; all 7 saved automations naming legal_template only search it | no |
| g1.03 | missing-action:legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Not available yet. Upload an agreement and its terms become the blanks."; no Existing answer or save exists | no |
| g1.04 | missing-action:legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat | upheld | fe:clavia/templates/TemplatePage.tsx "c.className = 'mx-chip'": one fixed chip look, no Placeholder Style, no edit mode read | no |
| g1.05 | missing-action:legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | upheld | fe:clavia/templates/TemplatePage.tsx "{t.kind}</span>": kind is plain text; no Details tab, Jurisdiction, Language or Activity | no |
| g1.06 | missing-action:legal-template-comment.delete.r.delete-thread-asks-first | upheld | fe:clavia/data/templates.ts "export interface Template {" has no comment fields; be:ENTITY_TYPE/legal_comment_11.json "A comment thread on one version of a request document" is not for templates | no |
| g1.07 | missing-action:legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all | upheld | fe:clavia/data/templates.ts "export interface Template {" has no suggestions; no accept exists | no |
| g1.08 | missing-action:legal-template-comment.resolve.r.who-may-resolve-and-reopen | upheld | fe:clavia/data/templates.ts "export interface Template {"; no Resolve/Reopen, no server check | no |
| g1.09 | missing-action:legal-template.describe | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template with Clavia is not available yet."; toast only | no |
| g1.10 | missing-action:legal-template.update.r.renaming-in-word-mode | upheld | fe:clavia/templates/TemplatePage.tsx "const toWord = () => {" downloads a .doc; the only rename is the always-open title box; no edit mode, no Name menu | no |
| g1.11 | missing-action:legal-template.clone | upheld | fe:clavia/templates/TemplatesListScreen.tsx "onSelect: (row) => duplicate(row.id) },"; fe:clavia/data/templateStore.ts "name: `${src.name} copy`" browser-only, owner kept, no dialog; route hidden so nobody starts it (missing-action, not marked-not-built) | no |
| g1.12 | missing-action:legal-template.delete | upheld | fe:clavia/data/templateStore.ts "remove: (id) => set((s) => ({ templates: s.templates.filter" browser-only, no dialog, no Undo, no stored delete; normal is right (seed comes back on reload) | no |
| g1.13 | missing-action:legal-template.open-in-editor.r.whose-marks-the-word-file-holds | upheld | fe:clavia/templates/TemplatePage.tsx "onClick={toWord}>" is a one-way .doc download; no Word file, no tracked changes | no |
| g1.14 | missing-action:legal-template-version.publish.r.one-suggestion-waiting-words | upheld | fe:clavia/templates/TemplatePage.tsx "update(t.id, { status: 'live' })": no Publish box, no suggestions, no version made | no |
| g1.15 | missing-action:legal-template.set-placeholder-style.r.an-editors-pick-goes-into-the-draft | upheld | fe:clavia/templates/TemplatePage.tsx "c.className = 'mx-chip'": no style pick, no Editors | no |
| g1.16 | missing-action:legal-template-field.rename | upheld | fe:clavia/templates/TemplatePage.tsx "x.fields.find((y) => y.key === f.key)!.label = e.target.value))}": always-open input, no pencil/Rename, Enter/Escape or Activity; browser-only and hidden | no |
| g1.17 | missing-action:legal-template-comment.reply.r.two-people-on-one-thread | upheld | fe:clavia/data/templates.ts "export interface Template {"; no threads to race on | no |
| g1.18 | missing-action:legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | upheld | fe:clavia/templates/TemplatePage.tsx "if (!t) return <Navigate to=" redirects; no server refusal, "This template has been deleted." never shown | no |
| g1.19 | missing-action:legal-template-comment.add.r.an-empty-comment-is-not-sent | upheld | fe:clavia/data/templates.ts "export interface Template {"; no comment box | no |
| g1.20 | missing-action:legal-template-version.publish.r.the-draft-as-it-stands-at-the-press | upheld | fe:clavia/templates/TemplatePage.tsx "update(t.id, { status: 'live' })": status flip only, version number unchanged, no box | no |
| g1.21 | missing-action:legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused | upheld | fe:clavia/data/templates.ts "status: 'live' \| 'draft'": no Archived status, no refusal | no |
| g1.22 | missing-action:legal-template.extract.r.a-repository-contract-deleted-after-it-was-picked | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template from a document is not available yet.": no Extract dialog, no Repository pick | no |
| g1.23 | missing-action:legal-template.update | upheld | fe:clavia/templates/TemplatePage.tsx "onChange={(e) => edit(t.id, (x) => void (x.name = e.target.value": browser store only, no saved write; legal_template only searched by automations | no |
| g1.24 | missing-action:legal-template-comment.add | upheld | fe:clavia/data/templates.ts "export interface Template {"; no Comments pane, no + Comment | no |
| g1.25 | missing-action:legal-template-comment.reopen | upheld | fe:clavia/data/templates.ts "export interface Template {"; no Reopen thread | no |
| g1.26 | missing-action:legal-template.download.r.what-a-download-holds | upheld | fe:clavia/templates/TemplatePage.tsx "a.download = `${(t.name": header .doc from the browser copy; row menu has no Download (fe:clavia/templates/TemplatesListScreen.tsx "{ label: 'Delete', onSelect: (row) => remove(row.id)") | no |
| g1.27 | missing-action:legal-template-field.delete.r.read-only-fields-stay | upheld | fe:clavia/templates/TemplatePage.tsx "onClick={() => deleteField(f.key)}" shown on every field row of any status; no read-only state, no refusal | no |
| g1.28 | missing-action:legal-template-field.delete-placeholder | upheld | fe:clavia/templates/TemplatePage.tsx "const key = c?.dataset.key ?? c?.parentElement?.dataset.key" only focuses the field input; no box, no Delete Placeholder | no |
| g1.29 | missing-action:legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read | upheld | fe:clavia/templates/TemplatePage.tsx "onClick={toWord}>" one-way download; nothing reads a Word file back | no |
| g1.30 | missing-action:legal-template.restore | upheld | fe:clavia/data/templates.ts "status: 'live' \| 'draft'": no Archived, no Restore | no |
| g1.31 | missing-action:legal-template.restore-a-version.r.not-on-an-archived-template | upheld | fe:clavia/data/templates.ts "version: number": no stored older versions, no Archived | no |
| g1.32 | missing-action:legal-template.rework-with-chat | upheld | fe:clavia/templates/TemplatePage.tsx "navigate(`/templates/${t.id}/use`)}>": no conversation beside the template | no |
| g1.33 | missing-action:legal-template.share | upheld | fe:clavia/data/templates.ts "owner: string": no share list, no Share control | no |
| g1.34 | missing-action:legal-template-suggestion.create | upheld | fe:clavia/data/templates.ts "export interface Template {"; no suggestions kept, no Track changes | no |
| g1.35 | missing-action:legal-template-suggestion.reject | upheld | fe:clavia/data/templates.ts "export interface Template {"; no Reject | no |
| g1.36 | missing-action:legal-template.upload | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template from a document is not available yet": toast only, no Upload dialog, no drop, no chat | no |

Notes for the confirm agents (no refute):
- g1.01: `code_does` says brackets are never read; double braces typed as `{{key}}` are drawn as a chip on repaint (no field is made). Worth tightening the wording; the gap is unchanged.
- g1.36: the book's Upload also suggests unmarked blanks (prd/part-3-templates/feature-template-upload.md "unmarked ones suggested"), so the "its terms become the blanks" difference is small; the gap rests on Upload being absent.
