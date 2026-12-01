# Templates front end: who owns which file

Six feature agents (A–F) build Templates at once on branch `templates-fe`. Each owns the files below and
nothing else. The book is `prd/part-3-templates/` (main) plus the split action pages and proofs on branch
`worktree-templates-next-step` (`git show worktree-templates-next-step:prd/part-3-templates/<page>`,
`git show worktree-templates-next-step:prd/proofs.md`). The prototype (`prototype/src/template-new.js`,
`template-chat.js`, `modules-data.js`) gives screens and words only, never behaviour.

There is no backend. `api/*.ts` is an in-memory backend on the zustand store
`data/templateStore.ts`; the real automations replace it function for function later.

## Rules

1. **Edit only your own files** (the table below) **and your own `api/<area>.ts`**. Add new files only inside
   your own folders. Never edit `prd/`, `.claude/skills/`, `.claude/scripts/`.
2. **Screens change data only through `api/*`**, never `useTemplateStore.setState` / `edit` / `update` from a
   component. Read with selectors (`useTemplateStore((s) => s.templates)`); never return a new array or object
   from a selector (filter in `useMemo`), or React loops.
3. **Every API function** follows `api/_shared.ts`: `need(id)` → `allow('<action>', t)` → the action's own
   refusals as `throw new TemplateError(code, words, '<book rule id>')` → write → `touch` / `logActivity` →
   `await latency()`. Show a refusal with `isTemplateError(e) ? e.message : …` in a toast.
4. **Who may** is `who.ts` (`can(action, t, viewer)`, `usePage().can(action)` on the page). Show a control only
   when `can` holds. Missing a test? Compute it in your file from who.ts's exports, and note it under
   "Asks" below — do not edit who.ts.
5. **Shared type change?** Do not edit `data/templates.ts`. Add an optional field in your own
   `types-<area>.ts` (e.g. `type TemplateWithX = Template & { x?: … }`) and note it under "Asks"; the foundation
   folds it in.
6. **Tests**: your own `api/<area>.test.ts` and `<folder>/*.test.ts(x)`. Start each with `setLatency(0)` and
   `useTemplateStore.getState().reset()`. `api/api.test.ts` is the foundation's.
7. Before you finish: `bunx tsc -b`, `bunx vitest run src/clavia`, `bunx oxlint -A correctness <your files>`.
   Name the book ids in every commit.
8. To see Templates in the app, remove `'/templates'` from `HIDDEN_THIS_PHASE` in `clavia/railNav.ts` **locally**
   (do not commit; area A owns putting Templates in the menu, feat.templates-list.scope.menu-item, with
   `railNav.test.ts`). Sign in as someone else with `useTemplateStore.getState().signInAs('u-priya')`.

## Areas

| area | book features | owns (under `app/src/clavia/templates/`) | API |
|---|---|---|---|
| **A** list | feat.templates-list, feat.templates-library (archive, restore, delete, clone, statuses, roles) | `list/*` (TemplatesListScreen, NewTemplateMenu, statusActions — row ⋯ items **and** Name ▾ Archive/Restore/Delete, CloneDialog, DeleteDialog); `clavia/railNav.ts` + `railNav.test.ts` for the menu item | `api/list.ts`: `cloneNameFor`, `cloneTemplate`, `archiveTemplate`, `undoArchive`, `restoreTemplate`, `deleteTemplate`, `undoDelete`, `finishDelete`, `UNDO_MS` |
| **B** publish | feat.templates-library.scope.publish/versions/names/edit-in-word-or-in-clavia, feat.template-page.scope.versions/details/activity | `page/header/PublishButton.tsx`, `page/publish/*`, `page/versions/*` (versionsEntries — Name ▾ Versions ▸, VersionBand), `page/details/*` (DetailsTab, ActivityTab); `settings/*` (Settings › Templates: Save Settings `templateEditMode`, LB-1545) | `api/publish.ts`: `openPublishBox`, `publish`, `restoreAVersion`, `setDetail`; `api/editSettings.ts`: `adoptEditSettings` |
| **C** editor | feat.template-page.scope.wording/placeholders/fields/placeholder-style/rename | `page/editor/*` (WordingEditor, renameEntries — Name ▾ Rename), `page/fields/*` (FieldsTab), `page/placeholders/*` (chips.ts, PlaceholderStylePicker) | `api/editor.ts`: `updateBlock`, `insertBlockAfter`, `replaceBlocks`, `renameTemplate`, `nextFieldKey`, `addField`, `renameField`, `setFieldExample`, `deleteField`, `deletePlaceholder`, `setPlaceholderStyle` |
| **D** review | feat.template-review | `page/review/*` (ShareButton, ShareDialog — also opened from the row ⋯ by A, CommentsButton, CommentsPane, SuggestionMarks) | `api/review.ts`: `threadsOf`, `addComment`, `replyToComment`, `resolveComment`, `reopenComment`, `deleteCommentThread`, `waitingSuggestionsOf`, `createSuggestion`, `acceptSuggestion`, `rejectSuggestion`, `shareTemplate` |
| **E** word, use | feat.template-word-and-download, feat.use-template | `page/word/*` (WordButton — Open in Word / Download, WordModeBanner), `use/*` (UseTemplatePage, route `/templates/:id/use`) | `api/word.ts`: `openInWord`, `reclaimIntoTheDraft`, `downloadTemplate`, `buildWordFile`, `fileNameFor`, `saveFile`; `api/use.ts`: `wordingToUse`, `fillWithClavia`, `downloadFilled`, `checkCanMakeADraft` |
| **F** chat | feat.template-describe, feat.template-upload, feat.template-extract, feat.template-edit-with-chat | `chat/*` (CreateNewTemplatePage — route `/templates/new`, UploadTemplatesDialog, ExtractDialog, EditWithChatButton, EditWithChatPanel, BlanksCard, README.md — how chat cards are drawn today) | `api/chat.ts`: `startDescribing`, `startUploading`, `startExtracting`, `startEditingWithChat`, `startReworkingWithChat`, `takeANewVersionFromAFile` (canned) |

