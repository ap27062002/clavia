# Gap review, round 1 (2026-11-29)

Reviewer: fresh agent, confirmed and dropped no row of this scan.
Sample: `review/sample-round-1.json`.

- Rows in the sample: 23
- Rows checked: 23
- Rows upheld: 23
- Rows refuted: 0

## What was checked, once for all rows

All 23 rows are `missing-action` on the legal-template actions made by the 2026-11-29 split. They lean on the same facts, each checked again in the code today:

- Every target page is `kind: action`, `ours: no-code-yet`, `status: draft`, and its `feature:` front matter is the row's `feature` (23 of 23). The pages' titles match the first sentence of each `target_says`. The 18 helper pages have `started_from: []`, as "Started from: nothing named" says.
- `fe:clavia/templates/NewTemplateDialog.tsx "if (key === 'blank') return void makeBlank()"`: only Start blank builds. `ai` shows "Building a template with Clavia is not available yet." and `upload` shows "Building a template from a document is not available yet." No second code path builds, reads, groups or names a template.
- `fe:clavia/templates/TemplatePage.tsx "navigate(\`/templates/${t.id}/use\`)}>"`: the bar holds Publish, Open in Word and Use Template / Create Draft only. The page's one chat, `fe:clavia/templates/TemplatePage.tsx "navigate(\`/chat/${id}\`)"`, is Use Template's seeded draft chat; it never changes the template. No Edit with Chat on the list menu either: `fe:clavia/templates/TemplatesListScreen.tsx "{ label: 'Edit', onSelect: (row) => navigate("` (Use Template, Edit, Duplicate, Delete). No drop handler in the list.
- `fe:clavia/railNav.ts "new Set(['/templates', '/agents', '/requests', '/projects'])"`, and `/templates/*` sits inside `fe:App.tsx "<ThisPhaseOnly>"`, which redirects to `/`.
- No inventory action names `legal_template` (170 actions read). In `backend/entities/WORKFLOW_DEFINITION/`, all 9 automations that name `legal_template` only read it (`be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json "storage_by_unifyapps_fetch_records"`; the other 8 carry `"shouldSearchInAnalyticsStore": false` search inputs). No text "Turn it into a template" anywhere in `app/src`.
- Severity `normal` fits every row: nothing is built, so nothing is sent, charged, kept or lost today. Kind `missing-action` fits every row. The book has no `slices.md`, so each suggested slice was checked to name its own thing and action; the 3 rows of `upload-group-and-name` in `gaps.json` share one slice.

## Findings

| id | gap row id | kind | evidence (alias:path "quote") | refuted |
|---|---|---|---|---|
| g1.01 | missing-action:legal-template.describe-run-the-steps | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template with Clavia is not available yet." | no |
| g1.02 | missing-action:legal-template.start-uploading | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template from a document is not available yet."; page started_from [screen.upload-templates-dialog.upload], no such dialog in code | no |
| g1.03 | missing-action:legal-template.upload-sort-out-other-files | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template from a document is not available yet." | no |
| g1.04 | missing-action:legal-template.describe-name-and-use-files | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template with Clavia is not available yet." | no |
| g1.05 | missing-action:legal-template.edit-with-chat-land-the-change | upheld | fe:clavia/templates/TemplatePage.tsx "navigate(`/templates/${t.id}/use`)}>" | no |
| g1.06 | missing-action:legal-template.describe-ask-the-questions | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template with Clavia is not available yet." | no |
| g1.07 | missing-action:legal-template.describe-base-and-draft | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template with Clavia is not available yet." | no |
| g1.08 | missing-action:legal-template.describe-read-the-ask | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template with Clavia is not available yet." | no |
| g1.09 | missing-action:legal-template.describe-use-the-question-sets | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template with Clavia is not available yet." | no |
| g1.10 | missing-action:legal-template.edit-with-chat-answer-other-asks | upheld | fe:clavia/templates/TemplatePage.tsx "navigate(`/templates/${t.id}/use`)}>" | no |
| g1.11 | missing-action:legal-template.edit-with-chat-change-wording-and-fields | upheld | fe:clavia/templates/TemplatePage.tsx "navigate(`/templates/${t.id}/use`)}>" | no |
| g1.12 | missing-action:legal-template.extract-build-and-reply | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template from a document is not available yet."; no backend writer of legal_template | no |
| g1.13 | missing-action:legal-template.extract-check-the-contracts | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template from a document is not available yet." | no |
| g1.14 | missing-action:legal-template.extract-group-and-ask | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template from a document is not available yet." | no |
| g1.15 | missing-action:legal-template.rework-change-what-it-says | upheld | fe:clavia/templates/TemplatePage.tsx "navigate(`/templates/${t.id}/use`)}>" | no |
| g1.16 | missing-action:legal-template.rework-make-variants-and-versions | upheld | fe:clavia/templates/TemplatePage.tsx "navigate(`/templates/${t.id}/use`)}>" | no |
| g1.17 | missing-action:legal-template.start-describing | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template with Clavia is not available yet."; no "Turn it into a template" in app/src | no |
| g1.18 | missing-action:legal-template.start-editing-with-chat | upheld | fe:clavia/templates/TemplatePage.tsx "navigate(`/templates/${t.id}/use`)}>"; the page's only chat is Use Template's draft, fe:clavia/templates/TemplatePage.tsx "navigate(`/chat/${id}`)" | no |
| g1.19 | missing-action:legal-template.start-extracting | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template from a document is not available yet."; no Extract dialog in code | no |
| g1.20 | missing-action:legal-template.start-reworking-with-chat | upheld | fe:clavia/templates/TemplatePage.tsx "navigate(`/templates/${t.id}/use`)}>" | no |
| g1.21 | missing-action:legal-template.upload-build-and-reply | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template from a document is not available yet."; no backend writer of legal_template | no |
| g1.22 | missing-action:legal-template.upload-group-and-name.r.the-how-to-go-on-card-words | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template from a document is not available yet."; rule is `status: decided`, `level: edge`, and target_says matches its sentence | no |
| g1.23 | missing-action:legal-template.upload-read-template-files | upheld | fe:clavia/templates/NewTemplateDialog.tsx "Building a template from a document is not available yet." | no |

## Notes (not refutations)

- g1.22: the sample file shows `"level": ""` for this row, but the row in `done/part-3-templates.json`, `candidates.json` and `gaps.json` has `"level": "edge"`, as its rule says. The gap row is right; `pick_sample.py` seems to drop or blank `level` when it copies a row. Worth a look in `unify-apps/product-book`.
- After my own pass I read `prd-work/gaps/notes/gap-confirmer-part-3-templates-split.md`. It names the same code lines and the same reasoning; nothing it flagged changes a finding.
