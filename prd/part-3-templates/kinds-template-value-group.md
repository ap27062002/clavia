---
id: kind.template-value-group
kind: kinds
title: The three groups a value falls in, for what becomes a field
of: nothing stored; the group Clavia puts a value in when it reads a document or drafts from a description, shown as a row's tick on the blanks card (kind.template-card.blanks)
closed: yes
status: draft
---

# The three groups a value falls in, for what becomes a field

## 1. What the list is
Whenever Clavia reads a document (Upload, Extract, a file attached in Describe or Edit with Chat) and
when it drafts from a description, it puts each value in one of three groups, and the group decides
whether the value is offered as a placeholder on the blanks card, ticked or unticked, or never offered
(conv.template-drafting.r.what-becomes-a-field-is-decided-by-group). This replaces the design's demo
split of group B. The list is closed: the request names three groups
(pm:request-2026-11-26-templates.md "### B5.1 Three groups of values"). Nothing stores the group: it is
how the blanks card is first ticked, and after Apply a ticked row is an ordinary field
(conv.template-drafting.r.a-ticked-row-is-an-ordinary-field). Nothing is built yet, so every group is
`planned`.

Already-marked blanks are ticked whatever their group
(conv.template-drafting.r.already-marked-blanks-are-placeholders); signatures are removed, never a
placeholder (conv.template-drafting.r.signatures-are-removed-and-signatory-details-become-placeholders).
In Describe, with no document, group A is always a field and group B is written in or left a field by
the answers (legal-template.describe-base-and-draft.r.group-a-values-are-fields,
legal-template.describe-base-and-draft.r.group-b-is-written-in-or-a-field).

A group starts nothing. Its "calls actions" cell names the flows that sort values into groups, one at a
time, so the cell reads `or`. No group reaches outside the app.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.template-value-group.deal-values | n/a: not stored; shown as a ticked row | A. The deal's own values — ticked | planned | legal-template.start-uploading or legal-template.start-extracting or legal-template.start-describing or legal-template.start-editing-with-chat | n/a: a group stores no id | no | n/a: a group is not a trigger | pm:request-2026-11-26-templates.md "**A. The deal's own values**" · pm:request-2026-11-26-templates.md "**Ticked** — becomes a placeholder" |
| kind.template-value-group.positions | n/a: not stored; shown as an unticked row | B. Positions that usually stay the same but sometimes change — unticked | planned | legal-template.start-uploading or legal-template.start-extracting or legal-template.start-describing or legal-template.start-editing-with-chat | n/a: a group stores no id | no | n/a: a group is not a trigger | pm:request-2026-11-26-templates.md "**B. Positions that usually stay the same but sometimes change**" · pm:request-2026-11-26-templates.md "**Unticked**, listed after group A — the person ticks one if it changes from deal to deal" |
| kind.template-value-group.legal-wording | n/a: not stored; never a row | C. Standard legal wording — never offered | planned | legal-template.start-uploading or legal-template.start-extracting or legal-template.start-describing or legal-template.start-editing-with-chat | n/a: a group stores no id | no | n/a: a group is not a trigger | pm:request-2026-11-26-templates.md "**C. Standard legal wording**" · pm:request-2026-11-26-templates.md "Definitions, clause text, boilerplate" |

What falls in each group, and how the blanks card shows it:

| group | what | on the blanks card |
|---|---|---|
| kind.template-value-group.deal-values | Names of the parties and their legal entity type; addresses; company or registration numbers; contact people, signatories and their titles; dates (effective, start, end, signature); prices, fees, amounts and currencies; quantities (seats, units, hours); product or service names and descriptions specific to the deal; reference numbers (PO, order, envelope ids) | Ticked — becomes a placeholder |
| kind.template-value-group.positions | Initial term and renewal period; payment days; notice and cure periods; liability cap; governing law and courts; confidentiality period; hosting region; breach notice time | Unticked, listed after group A — the person ticks one if it changes from deal to deal |
| kind.template-value-group.legal-wording | Definitions, clause text, boilerplate | Never offered |

## 3. Open questions
None: the list is closed. A group A row the person unticks stays as written and is listed under
Please check (conv.template-drafting.r.an-unticked-deal-value).
