---
id: legal-review-column.generate-drafts
kind: action
thing: legal-review-column
verb: domain
title: Draft columns from a description with Add columns › With AI
feature: feat.review-table-columns.scope.generate
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-add-columns-dialog.generate]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Draft columns from a description with Add columns › With AI

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-generate-drafts.md](../../answers/legal-review-column-generate-drafts.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In the Add columns dialog, opened from the toolbar's **Add columns › With AI** (the 30 Nov Generate with Clavia
tab; dec.2026-12-02.review-tables-follow-the-new-design), a person describes what they want to find
("renewal terms and liability caps") and presses **Generate**, or Enter. Clavia drafts columns from the
words and adds them to the dialog's list, each tagged **Clavia**. Nothing is saved to the table: the
drafts wait in the list, where the person edits or removes them, until **Add N columns**
(legal-review-column.add-several) or **Preview on 5** (legal-review-column.preview). The dialog is for
the owner, Edit people and Legal Admins (legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns).
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-column.generate-drafts.r.drafts-join-the-list-tagged-clavia · Generate adds its drafts to the list, tagged Clavia
**When** a person presses **Generate** or Enter in the Generate box, **the system shall** have Clavia draft columns from the words, add each to the dialog's list tagged Clavia with its name, type, options and prompt, and show legal-review-column.generate-drafts.t.columns-added-to-the-list.

```rule
id: legal-review-column.generate-drafts.r.drafts-join-the-list-tagged-clavia
ears: event
uses: [legal-review-column.add-several.r.the-list-rows, legal-review-column.generate-drafts.t.columns-added-to-the-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.generate-drafts.x.three-topics]
sources:
  - pm:request-2026-11-30-review-tables.md "and **Generate** (Enter also generates). Clavia drafts columns from the words (B10) and adds them to the list tagged **Clavia**: "
  - pm:request-2026-11-30-review-tables.md "columns added to the list. Remove any you don’t want."
```

The drafts are kept only in the open dialog; closing it asks first
(legal-review-column.add-several.r.closing-with-columns-in-the-list-asks).

#### legal-review-column.generate-drafts.r.words-box-matched-meaning-small-typos · The words are matched by meaning, at most 6 columns at a time
**When** Clavia drafts from the Generate box, **the system shall** match the words by meaning with small typos forgiven, take for each topic the columns that topic needs (kinds-review-column-topic), draft at most 6 columns at a time, and list them in the order the words name their topics; when the words need more than 6, it drafts the first 6 in that order and says legal-review-column.generate-drafts.t.more-than-6, so the person may generate again for the rest.

```rule
id: legal-review-column.generate-drafts.r.words-box-matched-meaning-small-typos
ears: event
uses: [kind.review-column-topic.anything-else]
cases: [bad-input, numeric-range]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.generate-drafts.x.three-topics, legal-review-column.generate-drafts.x.a-typo, legal-review-column.generate-drafts.x.eight-columns-asked]
sources:
  - pm:request-2026-11-30-review-tables.md "The words in the box are matched by meaning, with small typos forgiven; for each topic, the columns of B3.3, at most 6 at a time, in the order the words name them. They join the list tagged Clavia."
  - pm:request-2026-11-30-review-tables.md "Small typos are forgiven."
  - pm:request-2026-11-30-review-tables.md "Do what fits"
```

Past 6 drafts, Clavia drafts what fits and says the rest can be drafted by generating again: the PM's answer to
q.legal-review-column-more-than-6-drafts (group 7). The words
of legal-review-column.generate-drafts.t.more-than-6 are ours, after the request's N columns added line (group 1).

#### legal-review-column.generate-drafts.r.a-failed-draft-keeps-the-list-and-the-words · A draft that fails keeps the list and the words, with Try again
**If** Clavia's drafting fails or does not answer after Generate, **then the system shall** keep the list as it was and the words in the box, and show in the dialog legal-review-column.generate-drafts.t.couldnt-draft with **Try again**, which drafts from the same words once more.

