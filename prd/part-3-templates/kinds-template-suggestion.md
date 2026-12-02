---
id: kind.template-suggestion
kind: kinds
title: The eight kinds of suggestion under a template reply
of: chat-turn.f.suggest, as the kind of each suggestion offered under a template reply; no record stores the kind itself
closed: yes
status: draft
---

# The eight kinds of suggestion under a template reply

## 1. What the list is
Up to three suggestions sit under Clavia's reply after a template is made and after each Edit with
Chat change, and clicking one sends it as the person's message
(conv.template-drafting.r.up-to-three-suggestions). Each is of one kind below, listed most important
first. The suggestion's words live in the turn (chat-turn.f.suggest); the kind is how Clavia chose it,
and nothing stores it. The list is closed as a frame, not a script: the suggestions are chosen afresh
for each contract, request and way of drafting (conv.template-drafting.r.suggestions-are-chosen-afresh),
and the request lists them most important first
(pm:request-2026-11-26-templates.md "**The eight kinds** (most important first):").
Nothing is built yet, so every kind is `planned`.

How the three are chosen is on conv.template-drafting: the ranking
(conv.template-drafting.r.suggestions-rank), one about fields where useful
(conv.template-drafting.r.try-one-about-fields), at most two of one kind and one from search
(conv.template-drafting.r.at-most-two-of-a-kind-and-one-from-search), what is never suggested
(conv.template-drafting.r.suggestions-it-never-makes), how one reads
(conv.template-drafting.r.how-a-suggestion-reads), none rather than filler
(conv.template-drafting.r.none-rather-than-filler), and only changes to the template
(conv.template-drafting.r.suggestions-only-change-the-template). When search is used, the rules of
"Using web and legal search" there hold (conv.template-drafting.r.search-sources-in-this-order and the
five after it).

Pressing a suggestion runs both actions of its "calls actions" cell: part-1's press sends it as the
person's message, and that message is an ask of the template's chat. Three kinds may search the web and
legal sources (actor.legal-research), so they have an outside effect.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.template-suggestion.fix-a-drafting-mistake | n/a: not stored; the kind of a suggestion | 1. Fix a drafting mistake | planned | chat-turn.press-a-suggestion, legal-template.start-editing-with-chat | n/a: a suggestion stores no id | no | n/a: a suggestion is not a trigger | pm:request-2026-11-26-templates.md "**Fix a drafting mistake**: a defined term used but never defined, defined twice or unused; a broken clause reference; numbering gaps; party names that differ from the signature block; clauses that contradict each other" |
| kind.template-suggestion.add-a-missing-clause | n/a: not stored; the kind of a suggestion | 2. Add a missing clause | planned | chat-turn.press-a-suggestion, legal-template.start-editing-with-chat | n/a: a suggestion stores no id | yes | n/a: a suggestion is not a trigger | pm:request-2026-11-26-templates.md "**Add a missing clause** that templates of this type normally have (first the company's own published templates of the type, then market standard, then what the law requires)" |
| kind.template-suggestion.update-for-the-law | n/a: not stored; the kind of a suggestion | 3. Update for a change in the law | planned | chat-turn.press-a-suggestion, legal-template.start-editing-with-chat | n/a: a suggestion stores no id | yes | n/a: a suggestion is not a trigger | pm:request-2026-11-26-templates.md "**Update for a change in the law** (an outdated form, a replaced set of standard clauses, a regulator's new required terms)" |
| kind.template-suggestion.improve-a-weak-clause | n/a: not stored; the kind of a suggestion | 4. Improve a weak clause | planned | chat-turn.press-a-suggestion, legal-template.start-editing-with-chat | n/a: a suggestion stores no id | yes | n/a: a suggestion is not a trigger | pm:request-2026-11-26-templates.md "**Improve a weak clause** (vague, one-sided, a number missing where one is expected)" |
| kind.template-suggestion.add-a-missing-field | n/a: not stored; the kind of a suggestion | 5. Add a missing field | planned | chat-turn.press-a-suggestion, legal-template.start-editing-with-chat | n/a: a suggestion stores no id | no | n/a: a suggestion is not a trigger | pm:request-2026-11-26-templates.md "**Add a missing field** for a value that changes from deal to deal" |
| kind.template-suggestion.turn-text-into-a-field | n/a: not stored; the kind of a suggestion | 6. Turn written text into a field | planned | chat-turn.press-a-suggestion, legal-template.start-editing-with-chat | n/a: a suggestion stores no id | no | n/a: a suggestion is not a trigger | pm:request-2026-11-26-templates.md "**Turn written text into a field** (a name, date, amount, address or period that changes per deal)" |
| kind.template-suggestion.tidy-fields | n/a: not stored; the kind of a suggestion | 7. Tidy fields | planned | chat-turn.press-a-suggestion, legal-template.start-editing-with-chat | n/a: a suggestion stores no id | no | n/a: a suggestion is not a trigger | pm:request-2026-11-26-templates.md "**Tidy fields** (unused, duplicated, vaguely named); includes writing in **our own** fixed details only (our company name, registered address)" |
| kind.template-suggestion.simplify-wording | n/a: not stored; the kind of a suggestion | 8. Simplify wording | planned | chat-turn.press-a-suggestion, legal-template.start-editing-with-chat | n/a: a suggestion stores no id | no | n/a: a suggestion is not a trigger | pm:request-2026-11-26-templates.md "**Simplify wording** without changing its meaning" |

What each kind covers, the request's examples, and when it uses search:

| kind | what it covers | examples | search |
|---|---|---|---|
| kind.template-suggestion.fix-a-drafting-mistake | A defined term used but never defined, defined twice or unused; a broken clause reference; numbering gaps; party names that differ from the signature block; clauses that contradict each other | "Define Confidential Information" · "Fix the reference to clause 14" · "Make the survival periods match" | No |
| kind.template-suggestion.add-a-missing-clause | A clause that templates of this type normally have: first the company's own published templates of the type, then market standard, then what the law requires | "Add a sub-processor clause" (DPA) · "Add a change control clause" (SoW) · "Add an order of precedence clause" (MSA) | Only when the law requires the clause |
| kind.template-suggestion.update-for-the-law | An outdated form, a replaced set of standard clauses, a regulator's new required terms | "Replace the old SCCs with the 2021 SCCs" | Always |
| kind.template-suggestion.improve-a-weak-clause | A vague or one-sided clause, or a number missing where one is expected | "Add carve-outs to the liability cap" · "Set a number for the breach notice period" · "Make the indemnity mutual" | Only if it depends on a legal rule |
| kind.template-suggestion.add-a-missing-field | A field for a value that changes from deal to deal | "Add a field for the notice address" · "Add a field for the renewal notice period" | No |
| kind.template-suggestion.turn-text-into-a-field | A name, date, amount, address or period written in that changes per deal | "Make the fee amount a field" · "Make the 12-month term a field" | No |
| kind.template-suggestion.tidy-fields | Fields that are unused, duplicated or vaguely named; includes writing in our own fixed details only (our company name, registered address) | "Merge Client and Customer fields" · "Rename Date to Effective date" · "Remove the unused Region field" | No |
| kind.template-suggestion.simplify-wording | Wording made simpler without changing its meaning | "Simplify the termination clause" · "Split clause 9 into shorter points" | No |

## 3. Open questions
None: the list is closed as the request's frame of eight kinds, and the choosing rules are decided on
conv.template-drafting. Revert suggestions share the cap of three
(conv.template-drafting.r.revert-suggestions-and-the-cap-of-three); how one suggestion covering several
sections reads is q.legal-template-a-revert-suggestion-for-several-sections there.
