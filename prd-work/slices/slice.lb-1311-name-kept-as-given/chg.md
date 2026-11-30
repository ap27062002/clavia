---
id: chg.2026-11-30.lb-1311-name-kept-as-given
kind: change
title: A name the person gave is kept as they gave it, never swapped for a company a lookup found
slice: slice.lb-1311-name-kept-as-given
status: open
---

# A name the person gave is kept as they gave it, never swapped for a company a lookup found

## 1. Why
LB-1311 (automated QA run of 2026-11-28, decided by engineering (Harshal Kotti) on 2026-11-30):
Submit with AI changed the other side's name to one from its list, so a person whose company was not
among the companies a web lookup found had their own words replaced. The book had no row for this
case; the rule below is added under
dec.2026-11-30.a-name-the-person-gave-is-kept-as-given, and the fix is in Clavia's
`intake-drafting` skill words (t.01, t.02, d.01). It is the free-text counterparty
dec.2026-11-15.counterparty-is-free-text-on-each-document settled for the Repository, read onto the
chat's draft.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | the new rule: the person's words are kept as they gave them and no company a lookup found is matched or stored in their place; why: d.01, t.01, t.02; decided: dec.2026-11-30.a-name-the-person-gave-is-kept-as-given: the words the person gave, kept as they gave them, with no company the lookup found matched or stored in their place |
| legal-intake-settings.legal-intake-create-request.x.a-company-no-lookup-found | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | the rule's example: a company no lookup found is kept whole on the draft; why: d.01, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1311-name-kept-as-given
why: Submit with AI swapped the other side's name for one from the list a web lookup found, so a person whose company was not among them lost their own words; the skill's step 1 now keeps the name they gave, and the rule is added under dec.2026-11-30.a-name-the-person-gave-is-kept-as-given
decisions: [dec.2026-10-29.kept-for-ever-and-only-free-text-masked, dec.2026-11-30.a-name-the-person-gave-is-kept-as-given]
added: []
changed: [legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given, legal-intake-settings.legal-intake-create-request.x.a-company-no-lookup-found]
removed: []
```

### part-9-settings/legal-intake-settings/legal-intake-create-request.md, 2. Rules

#### legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given · A name the person gave is kept as they gave it, never swapped for a company a lookup found
**If** the person says the company they named is not one of the companies a lookup found, **then the system shall** keep their words as the draft's counterparty — the name they gave, and the legal name where they gave one — and **shall not** match, substitute or store any company the lookup found in their place.

### part-9-settings/legal-intake-settings/legal-intake-create-request.md, 3. Examples

```example
id: legal-intake-settings.legal-intake-create-request.x.a-company-no-lookup-found
rules: [legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given]
case: empty-input
states: [legal-request.s.draft]
given:
  - Priya asks in a Submit with AI chat for an NDA with a company called Kestrel Freight, and Clavia's web lookup finds no registered company of that name
when: Priya says the company is not one of the companies the lookup found
then:
  - the request is with Kestrel Freight, the words Priya gave, and nothing else
  - no company the lookup found is matched to it or stored in its place, and no name is changed to fit one
  - read back: reopening the chat's draft shows its Counterparty as Kestrel Freight, the name Priya wrote
proof: none
```