```rule
id: legal-review-column.generate-drafts.r.a-failed-draft-keeps-the-list-and-the-words
ears: unwanted
uses: [legal-review-column.generate-drafts.t.couldnt-draft]
cases: [call-fails]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.generate-drafts.x.drafting-fails]
sources:
  - pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)"
  - pm:request-2026-11-30-review-tables.md "Small typos are forgiven."
```

It answers q.legal-review-column-generate-fails (group 6): as a table start
that fails, the work is kept, Try again is offered, and the person's words stay. The line's words are ours (group 1).

#### legal-review-column.generate-drafts.r.examples-liability-caps-governing-law-termination · The columns three descriptions give
**When** the Generate box holds "liability caps, governing law and termination for convenience", **the system shall** draft Liability cap, Governing law, Termination rights and Exit without cause; for "payment terms and audit rights", Payment terms and Audit rights; and for "data protection", Sub-processors, Breach notice, International transfers and Data location.

```rule
id: legal-review-column.generate-drafts.r.examples-liability-caps-governing-law-termination
ears: event
uses: [kind.review-column-topic.liability-caps, kind.review-column-topic.governing-law, kind.review-column-topic.termination, kind.review-column-topic.payment, kind.review-column-topic.insurance-audit-service-levels, kind.review-column-topic.data-protection-topics]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.generate-drafts.x.three-topics, legal-review-column.generate-drafts.x.data-protection]
sources:
  - pm:request-2026-11-30-review-tables.md "→ Liability cap, Governing law, Termination rights, Exit without cause. "
  - pm:request-2026-11-30-review-tables.md "→ Payment terms, Audit rights. "
  - pm:request-2026-11-30-review-tables.md "→ Sub-processors, Breach notice, International transfers, Data location."
```

#### legal-review-column.generate-drafts.r.topic-clavia-no-column-becomes-free · A topic with no column of its own becomes one Free text column
**When** the words name a topic that no topic row of kinds-review-column-topic covers, **the system shall** draft one Free text column named from the topic, with a prompt Clavia writes for it.

```rule
id: legal-review-column.generate-drafts.r.topic-clavia-no-column-becomes-free
ears: event
uses: [kind.review-column-topic.anything-else]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.generate-drafts.x.non-solicitation]
sources:
  - pm:request-2026-11-30-review-tables.md "A topic Clavia has no column for becomes one Free text column named from it, with a written prompt."
```

#### legal-review-column.generate-drafts.r.adds-even-when-the-table-has-such-a-column · Generate drafts a column even when the table has one like it
**When** a draft is like a column the table already has, by name or prompt, **the system shall** still add it to the list tagged Clavia, so the person sees it and decides there; this is the one flow that does not use the table's own column for a topic (legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used).

```rule
id: legal-review-column.generate-drafts.r.adds-even-when-the-table-has-such-a-column
ears: event
uses: [legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used, legal-review-column.add-several.r.names-must-unique-table-list-already]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.generate-drafts.x.governing-law-is-already-there]
sources:
  - pm:request-2026-11-30-review-tables.md "It adds what it finds **even when the table already has such a column**, so the person decides in the list."
  - pm:request-2026-11-30-review-tables.md "S10 Generate adds what it finds even if the table already has that column (tagged Clavia)."
```

#### legal-review-column.generate-drafts.r.clavia-adds-finds-even-table-already · Generate never touches the table's own columns
**While** it drafts, **the system shall** have Clavia leave the table's own columns as they are: it never removes, renames or changes one, and a draft like one of them stands beside it in the list only.

```rule
id: legal-review-column.generate-drafts.r.clavia-adds-finds-even-table-already
ears: state
uses: [legal-review-column.f.name, legal-review-column.f.prompt]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.generate-drafts.x.governing-law-is-already-there]
sources:
  - pm:request-2026-11-30-review-tables.md "so the person sees it and decides; it never removes or changes the table's own columns."
```

