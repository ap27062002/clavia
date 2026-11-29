---
id: chg.2026-11-29.template-page-proof-fixes
kind: change
title: Two facts the template page's proof rows needed: Intake fills a template's blanks, and a picked detail is never free words
status: done
---

# Two facts the template page's proof rows needed: Intake fills a template's blanks, and a picked detail is never free words

## 1. Why
write-proofs (feature mode, feat.template-page, 29 Nov) found two places where the book put a rule or a field in the
wrong frame for a proof:

- legal-template-field.r.what-intake-does-with-a-field says what Intake does when it drafts from a template, and its own
  sentence says "The filling is Intake's, not this part's". It sat in feat.template-page by its thing's home, where no
  setup can make an Intake document type with compulsory fields. Its rule block now names
  `feature: feat.use-template.scope.intake` (the feature that offers every published template in Intake), so its proof
  row is that feature's. No rule text, status or source changed.
- legal-template.f.jurisdiction and legal-template.f.language are text fields whose values are picked from a searchable
  list in Details (legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions,
  legal-template.set-detail.r.the-language-list). Their meaning cells now say set-detail stores only a picked value,
  never words of its own, so write-proofs' fast-typing check (P30) no longer asks a 60-character typed value nobody can
  give. The fields' type, store and rules did not change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template-field.r.what-intake-does-with-a-field | changed | part-3-templates/legal-template-field/00-about.md | its rule block names feature: feat.use-template.scope.intake; text, status and sources unchanged |
| legal-template.f.jurisdiction | changed | part-3-templates/legal-template/00-about.md | its meaning says set-detail stores only a jurisdiction picked from the list |
| legal-template.f.language | changed | part-3-templates/legal-template/00-about.md | its meaning says set-detail stores only a language picked from the list |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.template-page-proof-fixes
why: the template page's proof rows found a rule homed in the wrong feature and two picked fields that read as free words
decisions: []
added: []
changed: [legal-template-field.r.what-intake-does-with-a-field, legal-template.f.jurisdiction, legal-template.f.language]
removed: []
```
