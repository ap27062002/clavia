# gap-confirmer-tpl-3 notes (part-3-templates, list 3)

## Book work
- legal-template.f.field-list: its only readers today are Legal Intake | Update Draft (v41) and Legal Intake | Show Request (v19), on the stored legal_template rows. No code writes the field; the rows on the tenant are made by hand. The field's `meaning` should say so (filled outside the code until legal-template-field.add / .rename / .delete and the create flows are built).
- legal-template.upload: find.py notes that legal-document.add, legal-email.create and legal-repository-import.add-from-device settle shows-at-once on a create, and this page never says what the list shows while Upload's templates are being made.
- The app's New Template menu calls the upload way "From a document" with the text "Upload an agreement and its terms become the blanks". The book's Upload is "Upload templates" and keeps each file as it is. When Upload is built, the menu row's name and text should follow the book (screen.upload-templates-dialog / New Template menu text).
- The reader-misses-shape candidates for conversation, created-on, jurisdiction, language, last-updated and owner, and the type decided-differently candidate, matched keys of the same name on other things (playbook chat_id, repository documents, a request's type, prompt words, a notes ledger). Most of the files were old snapshots under backend/docs/access-rollout/before/, not the newest saved automations. find.py's no-writer and decided-differently search should check the object a key is read from.

## Gaps of other parts or lists
- Publish on the template page (fe:clavia/templates/TemplatePage.tsx "update(t.id, { status: 'live' })") shows the toast "is published" while it only sets a browser status. Belongs to missing-action:legal-template-version.publish (list 1). The screen says a publish happened when nothing stored changes.
- Every edit on the template page lives only in browser memory (fe:clavia/data/templateStore.ts "templates: SEED_TEMPLATES,"), so it is lost on reload. Belongs to missing-action:legal-template.update (list 2).
- The title box takes an empty name and keeps it (it shows the placeholder). Belongs to missing-action:legal-template.update.r.a-blank-name-puts-the-old-one-back (list 2).

## Ids I could not place
- none