#### legal-review-column.generate-drafts.r.under-3-characters-keeps-focus · Under 3 characters, Generate does nothing
**If** the Generate box holds fewer than 3 characters when Generate or Enter is pressed, **then the system shall** draft nothing and keep the focus in the box.

```rule
id: legal-review-column.generate-drafts.r.under-3-characters-keeps-focus
ears: unwanted
uses: []
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.generate-drafts.x.two-letters, legal-review-column.generate-drafts.x.three-topics]
sources:
  - pm:request-2026-11-30-review-tables.md "Under 3 characters keeps focus in the box."
```

#### legal-review-column.generate-drafts.r.nothing-usable-couldnt-find-anything-look · Words with nothing to find draft nothing
**If** the words name nothing Clavia can look for, **then the system shall** draft no column, never making one up from noise, and show legal-review-column.generate-drafts.t.nothing-to-look-for.

```rule
id: legal-review-column.generate-drafts.r.nothing-usable-couldnt-find-anything-look
ears: unwanted
uses: [legal-review-column.generate-drafts.t.nothing-to-look-for]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.generate-drafts.x.noise, legal-review-column.generate-drafts.x.a-typo]
sources:
  - pm:request-2026-11-30-review-tables.md "Nothing usable: "
  - pm:request-2026-11-30-review-tables.md "I couldn’t find anything to look for in that. Name what to find, such as notice period or governing law."
  - pm:request-2026-11-30-review-tables.md "Clavia never makes up columns from noise."
```

## 3. Examples

```example
id: legal-review-column.generate-drafts.x.drafting-fails
rules: [legal-review-column.generate-drafts.r.a-failed-draft-keeps-the-list-and-the-words]
case: call-fails
states: []
given:
  - Matt's Add columns list holds Audit rights; he types "liability and termination" in the Generate box
when: he presses Generate, and Clavia's drafting does not answer
then:
  - the list still holds only Audit rights, the words stay in the box, and the dialog reads Clavia couldn’t draft columns just now. with Try again
  - after Try again the drafts join the list, tagged Clavia
proof: none
```

```example
id: legal-review-column.generate-drafts.x.eight-columns-asked
rules: [legal-review-column.generate-drafts.r.words-box-matched-meaning-small-typos]
case: numeric-range
states: []
given:
  - Matt's Add columns list is empty
when: he types "renewal, liability, termination and data protection" and presses Generate
then:
  - the first 6 drafts, renewal's then liability's and so on in the words' order, join the list tagged Clavia
  - the message reads 6 columns added to the list. Remove any you don’t want. Generate again for the rest.
proof: none
```

```example
id: legal-review-column.generate-drafts.x.three-topics
rules: [legal-review-column.generate-drafts.r.drafts-join-the-list-tagged-clavia, legal-review-column.generate-drafts.r.words-box-matched-meaning-small-typos, legal-review-column.generate-drafts.r.examples-liability-caps-governing-law-termination, legal-review-column.generate-drafts.r.under-3-characters-keeps-focus]
case: happy path
states: []
given:
  - Matt has Edit on Supplier renewals and opens Add columns
when: he types "liability caps, governing law and termination for convenience" in the Generate box and presses Enter
then:
  - the list holds Liability cap, Governing law, Termination rights and Exit without cause, in that order, each tagged Clavia
  - the message reads "4 columns added to the list. Remove any you don’t want."
  - nothing is added to the table until Matt presses Add 4 columns or Preview on 5
proof: none
```

```example
id: legal-review-column.generate-drafts.x.data-protection
rules: [legal-review-column.generate-drafts.r.examples-liability-caps-governing-law-termination]
case: happy path
states: []
given:
  - Matt's Add columns list is empty
when: he generates from "payment terms and audit rights", then from "data protection"
then:
  - the list holds Payment terms and Audit rights, then Sub-processors, Breach notice, International transfers and Data location
proof: none
```

