# gap-confirmer-tpl-1 notes (part-3-templates, list 1)

54 confirmed, 1 dropped, 0 added. No one-way-door, money, privacy or law rows. Every id placed.

## What the code is
- No saved automation in backend/entities/WORKFLOW_DEFINITION writes a template comment, field,
  suggestion or version. The only automations that read legal_template are Intake ones (List
  Templates, Legal Document Add, Create Request, Update Draft, Show Request).
- backend legal_comment (v11) is for request documents (requestId, documentId), not templates.
- app/src/clavia/templates/TemplatePage.tsx has local-only code for Add Field, Delete Field (trash),
  a field-name input, and a Publish button that sets status 'live'. It writes to a zustand seed list
  (clavia/data/templateStore.ts), with no server call; it is lost on reload.
- The whole Templates section is hidden this phase (clavia/railNav.ts HIDDEN_THIS_PHASE; since
  LB-623 its addresses open New Chat), so that page is unreachable.

## Book work
- The field and publish pages say "Nothing of it is built (`ours: no-code-yet`)". That holds for the
  server and for any reachable screen, but the hidden TemplatePage does a local, unsaved form of
  field add/delete/rename and publish. Not a marked-not-built row (nothing is saved and nobody
  reaches it), but a builder should know this code exists and differs from the book (no brackets,
  no field list, no Undo, empty or taken names allowed, Publish makes no version). It may be
  replaced rather than extended.
- legal-template-version.publish.r.changes-by-hand-after-a-clavia-version is `decided` but still
  lists `questions: [q.legal-template-version-publish-after-changes-by-hand]`. Check whether the
  question is closed; a decided rule with an open question should not be.
- Dropped: legal-template-suggestion.create.r.an-editors-rename-is-a-suggestion has
  `status: removed`; find.py still made a candidate for a removed rule (find.py should skip
  removed rules).

## Gaps of other parts
- None found.
