---
id: chat-turn.cite-a-source
kind: action
thing: chat-turn
verb: domain
title: Cite the source of every value and every claim, as a chip
feature: feat.chat-how-it-asks.scope.citations
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Cite the source of every value and every claim, as a chip

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-cite-a-source.md](../../answers/chat-turn-cite-a-source.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Every value Clavia states and every claim it makes carries where it came from, as a small chip in
the running text: the record's own short name and a glyph for the kind of source it is. The pointer
on the chip says what kind of source it is and the words it was read from. A chip never looks like a
link, because what it offers is the reading and not a page to go to.

**Nothing of this is built**, and the record names in her PRD are sample data. What a particular
claim rests on is the flow's own; this page is the chip. Her fifteenth principle is why it exists:
a draft from a thin source must not read like one from a strong source.

## 2. Rules

#### chat-turn.cite-a-source.r.every-value-and-every-claim-says-where-it-came-from · Every value and every claim says where it came from
**When** Clavia states a value or makes a claim, **the system shall** say where it came from, through the source it was actually read from.

```rule
id: chat-turn.cite-a-source.r.every-value-and-every-claim-says-where-it-came-from
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.cite-a-source.x.a-value-carries-its-chip]
sources:
  - pm:request-2026-12-02-chat-flows.md "Say where every value and every claim came from, and what it costs if that is wrong."
  - pm:request-2026-12-02-chat-flows.md "Used by: every message that states a value or a clause."
```

**And what it costs if that is wrong.** Her principle puts the cost beside the source, which is why
a field card says what it costs to be wrong and a draft's hand-over says where the numbers came
from. Those are the drafting pages'; the chip is the mark that carries the source itself.

#### chat-turn.cite-a-source.r.the-chip-carries-a-short-name-and-a-glyph · The chip carries the record's own short name and a glyph for the kind of source
**When** a citation is drawn, **the system shall** show a chip holding the record's own short name and a 12px glyph of the source, at 22px in running text and 20px in a list.

```rule
id: chat-turn.cite-a-source.r.the-chip-carries-a-short-name-and-a-glyph
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.cite-a-source.x.a-value-carries-its-chip]
sources:
  - pm:request-2026-12-02-chat-flows.md "A chip carrying the record's short name (deal sheet, our standard, template) and a 12px source glyph; 22px in running text, 20px in lists."
  - pm:request-2026-12-02-chat-flows.md "Where this PRD and the artifact disagree on a measurement, the artifact wins and the PRD is corrected"
```

#### chat-turn.cite-a-source.r.the-pointer-says-the-kind-of-source-and-the-words-read · The pointer says what kind of source it is and the words it was read from
**When** the pointer rests on a chip, **the system shall** show, in a tooltip up to 260px wide, what kind of source it is and the words the value or the claim was read from.

```rule
id: chat-turn.cite-a-source.r.the-pointer-says-the-kind-of-source-and-the-words-read
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.cite-a-source.x.the-pointer-shows-the-words-it-was-read-from]
sources:
  - pm:request-2026-12-02-chat-flows.md "the pointer shows a tooltip up to 260px wide with what kind of source it is and the words it was read from. Never a hyperlink look."
  - pm:request-2026-12-02-chat-flows.md "The sentence saying what kind of source it is, and the words it was read from, is on the pointer, in a tooltip up to 260px wide."
```

#### chat-turn.cite-a-source.r.a-chip-never-looks-like-a-link · A chip never looks like a link
**The system shall** draw a chip as a chip and **shall not** give it the look of a hyperlink.

```rule
id: chat-turn.cite-a-source.r.a-chip-never-looks-like-a-link
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.cite-a-source.x.a-value-carries-its-chip]
sources:
  - pm:request-2026-12-02-chat-flows.md "Never a hyperlink look."
```

#### chat-turn.cite-a-source.r.a-glyph-the-sprite-lacks-is-added-before-it-is-cited · A source whose glyph the sprite lacks has it added before it is cited
**If** a source's mark is not in the sprite, **then the system shall** have it added to the sprite before a chip for that source is drawn, because a mark the sprite lacks does not render at all.

```rule
id: chat-turn.cite-a-source.r.a-glyph-the-sprite-lacks-is-added-before-it-is-cited
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: edge
questions: []
examples: [chat-turn.cite-a-source.x.a-new-source-needs-its-mark-first, chat-turn.cite-a-source.x.a-value-carries-its-chip]
sources:
  - pm:request-2026-12-02-chat-flows.md "Icons. One sprite, referenced by name; a brand or source mark not in the sprite does not render, so a new mark is added to the sprite list first."
```

#### chat-turn.cite-a-source.r.a-hedged-value-is-cited-as-a-proposal · A value read out of a sentence carries that sentence, and a hedge in it makes the value a proposal
**Where** a value was read out of a sentence rather than a cell, **the system shall** show the sentence beside the value, and **if** that sentence hedges it, **then shall** mark the value a proposal rather than a number.

```rule
id: chat-turn.cite-a-source.r.a-hedged-value-is-cited-as-a-proposal
ears: optional
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.cite-a-source.x.a-hedge-makes-it-a-proposal]
sources:
  - pm:request-2026-12-02-chat-flows.md "A sentence is not a cell. Values written in the body of an email carry the sentence they came from, shown beside them"
```

Which values come out of a sentence at all is chat-thread.draft-from-a-file-of-values; this rule is
how such a value is cited.

#### chat-turn.cite-a-source.r.a-citation-is-free-of-the-readers-permissions · A chip names its record, and quotes the words read from it, whatever the reader may open themselves
**The system shall** let a chip name the record a value or a claim was read from, and let its tooltip hold the words read from that record, whether or not the reader could open that record themselves.

```rule
id: chat-turn.cite-a-source.r.a-citation-is-free-of-the-readers-permissions
ears: ubiquitous
uses: []
cases: [who-may, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-12-02.a-citation-is-free-of-the-readers-permissions
level: main
questions: []
examples: [chat-turn.cite-a-source.x.a-chip-names-a-record-the-reader-cannot-open]
sources:
  - pm:answers.md "for citations let it be free around permissions"
```

**This is not what the book recommended, and she chose it with the cost stated.** The recommendation
was the narrow reading: a claim resting on something the reader may not open says so without naming
or quoting it. She chose the wide one. The cost, plainly: this widens what a reader is shown through
a surface rather than through a permission. Nothing about what they may open has changed — the agent
reached the record through a connected account that could, and the chip then shows them its name and
its words — so what the chip adds is a way round a document permission, and a tooltip is now that
way round. prd-work/findings/part-1-chat.md records it as F-2026-12-02-788415.

**Her ruling of 2026-11-18 is untouched by this, and that is checkable.** Every read uses the
signed-in person's own permissions (`pm:request-2026-11-18-chat-prd.md "the signed-in person's own, everywhere"`),
and this answer does not move it: what changed is what a reply may show about something Clavia read,
not what the reader may open or read for themselves.

**It sits against her own decision 6, which is still open.** That is
q.chat-thread-redline-who-may-redline-what, on chat-thread.redline-against-a-playbook: a person may
redline only documents they can already open, which is the narrow reading of the same boundary this
rule takes the wide reading of. For one record the two cannot both hold as written — the chip may
quote the words of a contract that the same person may not have redlined — so decision 6's answer has
to say whether reading is narrower than citing. Nothing on this page settles that, and nothing here
pretends it is settled.

## 3. Examples

```example
id: chat-turn.cite-a-source.x.a-value-carries-its-chip
rules: [chat-turn.cite-a-source.r.every-value-and-every-claim-says-where-it-came-from, chat-turn.cite-a-source.r.the-chip-carries-a-short-name-and-a-glyph, chat-turn.cite-a-source.r.a-chip-never-looks-like-a-link, chat-turn.cite-a-source.r.a-glyph-the-sprite-lacks-is-added-before-it-is-cited]
case: time
states: []
given:
  - a reply stating a term read out of their sheet and a governing law from our own standard
when: the reply is drawn
then:
  - each of the two carries a chip with that record's own short name and the glyph of its kind
  - the chips are 22px in the running text and 20px in the Filled and Left blank lists
  - neither is underlined or coloured like a link
  - every glyph used is one the sprite holds, so none of them fails to render
proof: none
```

```example
id: chat-turn.cite-a-source.x.the-pointer-shows-the-words-it-was-read-from
rules: [chat-turn.cite-a-source.r.the-pointer-says-the-kind-of-source-and-the-words-read]
case: copy
states: []
given:
  - a chip on a value read out of a spreadsheet
when: the pointer rests on it
then:
  - a tooltip up to 260px wide says what kind of source it is and the words the value was read from
  - nothing is opened and nowhere is navigated to
proof: none
```

```example
id: chat-turn.cite-a-source.x.a-new-source-needs-its-mark-first
rules: [chat-turn.cite-a-source.r.a-glyph-the-sprite-lacks-is-added-before-it-is-cited]
case: deleted-link
states: []
given:
  - a value read from a source whose brand mark is not in the sprite
when: the reply would cite it
then:
  - the mark is added to the sprite first, because a name the sprite lacks renders nothing
  - the chip then carries the source's short name and that mark
proof: none
```

```example
id: chat-turn.cite-a-source.x.a-hedge-makes-it-a-proposal
rules: [chat-turn.cite-a-source.r.a-hedged-value-is-cited-as-a-proposal]
case: who-may
states: []
given:
  - a value a salesperson wrote in the body of an email, in a sentence that hedges it
when: that value is shown
then:
  - the sentence it came from is shown beside it
  - the value is marked a proposal rather than a number
  - the same value written in a cell of a sheet is not marked a proposal
proof: none
```

```example
id: chat-turn.cite-a-source.x.a-chip-names-a-record-the-reader-cannot-open
rules: [chat-turn.cite-a-source.r.a-citation-is-free-of-the-readers-permissions]
case: who-may
states: []
given:
  - a reply to Mo states a cap read out of a deal sheet that Mo himself has no access to, which the agent reached through a connected account that has
when: the reply is drawn for Mo
then:
  - the chip carries that deal sheet's own short name, as it would for anybody else
  - resting the pointer on it shows the words the cap was read from
  - nothing is opened and Mo is given no route into the deal sheet itself
  - the same chip and the same words are shown to a reader who could open it
proof: none
```

## 4. Ripple
None: it sets no link row of this book. What a chip points into is the record it names, and opening
the clause a chip cites is canvas.open-the-clause-a-chip-cites.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to
them is chat-thread.reach.running-turn, on the conversation. A chip is drawn with the words it sits
in, so it is never half-written on its own.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.cite-a-source.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.cite-a-source.k.copy | copy | n/a: a chip is never copied as a record; copying a reply's words is screen.bot-turn.copy and writes to the clipboard only |
| chat-turn.cite-a-source.k.outside | outside | n/a: a chip sends nothing. What it names may have come from outside, and that read is the flow's |
| chat-turn.cite-a-source.k.who-may | who-may | chat-turn.cite-a-source.r.a-citation-is-free-of-the-readers-permissions |
| chat-turn.cite-a-source.k.time | time | chat-turn.cite-a-source.x.a-value-carries-its-chip |
| chat-turn.cite-a-source.k.empty-input | empty-input | n/a: a chip with no source is never drawn; a value with no source is a gap, which the page marks in amber instead (chat-turn.show-a-draft-and-its-fields.r.each-value-is-underlined-in-the-ink-of-its-source) |
| chat-turn.cite-a-source.k.deleted-link | deleted-link | chat-turn.cite-a-source.x.a-new-source-needs-its-mark-first |
| chat-turn.cite-a-source.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.cite-a-source.k.outside-value | outside-value | n/a: nothing goes out of the app from a chip |
| chat-turn.cite-a-source.k.outside-must-not-hold | outside-must-not-hold | chat-turn.cite-a-source.r.a-citation-is-free-of-the-readers-permissions |
| chat-turn.cite-a-source.k.keyboard | keyboard | q.chat-asks-cite-by-keyboard |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-turn.cite-a-source.t.the-chip | screen.bot-turn.cite | the record's own short name, with a glyph | which record the value or the claim beside it was read from, so a thin source cannot read like a strong one | chat-turn.cite-a-source.r.the-chip-carries-a-short-name-and-a-glyph | yes |
| chat-turn.cite-a-source.t.the-tooltip | screen.bot-turn.cite | what kind of source it is, and the words it was read from | the reading itself, in up to 260px: not a way into the record but the sentence the claim rests on | chat-turn.cite-a-source.r.the-pointer-says-the-kind-of-source-and-the-words-read | yes |

## 8. Open questions

```question
id: q.chat-asks-cite-by-keyboard
blocks: [chat-turn.cite-a-source.k.keyboard]
ask: What a chip's source is and the words it was read from are on the pointer. A person on the keyboard alone has no pointer. How is a chip's tooltip reached without one?
options: [each chip is focusable and its tooltip shows on focus as it does on hover | the chips of a reply are listed under it, with their sources written out, so nothing is only on hover | the tooltip is pointer-only, and the same reading is in the reply's own words]
recommended: each chip is focusable and its tooltip shows on focus as it does on hover
default_if_no_answer: each chip is focusable and its tooltip shows on focus as it does on hover
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-cite-a-source-the-reader-may-not-open
blocks: [chat-turn.cite-a-source.r.a-citation-is-free-of-the-readers-permissions]
ask: A chip names a record and its tooltip holds the words read from it. Her open decision 6 says a person may redline only documents they can already open. May a chip name, and quote, a record the reader cannot open themselves?
options: [no: a claim resting on something the reader may not open says so without naming or quoting it | yes: the agent read it on their behalf, so the chip names and quotes it | the chip names it and the tooltip holds no words from it]
recommended: no: a claim resting on something the reader may not open says so without naming or quoting it
default_if_no_answer: wait
door: one-way
level: main
who: [product, legal]
status: answered
answer: yes: the agent read it on their behalf, so the chip names and quotes it — pm:answers.md "for citations let it be free around permissions". Apoorva Ankit on 2026-12-02, carried by dec.2026-12-02.a-citation-is-free-of-the-readers-permissions. **She chose against the recommendation, with the cost stated:** the narrow reading was recommended and she took the wide one, so what a reader is shown is widened through a surface rather than through a permission. Her 2026-11-18 ruling that every read uses the signed-in person's own permissions is untouched. It sits against her own decision 6, q.chat-thread-redline-who-may-redline-what, which is not settled yet; the rule's prose says why both cannot hold as written for one record
```
