---
id: kind.legal-template-placeholder-style
kind: kinds
title: Template placeholder styles
of: legal-template.f.placeholder-style
closed: yes
status: draft
---

# Template placeholder styles

## 1. What the list is
The five looks a template's placeholders can take. The value is stored on the template in `placeholderStyle` (legal-template.f.placeholder-style). The
list is closed: the request names five styles, and Square brackets is the default. Clavia picks one when
it makes a template (conv.template-drafting.r.how-the-placeholder-style-is-set), and the owner or a Legal
Admin changes it under the Fields list (legal-template.set-placeholder-style). A style is a look only: it
never changes which fields a template has, and typing in square brackets makes a placeholder whatever the
style is (legal-template-field.r.every-bracket-style-makes-a-field). Nothing of it is
built (`ours: no-code-yet`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-template-placeholder-style.square | `square` | Square brackets (default): [Counterparty] | planned | n/a: a style calls nothing; it is set by legal-template.set-placeholder-style, and by Clavia when it makes a template | n/a: it is a value on the template and stores no id | no | n/a: a style is not a trigger | pm:request-2026-11-26-templates.md "2.6 Placeholder Style: Square brackets (default)" · pm:request-2026-11-26-templates.md "[Counterparty]" |
| kind.legal-template-placeholder-style.parentheses | `parentheses` | Parentheses: (Counterparty) | planned | n/a: a style calls nothing; it is set by legal-template.set-placeholder-style. Typed parentheses make a placeholder too, as every bracket style of the design does (legal-template-field.r.every-bracket-style-makes-a-field) | n/a: it is a value on the template and stores no id | no | n/a: a style is not a trigger | pm:request-2026-11-26-templates.md "2.6 Placeholder Style: Parentheses" · pm:request-2026-11-26-templates.md "(Counterparty)" · pm:answers.md "typing a name in any of the design's bracket styles - square brackets, parentheses, curly braces, double braces, merge-field marks - makes a field" |
| kind.legal-template-placeholder-style.curly | `curly` | Curly braces: {Counterparty} | planned | n/a: a style calls nothing; it is set by legal-template.set-placeholder-style | n/a: it is a value on the template and stores no id | no | n/a: a style is not a trigger | pm:request-2026-11-26-templates.md "2.6 Placeholder Style: Curly braces" · pm:request-2026-11-26-templates.md "{Counterparty}" |
| kind.legal-template-placeholder-style.double | `double` | Double braces: {{Counterparty}} | planned | n/a: a style calls nothing; it is set by legal-template.set-placeholder-style, and by Clavia for an uploaded file that already marks its blanks this way | n/a: it is a value on the template and stores no id | no | n/a: a style is not a trigger | pm:request-2026-11-26-templates.md "2.6 Placeholder Style: Double braces" · pm:request-2026-11-26-templates.md "{{Counterparty}}" |
| kind.legal-template-placeholder-style.merge | `merge` | Merge fields: «Counterparty» | planned | n/a: a style calls nothing; it is set by legal-template.set-placeholder-style, and by Clavia for an uploaded file that already marks its blanks this way | n/a: it is a value on the template and stores no id | no | n/a: a style is not a trigger | pm:request-2026-11-26-templates.md "2.6 Placeholder Style: Merge fields" · pm:request-2026-11-26-templates.md "«Counterparty»" |

## 3. Open questions
None: the request names the five styles and the default, and nothing adds one. Whether an Editor's pick
is a suggestion, and what an open Word file shows after a change, is
q.legal-template-placeholder-style-open-points, on legal-template.set-placeholder-style.
