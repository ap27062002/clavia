# gap-confirmer-part-3-templates-split (2026-11-29)

List: `only-legal-template.describe-legal-template.describe-ask-the-questions-lega-cadffffc/todo/part-3-templates.json`, 34 missing-action candidates on the 23 legal-template actions made by the 2026-11-29 split.

## Result
- 23 main rows confirmed, one per new action. Each action is `ours: no-code-yet`, and no inventory action writes `legal_template` (170 actions read).
- 2 edge rows confirmed, both on `legal-template.upload-group-and-name`: `.r.the-wording-question-in-upload` and `.r.the-how-to-go-on-card-words`. Neither has an old full-list twin (searched gaps.json for the old `legal-template.upload.r.*` ids and the new ids: 0 hits). Their questions (`q.legal-template-upload-which-wording-options`, `q.legal-template-upload-how-to-go-on-card-words`) are answered, and both rules are decided.
- 9 edge rows dropped as `same as <old row id>`. Each old row in prd-work/gaps/gaps.json is confirmed, and its book_id is the same new rule id.
- 0 rows added. No one-way-door, money, law or privacy rows. Every row is `normal`.

## Code quotes checked again today (app/src)
- `clavia/templates/NewTemplateDialog.tsx` lines 75-81: the key router (`ROUTE BY THE KEY`, kept as keep_near) sends only `blank` to makeBlank. `ai` and `upload` show "... is not available yet." toasts. Used for Describe (the `ai` toast), and for Extract and Upload (the "from a document" toast).
- `clavia/templates/TemplatePage.tsx` lines 391-415: the bar has Publish, Open in Word and Use Template/Create Draft. It has no Edit with Chat. The page's only chat (`navigate(`/chat/${id}`)` at line 255) is Use Template's seeded draft chat, which never changes the template. Used for edit-with-chat-* and rework-*.
- `clavia/railNav.ts` line 38: `/templates` is still in HIDDEN_THIS_PHASE.
- `TemplatesListScreen.tsx` has no drop handler (searched for drop/onDrop/Drag).

## Book work
- The two Extract and Upload entry points are one menu row in today's code ("From a document"), and its desc text ("its terms become the blanks") does not match Upload's keep-as-is rule. This was already noted on the 28 Nov `missing-action:legal-template.upload` row. Nothing new here.
- None of the 18 helper actions made by the split (`describe-*`, `extract-*`, `upload-*` other than start-*, `edit-with-chat-*`, `rework-*`) has a `started_from`. That is expected, because each one is started inside the same run. `start-reworking-with-chat` also has `started_from: []`, because edit-with-chat hands it over. No action needed.

## Ids I could not place
None.
