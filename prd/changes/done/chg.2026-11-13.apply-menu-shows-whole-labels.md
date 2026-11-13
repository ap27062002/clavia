---
id: chg.2026-11-13.apply-menu-shows-whole-labels
kind: change
title: The Apply menu shows each choice whole (LB-628)
status: done
---

# The Apply menu shows each choice whole (LB-628)

## 1. Why
LB-628 (QA, Nishtha Sharma): the Apply menu on a playbook suggestion card cut "Apply as tracked change" short. The ticket asks for a bigger box so no choice is cut. Sujal Aggarwal took the ticket's words as the answer on 2026-11-13. The book said nothing about the menu's width, so a rule is added, with an example. The build is slice.lb-628-apply-menu-shows-whole-labels. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole | added | part-4-requests/legal-document/apply-suggestion.md | the Apply menu shows each choice in full, as wide as its longest choice and inside the pane; why: request |
| legal-document.apply-suggestion.x.ana-reads-every-apply-choice | added | part-4-requests/legal-document/apply-suggestion.md | the rule's example; why: request |
| q.legal-document-apply-suggestion-apply-menu-width | added | part-4-requests/legal-document/apply-suggestion.md | the question, answered from the ticket; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.apply-menu-shows-whole-labels
why: LB-628, the Apply menu cut its longest choice short
decisions: []
added: [legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole, legal-document.apply-suggestion.x.ana-reads-every-apply-choice, q.legal-document-apply-suggestion-apply-menu-width]
changed: []
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole · The Apply menu shows each choice's words whole
**When** a person opens the Apply menu on a suggestion card or on one of Clavia's clause cards, **the system shall** show each choice (Apply as tracked change, Apply without tracking, Apply with comment) in full, never cut short; the menu **shall** be as wide as its longest choice and no narrower than the card's other menus, and **shall** stay inside the pane.
