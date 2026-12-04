---
id: chg.2026-12-03.templates-no-typing-hint
kind: change
title: The template page shows no typing hint
status: open
---

# The template page shows no typing hint

## 1. Why
Hitansh Chandra asked on 2026-12-03, with a screenshot of the strip "Type [Field name] anywhere to add a placeholder." and
its ×, that it not be in the Templates book (pm:request-2026-12-03-templates-no-typing-hint.md). The design deployed on
2026-12-02 turns that tip off and shows the strip above the wording only while a field is selected. Carried by
dec.2026-12-03.template-page-has-no-typing-hint. Typing a name in brackets still makes a field; only the tip goes. In the
same request he checked that the book has no Track changes button on the template page: it has none since
dec.2026-12-02.no-track-changes-in-the-clavia-editor; the removed rule legal-template.update.r.tracked-changes-in-the-clavia-editor
now carries "(removed)" in its heading too.

Not done here: the proof row in prd/data/proofs.json that presses × on the hint is left for write-proofs' next run.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.r.the-hint-hides-for-good-for-that-person | changed | part-3-templates/legal-template/00-about.md | marked removed and kept for history: no typing hint, so nothing to hide; why: request |
| legal-template-field.add.t.hint | changed | part-3-templates/legal-template-field/add.md | the hint text is never shown; why: request |
| legal-template-field.r.a-selected-field-lights-every-place | changed | part-3-templates/legal-template-field/00-about.md | the strip shows only while a field is selected; why: request |
| feat.template-page.scope.placeholders | changed | part-3-templates/feature-template-page.md | no typing hint; why: request |
| legal-template.update.r.tracked-changes-in-the-clavia-editor | changed | part-3-templates/legal-template/update.md | "(removed)" in its heading, as removed rules carry; why: request |
| dec.2026-12-03.template-page-has-no-typing-hint | added | decisions/dec.2026-12-03.template-page-has-no-typing-hint.md | new; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.templates-no-typing-hint
why: Hitansh Chandra, 2026-12-03: the hint "Type [Field name] anywhere to add a placeholder." should not be in the template book, as in the latest design
decisions: [dec.2026-12-03.template-page-has-no-typing-hint]
added: [dec.2026-12-03.template-page-has-no-typing-hint]
changed: [legal-template.r.the-hint-hides-for-good-for-that-person, legal-template-field.add.t.hint, legal-template-field.r.a-selected-field-lights-every-place, feat.template-page.scope.placeholders, legal-template.update.r.tracked-changes-in-the-clavia-editor]
removed: []
```