```example
id: legal-review-column.generate-drafts.x.a-typo
rules: [legal-review-column.generate-drafts.r.words-box-matched-meaning-small-typos, legal-review-column.generate-drafts.r.nothing-usable-couldnt-find-anything-look]
case: bad-input
states: []
given:
  - Matt opens Add columns
when: he generates from "governng law"
then:
  - Governing law is drafted, tagged Clavia; the typo is forgiven
proof: none
```

```example
id: legal-review-column.generate-drafts.x.non-solicitation
rules: [legal-review-column.generate-drafts.r.topic-clavia-no-column-becomes-free]
case: happy path
states: []
given:
  - Matt opens Add columns
when: he generates from "non-solicitation"
then:
  - one Free text column, Non-solicitation, joins the list with a prompt Clavia wrote, such as "Does the agreement stop either party hiring the other's staff? If so, for how long?"
proof: none
```

```example
id: legal-review-column.generate-drafts.x.governing-law-is-already-there
rules: [legal-review-column.generate-drafts.r.adds-even-when-the-table-has-such-a-column, legal-review-column.generate-drafts.r.clavia-adds-finds-even-table-already]
case: happy path
states: []
given:
  - Supplier renewals already has a Governing law column that Grace added
when: Matt generates from "governing law and payment terms"
then:
  - Governing law and Payment terms join the list, tagged Clavia
  - the table's Governing law column is not changed, renamed or removed
proof: none
```

```example
id: legal-review-column.generate-drafts.x.two-letters
rules: [legal-review-column.generate-drafts.r.under-3-characters-keeps-focus]
case: empty-input
states: []
given:
  - Matt's Generate box holds "ab"
when: he presses Generate
then:
  - nothing is drafted and the focus stays in the box
proof: none
```

```example
id: legal-review-column.generate-drafts.x.noise
rules: [legal-review-column.generate-drafts.r.nothing-usable-couldnt-find-anything-look]
case: bad-input
states: []
given:
  - Matt opens Add columns
when: he generates from "asdf qwer"
then:
  - no column is drafted
  - the message reads "I couldn’t find anything to look for in that. Name what to find, such as notice period or governing law."
proof: none
```

