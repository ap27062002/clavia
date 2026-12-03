---
id: kind.template-check
kind: kinds
title: The seven checks Clavia runs before it shows a draft
of: nothing stored; a check of the Check step (kind.template-step.check), whose findings go under Please check, or Things to look at in Upload
closed: yes
status: draft
---

# The seven checks Clavia runs before it shows a draft

## 1. What the list is
Before anything is shown (conv.template-drafting.r.the-check-runs-before-anything-is-shown), Clavia
checks its draft against these seven, fixes what it can, and lists the rest under Please check in its
reply (conv.template-drafting.r.checks-the-draft-and-lists-please-check). In Upload nothing is changed:
the findings are Things to look at, each also offered as a suggestion
(legal-template.upload-build-and-reply.r.things-to-look-at). The list is closed: the request numbers seven checks
(pm:request-2026-11-26-templates.md "Clavia checks its draft, fixes what it can, and lists the rest under **Please check**:"),
and the PM confirmed the check as decided (pm:request-2026-11-26-templates.md "Confirmed, write as decided"),
which dec.2026-11-26.clavias-template-drafting-is-decided carries. Nothing stores a check. Nothing is
built yet, so every check is `planned`.

A check starts nothing of its own. Its "calls actions" cell names the flows whose Check step runs it,
one at a time, so the cell reads `or`. A check reads what the run already read; it reaches nothing
outside the app.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.template-check.plan-and-decisions | n/a: not stored; a check of the Check step | 1. Plan and decisions | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: a check stores no id | no | n/a: a check is not a trigger | pm:request-2026-11-26-templates.md "**Plan and decisions** — every decision applied, every included section present, every left-out section gone." |
| kind.template-check.drafting | n/a: not stored; a check of the Check step | 2. Drafting | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: a check stores no id | no | n/a: a check is not a trigger | pm:request-2026-11-26-templates.md "**Drafting** — defined terms used and defined, cross-references, numbering, party names." |
| kind.template-check.deal-values | n/a: not stored; a check of the Check step | 3. Deal values | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: a check stores no id | no | n/a: a check is not a trigger | pm:request-2026-11-26-templates.md "**Deal values** — none left in the wording." |
| kind.template-check.fields | n/a: not stored; a check of the Check step | 4. Fields | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: a check stores no id | no | n/a: a check is not a trigger | pm:request-2026-11-26-templates.md "**Fields** — every blank is a field, named once, none unused." |
| kind.template-check.jurisdiction | n/a: not stored; a check of the Check step | 5. Jurisdiction | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: a check stores no id | no | n/a: a check is not a trigger | pm:request-2026-11-26-templates.md "**Jurisdiction** — the governing-law clause matches the chosen jurisdiction; nothing from another jurisdiction left behind (an Indian statute in a German template)." |
| kind.template-check.language | n/a: not stored; a check of the Check step | 6. Language | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: a check stores no id | no | n/a: a check is not a trigger | pm:request-2026-11-26-templates.md "**Language** — one language throughout; when bilingual, both languages match clause for clause, defined terms are translated the same way everywhere, and the " |
| kind.template-check.sources | n/a: not stored; a check of the Check step | 7. Sources | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: a check stores no id | no | n/a: a check is not a trigger | pm:request-2026-11-26-templates.md "**Sources** — every " |

What each check looks for:

| check | what it checks |
|---|---|
| kind.template-check.plan-and-decisions | Every decision applied exactly as picked, with nothing that goes further than or against an answer (conv.template-drafting.r.answers-are-drafted-as-picked); every included section present, every left-out section gone; in the flows that make a plan (Describe, Extract, an Edit with Chat change of scope, there in the part the change touched), every drafted section named once in the reply, and every section left out named under Left out (conv.template-drafting.r.the-draft-matches-the-plan), while Upload and a small change in Edit with Chat keep their own replies; no new table in the wording (conv.template-drafting.r.no-new-tables) |
| kind.template-check.drafting | Defined terms used and defined, cross-references, numbering, party names |
| kind.template-check.deal-values | None left in the wording (conv.template-drafting.r.never-keeps-deal-values) |
| kind.template-check.fields | Every blank is a field, named once, none unused |
| kind.template-check.jurisdiction | The governing-law clause matches the chosen jurisdiction; nothing from another jurisdiction left behind (an Indian statute in a German template) |
| kind.template-check.language | One language throughout; when bilingual, both languages match clause for clause, defined terms are translated the same way everywhere, and the "which language wins" clause is there |
| kind.template-check.sources | Every "required" or "market standard" claim in the reply has a source read in this run (conv.template-drafting.r.never-states-without-a-source-read-this-run) |

## 3. Open questions
None: the list is closed. The request numbers seven checks, and the PM confirmed them.
