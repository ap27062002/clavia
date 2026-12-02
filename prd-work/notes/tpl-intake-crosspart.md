# tpl-intake-crosspart (wave 3 of the Templates book run, 2026-11-27)

Wrote the part-4, part-6 and part-9 files of plan-templates.md §10 rows 12–18, and this file. No part-1,
part-3, feature or decision page was touched.

## Files written
- prd/part-4-requests/legal-request/00-about.md
- prd/part-4-requests/legal-request/legal-intake-update-draft.md
- prd/part-4-requests/legal-request/open-slack-form.md
- prd/part-4-requests/legal-request/open-teams-form.md
- prd/part-4-requests/legal-request/submit-slack-form.md
- prd/part-4-requests/legal-document/add.md
- prd/screens/part-4-requests.md
- prd/part-6-vault/kinds-legal-repository-type.md
- prd/part-9-settings/legal-intake-settings/00-about.md
- prd/part-9-settings/legal-intake-settings/legal-intake-create-request.md

## Plan ids defined (§16.1, all six)
legal-request.l.templates (cells now `keep` + K55/K15b rule ids), legal-request.r.a-picked-template-that-is-gone,
legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits,
legal-request.open-slack-form.r.which-templates-are-offered (changed), legal-request.submit-slack-form.r.a-template-gone-by-submit
(changed: archived too, "no longer available"), legal-document.add.r.blanks-fill-from-the-request-by-meaning,
kind.legal-repository-type and kind.legal-repository-type.other (changed).

## Ids added beyond the plan (integrator: add to the change note's `added`)
- legal-request: .r.draft-from-a-template-carries-over-what-the-request-knows, .x.saas-msa-is-archived-before-submit,
  .x.another-template-goes-ahead, .x.draft-from-mutual-nda-carries-acme,
  q.legal-request-the-form-before-its-templates-are-read, q.legal-request-which-template-the-first-pass-offers
- legal-request.legal-intake-update-draft: .r.more-than-one-template-fits-asks-with-a-card, .r.no-template-fits-says-so,
  .r.their-paper-gets-no-template, .x.ana-gets-the-uk-nda, .x.ana-keeps-the-template-she-picked, .x.two-msas-could-fit,
  .x.no-reseller-template, .x.northwinds-msa-gets-no-template, .k.read-cap, .k.deleted-link,
  q.legal-request-submit-with-ai-their-paper-gets-no-template
- legal-request.submit-slack-form.x.the-template-is-archived
- legal-document.add: .r.how-a-blank-is-matched-to-a-request-detail, .r.a-use-template-draft-joins-its-request,
  .r.which-document-a-template-draft-joins, .x.acmes-nda-fills-four-of-six, .x.a-new-request-with-no-purpose,
  .x.roger-drafts-v3-on-rq-2210, .x.a-first-template-draft-is-a-new-document, .k.read-cap,
  q.legal-document-add-how-a-blank-is-matched, q.legal-document-add-which-document-a-template-draft-joins
- screen.request-page.draft-from-template (the "Draft from <template>" row the plan left unnamed, §10 row 16)

## Renamed (rename_ids.py)
- legal-request.legal-intake-update-draft.x.a-new-company-renames-the-title-and-the-defaults-follow ->
  legal-request.legal-intake-update-draft.x.a-new-company-renames-the-title (the template default left that example;
  in old_ids). Integrator: the old id to `changed`/rename handling as for the other renames.

## Changed (for the change note's `changed`)
legal-request.r.the-request-form-counts-the-templates-it-holds (now decided: Published templates from the store;
today's browser seed is prose), legal-request.x.three-approved-then-one-chosen,
legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported
(the template default now points at the new rule; the fixed map is prose "as it runs today"),
legal-request.legal-intake-update-draft~legal-request.l.templates (now decided, names the new rule),
legal-request.open-teams-form.r.the-same-fields-as-the-slack-form, legal-request.open-slack-form.x.the-contract-fields,
legal-request.submit-slack-form.r.a-chosen-template-becomes-the-first-draft, legal-request.submit-slack-form~legal-request.l.templates,
legal-request.submit-slack-form.x.the-template-is-gone, legal-document.add (started_by legal-template.make-a-draft;
reads legal-template, legal-template-version), legal-intake-settings.f.template-library-folder (SharePoint only; cites
dec.2026-11-26.word-edits-go-into-the-draft, no longer the replaced 2026-10-31 decision),
legal-intake-settings.legal-intake-create-request~legal-request.l.templates, screen.request-form.k.before-first-answer,
screen.request-form.k.loads-in-pieces, the eight kind.legal-repository-type.* rows (calls-actions cell names the
template writers).

## Requests to other owners
- **tpl-front-pages**
  - dec.2026-11-26.clavia-offers-the-template-that-fits: my rules name it. `changes:` please list
    legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits,
    .r.more-than-one-template-fits-asks-with-a-card, .r.no-template-fits-says-so (and the part-3 rows tpl-thing-writer
    named: legal-template.conflict.request-type-is-not-what-picks-one, q.legal-template-request-type-picks-nothing).
  - dec.2026-11-26.word-edits-go-into-the-draft: legal-intake-settings.f.template-library-folder names it (plan §7.3 lists it).
  - dec.2026-11-26.contract-types-stay-in-part-6: kind.legal-repository-type section 1 names it.
  - Feature rows my rules name, which must be `in` rows: feat.use-template.scope.intake, .from-a-request,
    .submit-with-ai-picks, .create-draft; the part-9 prose names the later rows feat.templates-library.scope.approval-flow
    and .contract-types-in-settings.
- **tpl-review-writer** (screens/part-3-templates.md): screen.request-page.draft-from-template opens screen.use-template
  with "‹ <request number>" as its back; please let screen.use-template's `where` cell say it is also reached from it.
- **Journey writer**: J4 now asks for a journey that runs legal-template.make-a-draft then legal-document.add (Use Template
  from a request), and J3 for one that interrupts legal-request.legal-intake-update-draft with a template action
  (it now `reads` legal-template): archive the picked template while a Submit with AI chat is open fits both
  (legal-request.r.a-picked-template-that-is-gone).
- **Integrator**: the ids above. `q.legal-request-the-template-map-after-templates`, named in §16 cov.323's note, is not
  written: §A Q4(c) answered it through the decision, so no question was opened.

## Questions opened (all two-way, default = recommended)
- q.legal-request-the-form-before-its-templates-are-read (edge): what the New Request form shows while it reads the
  Published templates (today it draws at once from the browser seed).
- q.legal-request-which-template-the-first-pass-offers (edge): which template "Draft from <template>" names.
- q.legal-request-submit-with-ai-their-paper-gets-no-template (edge): on their paper, no template is put on the draft.
- q.legal-document-add-how-a-blank-is-matched (edge): fields lost their stored `from`; Clavia matches by name and example.
- q.legal-document-add-which-document-a-template-draft-joins (main): next version of the document drafted from that
  template (found by title), else a new document; a new stored field is an option, not recommended.

## Could not do, or did differently
- The request names no exact words for "none fits" or for the card; none were invented.
- The Slack form's "no longer there" (PM answer of 2026-11-21) now reads "no longer available", the Templates request's
  words; the old answer is kept as a source.
- check.py --changed on each page: what still blocks is forward references only (K03/K08/K78: the wave-3 decisions and
  part-3 feature rows tpl-front-pages writes), part-1's canvas K09/K12, and the journey checks J3/J4/J9.