Where two areas meet:
- **Name ▾** (`page/header/NameMenu.tsx`, shell) lists `renameEntries` (C) + `versionsEntries` (B) + `statusEntries` (A).
- **New Template** menu (A) opens F's `CreateNewTemplatePage` (navigate `/templates/new`), `UploadTemplatesDialog`
  and `ExtractDialog`; files dropped on the list (A) open `UploadTemplatesDialog` (F) with them.
- **Share** from the row ⋯ (A) renders D's `ShareDialog`.
- **Comment on selected words**: C's editor writes `usePage().setSelection({ blockId, text, start })`; D reads
  `selection`. Paragraphs carry `data-block-id`.
- **Older version on show**: B calls `usePage().setViewing(v)`; the shell then shows `shown` (that version's
  wording and fields) and `can()` turns read only. C draws `shown`, never `t.blocks` directly.

## Foundation-only (shared) files — ask, do not edit

`data/templates.ts` (types, seed build, worked-out helpers), `data/templateSeed.ts`, `data/templateStore.ts`,
`templates/who.ts`, `templates/api/_shared.ts`, `templates/api/api.test.ts`, `templates/page/PageShell.tsx`,
`page/context.ts`, `page/SidePanel.tsx`, `page/header/PageHeader.tsx`, `page/header/NameMenu.tsx`,
`templates/readDeal.ts`, `screens/TemplatesScreen.tsx` (routes), and the two callers outside Templates
(`intake/RequestForm.tsx`, `intake/requestDraft.ts`). This file.

## Data model in one breath

`Template` (`data/templates.ts`): `id` (book `key`), `name` (`title`), `status` draft/published/archived,
`type` (ContractType, 7 + other), `language`, `jurisdiction`, `placeholderStyle` (square/parentheses/curly/
double/merge), `fields` (`fieldList`: key, name, example, from), `blocks` (the DRAFT wording; a blank is
`{{key}}`, drawn with `drawPlaceholder(style, name)`), `description`, `owner` (user id), `createdOn`,
`lastUpdated`, `chatId`, `sharedWith` ({userId, role editor/commenter}; owner not an item), `versions`
(v1 first: number, madeBy clavia/publish, madeOn, askedBy, blocks, fields, details, publishedBy/On),
`editorFile` (Word session: openedBy…), `deleted` (soft delete while Undo shows). Off the template, in the
store: `comments` (threads: quote?, text, authorId, replies, status open/resolved), `suggestions` (wording
change, state waiting/accepted/rejected), `activity` (kinds-legal-template-activity), `people` (made up:
Roger + Lena Legal Admins; Grace, Matt Legal Senior; Ben Legal Junior; Priya, Sana Non-legal), `me`,
`settings` (`templateEditMode` word/clavia/'', `sharePointConnected`). Worked out: `publishedVersion`,
`latestVersion`, `hasUnpublishedChanges`, `versionNumber`, `wordingInUse`, `placesOf`.

## Asks (feature agents append here; the foundation folds them in)

- (none yet)
- **D**: who.ts's `comment-resolve` lacks the thread's author (legal-template-comment.resolve.r.who-may-resolve-and-reopen:
  owner, Legal Admin or author). Computed in `api/review.ts` as `mayResolveThread`; fold it into who.ts like `mayDeleteThread`.
- **D**: threads and suggestions are seen only by who sees the draft (`mayReadThreads` = `maySeeDraft`); a who.ts test would suit.
- **D**: `_shared.ts` gained the error code `failed` (an accept put back whole, r.an-accept-lands-whole-or-not-at-all).
- **D**: a tracked change from Word is kept in Word mode too, so `createSuggestion(id, change, { via: 'word', authorId })`
  checks `mayChangeRole` itself; who.ts's `suggestion-create` (Clavia mode only) is for Clavia's own editor.
- **D → E**: the Word session's return calls `createSuggestion(..., { via: 'word', authorId })` for each tracked change and
  `addCommentsFromWord(id, comments)` for Word comments; both refuse someone taken off the list or made a Commenter.
- **D → C**: Clavia's editor writes `setSelection({ blockId, text, start })` for the Comment button, and, if it offers Track
  changes, sends a tracked change through `createSuggestion(id, change)` instead of `updateBlock`.