## 4. Ripple
None: drafts are kept only in the open dialog and change no stored record.

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; Generate writes nothing stored, so no reading is touched.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.generate-drafts.k.same-time | same-time | n/a: drafts live in one person's open dialog; two people generating at once each get their own list, and the table's names are checked only when one adds (legal-review-column.add-several.r.names-must-unique-table-list-already) |
| legal-review-column.generate-drafts.k.copy | copy | n/a: drafts are not stored, so nothing is copied |
| legal-review-column.generate-drafts.k.outside | outside | n/a: the words go to Clavia's model inside the company's platform, as every chat turn does, and nothing is sent to anyone (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-column.generate-drafts.k.who-may | who-may | legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns |
| legal-review-column.generate-drafts.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-column.generate-drafts.k.time | time | n/a: drafting answers in the dialog and nothing waits on a clock |
| legal-review-column.generate-drafts.k.empty-input | empty-input | legal-review-column.generate-drafts.r.under-3-characters-keeps-focus |
| legal-review-column.generate-drafts.k.bad-input | bad-input | legal-review-column.generate-drafts.r.nothing-usable-couldnt-find-anything-look |
| legal-review-column.generate-drafts.k.deleted-link | deleted-link | legal-review-table.r.losing-access-closes-the-table-with-its-message |
| legal-review-column.generate-drafts.k.read-cap | read-cap | legal-review-column.generate-drafts.r.words-box-matched-meaning-small-typos |
| legal-review-column.generate-drafts.k.numeric-range | numeric-range | legal-review-column.generate-drafts.r.words-box-matched-meaning-small-typos |
| legal-review-column.generate-drafts.k.call-fails | call-fails | legal-review-column.generate-drafts.r.a-failed-draft-keeps-the-list-and-the-words |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.generate-drafts.t.columns-added-to-the-list | screen.review-add-columns-dialog.generate | N columns added to the list. Remove any you don’t want. | the drafts are in the dialog's list only; nothing is in the table until Add N columns or Preview on 5 | legal-review-column.generate-drafts.r.drafts-join-the-list-tagged-clavia | yes |
| legal-review-column.generate-drafts.t.nothing-to-look-for | screen.review-add-columns-dialog.generate | I couldn’t find anything to look for in that. Name what to find, such as notice period or governing law. | no column is drafted; the words stay in the box for the person to change | legal-review-column.generate-drafts.r.nothing-usable-couldnt-find-anything-look | yes |
| legal-review-column.generate-drafts.t.more-than-6 | screen.review-add-columns-dialog.generate | 6 columns added to the list. Remove any you don’t want. Generate again for the rest. | the first 6 drafts, in the order the words name their topics, are in the dialog's list; nothing else is drafted until the person generates again | legal-review-column.generate-drafts.r.words-box-matched-meaning-small-typos | yes |
| legal-review-column.generate-drafts.t.couldnt-draft | screen.review-add-columns-dialog.generate | Clavia couldn’t draft columns just now. Try again | the list and the words in the box stay as they were; Try again drafts from the same words | legal-review-column.generate-drafts.r.a-failed-draft-keeps-the-list-and-the-words | yes |
| legal-review-column.generate-drafts.t.box-hint | screen.review-add-columns-dialog.generate-box | "Describe what you want to find, e.g. renewal terms and liability caps" | the words are matched by meaning, at most 6 columns at a time | legal-review-column.generate-drafts.r.words-box-matched-meaning-small-typos | yes |

## 8. Open questions

```question
id: q.legal-review-column-more-than-6-drafts
blocks: [legal-review-column.generate-drafts.r.words-box-matched-meaning-small-typos]
ask: The words name topics that need more than 6 columns ("renewal, liability, termination and data protection"). What does Generate do?
options: [it drafts the first 6 in the order the words name them, and the message adds that more could be drafted by generating again for the rest (recommended) | it drafts the first 6 and says nothing more]
recommended: it drafts the first 6 in the order the words name them, and the message adds that more could be drafted by generating again for the rest
default_if_no_answer: it drafts the first 6 in the order the words name them, and the message adds that more could be drafted by generating again for the rest
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Do what fits": Hitansh Chandra, 2026-11-30, his answer for group 7 of the open-question groups, given for every question of the group (owner rule: past a limit, do as much as fits within it and say what was left out, never refuse the whole step; a long list shows the first part and says how many more; a control with nothing to act on is off with its reason on hover); for this question it means the recommended option: it drafts the first 6 in the order the words name them, and the message adds that more could be drafted by generating again for the rest, carried into legal-review-column.generate-drafts.r.words-box-matched-meaning-small-typos
```

```question
id: q.legal-review-column-generate-fails
blocks: [legal-review-column.generate-drafts.k.call-fails]
ask: Clavia's drafting fails or does not answer after Generate. What does the dialog show?
options: [the list stays as it was, the words stay in the box, and a line in the dialog says Clavia couldn't draft columns just now, with Try again (recommended) | the dialog closes and the person starts again]
recommended: the list stays as it was, the words stay in the box, and a line in the dialog says Clavia couldn't draft columns just now, with Try again
default_if_no_answer: the list stays as it was, the words stay in the box, and a line in the dialog says Clavia couldn't draft columns just now, with Try again
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 6 of the open-question groups, given for every question of the group (owner rule: as the start's answer: keep showing the work while it looks again briefly, keep what was made and offer Try again for the step that failed (or take away a half-made copy), end with one short error in place, keep the person's words, and never make a second copy on a retry); for this question it means the recommended option: the list stays as it was, the words stay in the box, and a line in the dialog says Clavia couldn't draft columns just now, with Try again, carried into legal-review-column.generate-drafts.r.a-failed-draft-keeps-the-list-and-the-words (new), legal-review-column.generate-drafts.k.call-fails
```
