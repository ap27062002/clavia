# gap-confirmer-tpl-unplaced

List: todo/unplaced.json, 7 rows, all `missing-catalogue-entry:kind.legal-template-request-type.*`
(nda, contract-review, drafting, advice, termination, privacy, signature). All 7 dropped. None confirmed, none added.

## Why dropped
- The inventory list `legal-template-request-type` is the pick list of `legal_template.requestType`
  (`be:entities/ENTITY_TYPE/legal_template_12.json "requestType"`).
- The book marks that field removed: `legal-template.f.request-type` in
  prd/part-3-templates/legal-template/00-about.md ("a template carries no request type ... Today the column
  holds one of the seven request types as a label, and nothing reads it"), under
  dec.2026-11-26.clavia-offers-the-template-that-fits.
- The seven values are the same labels as kind.legal-request-type (part-4), which the book already lists.
- Code check: the only code that touches it is Legal Intake | List Templates v18
  (`6add09274c0e205463f33859_18.json "requestType: str(p.requestType)"`), which passes it through;
  nothing in app/src reads a template's requestType. So the code matches the book's "nothing reads it".

## Book work
- `prd/part-3-templates/legal-template/00-about.md` keeps `requestType` as a removed row, but the store
  still declares its seven-value pick list and the list automation still returns it. Dropping the column and
  the pass-through belongs to the templates change (chg.2026-11-26.templates-feature); the book could say
  so on legal-template.f.request-type, so the inventory list is not raised again.
- Skill note (for unify-apps/product-book, general words): find.py raises `missing-catalogue-entry` for
  the pick list of a field the target book marks `removed`. It could skip those, or point them at the
  removed field row.

## Other parts
None.

## Could not place
None.
