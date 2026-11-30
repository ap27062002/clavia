---
id: obj-lb-playbook-clause.rename-section
kind: action
feature: feat.playbooks-build.scope.rename-section
thing: obj-lb-playbook-clause
verb: domain
title: Rename a section of a playbook
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.playbook-view.section-name]
started_by: []
touches: []
writes_fields: [obj-lb-playbook-clause.f.section, obj-lb-playbook-clause.f.modified-time]
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook]
status: draft
old_ids: []
---

# Rename a section of a playbook

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-clause-rename-section.md](../../answers/obj-lb-playbook-clause-rename-section.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
An editor types a new name over a section's name: on the section's heading on the sheet, or in the
clause list on the left (the pencil, or a double click on the name). A section is only the name its
clauses share (obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share), so a rename writes
the new name onto every clause of the section. Marked `ours:
no-code-yet`: the new name is to reach the clause rows through an editor-checked automation
(obj-lb-playbook.r.every-write-checks-the-editor). Today the browser renames them with no check
(obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself).
Op `rename_section` of the edit automation now does the rename on the server, refusing a blank or
taken name (be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "No section named "). The app has not moved onto it, so `ours: no-code-yet` stays here.

Each clause write starts obj-lb-playbook.lb-playbook-on-clause-change, which stamps the playbook's
last updated time.

## 2. Rules

#### obj-lb-playbook-clause.rename-section.r.typing-renames-every-clause-in-it · The new name is written onto every clause of the section, as it is typed
**When** an editor types a new section name, **the system shall** take the name without spaces at its ends, write it onto every clause of that section while it is typed, and save those clauses 700 ms after typing stops; the section keeps its place and its clauses keep their order.

```rule
id: obj-lb-playbook-clause.rename-section.r.typing-renames-every-clause-in-it
ears: event
uses: [obj-lb-playbook-clause.f.section]
cases: []
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook-clause.rename-section.x.risk-becomes-liability-and-risk]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/PlaybookView.tsx "const next = to.trim()"
  - fe:clavia/playbooks/PlaybookView.tsx "change((p) => p.clauses.forEach((c) => c.section === from && (c.section = next)))"
  - fe:clavia/playbooks/PlaybookView.tsx "if (keep !== name) rename(name, keep, true)"
  - fe:clavia/playbooks/usePlaybookEditor.ts "const SAVE_AFTER_MS = 700"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "if (c.section == from) updates << [recordId: c.id, clause_key: c.key, updateFields: [set('section', to)]]"
```

Two names are the same only when every letter matches, upper and lower case too: "payment" may stand
beside "Payment" (fe:clavia/playbooks/PlaybookView.tsx "if (groups.some((g) => g.name === next)) {").

#### obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved · A blank name, or one another section has, is not saved
**If** the typed name is blank, or is the name of another section of the playbook, **then the system shall** not write it; on leaving the field a taken name says "A section with that name already exists.", and the section goes back to the name it had when the field was entered, as Escape does.

```rule
id: obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved
ears: unwanted
uses: [obj-lb-playbook-clause.f.section]
cases: [bad-input, empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-clause-section-name-left-after-a-refusal]
examples: [obj-lb-playbook-clause.rename-section.x.payment-is-taken, obj-lb-playbook-clause.rename-section.x.risk-is-emptied]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks opened on 2026-11-02"
  - fe:clavia/playbooks/PlaybookView.tsx "if (!next || next === from) return !!next"
  - fe:clavia/playbooks/PlaybookView.tsx "if (!quiet) toast('A section with that name already exists.')"
  - fe:clavia/playbooks/PlaybookView.tsx "if (keep.taken) rename(name, text)"
  - fe:clavia/playbooks/playbookModel.ts "if (next !== current && sections.includes(next)) return { name: was, taken: true }"
  - fe:clavia/playbooks/PlaybookView.tsx "setText(name)"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "A section with that name already exists. Nothing was written."
```

The moment the typed name is blank or taken, the clauses go back to the old name, so the save
that follows typing writes that and never a part of the refused name
(fe:clavia/playbooks/playbookModel.ts "if (!next) return { name: was, taken: false }"). Before, each
keystroke that could stand was kept and the last of those stayed (f.playbook-section-rename-keeps-a-part-name).
A part-name the person paused on for 700 ms is still saved as typing stops
(obj-lb-playbook-clause.rename-section.r.typing-renames-every-clause-in-it), and the old name is
written back when the typed name turns out blank or taken.

#### obj-lb-playbook-clause.rename-section.r.escape-puts-the-name-back · Escape puts back the name the section had when the field was entered
**When** an editor presses Escape in a section's name, **the system shall** put back the name the section had when the field was entered, on every clause of it, and leave the field.

```rule
id: obj-lb-playbook-clause.rename-section.r.escape-puts-the-name-back
ears: event
uses: [obj-lb-playbook-clause.f.section]
cases: []
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook-clause.rename-section.x.escape-brings-risk-back]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/PlaybookView.tsx "if (name !== was.current) rename(name, was.current, true)"
```

This Escape belongs to the name field and goes no further. The canvas itself answers no Escape
(canvas.r.escape-answers-nothing).

## 3. Examples

```example
id: obj-lb-playbook-clause.rename-section.x.risk-becomes-liability-and-risk
rules: [obj-lb-playbook-clause.rename-section.r.typing-renames-every-clause-in-it]
case: happy path
states: []
given:
  - "Vendor MSA" has the section "Risk" with 3 clauses, and a section "Payment"
when: Ana types " Liability and risk " over "Risk" on its heading and stops typing
then:
  - the heading and the clause list both read "Liability and risk", with no spaces at the ends
  - all 3 clauses carry the name "Liability and risk", and "Payment" is unchanged
  - read back: Ana reopens "Vendor MSA" from the Playbooks list and the section reads "Liability and risk", still first
proof: none
```

```example
id: obj-lb-playbook-clause.rename-section.x.payment-is-taken
rules: [obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved]
case: bad-input
states: []
given:
  - "Vendor MSA" has the sections "Risk" and "Payment"
when: Ana types "Payment" over "Risk", key by key, and clicks away
then:
  - a message says A section with that name already exists.
  - no clause is named "Payment" twice over; there are still two sections
  - the first section is "Risk" again, not "Paymen"
proof: none
```

```example
id: obj-lb-playbook-clause.rename-section.x.risk-is-emptied
rules: [obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved]
case: empty-input
states: []
given:
  - "Vendor MSA" has the section "Risk"
when: Ana deletes the name "Risk" key by key and clicks away
then:
  - no clause is saved with a blank section name
  - the section is "Risk" again, not "R"
proof: none
```

```example
id: obj-lb-playbook-clause.rename-section.x.escape-brings-risk-back
rules: [obj-lb-playbook-clause.rename-section.r.escape-puts-the-name-back]
case: happy path
states: []
given:
  - "Vendor MSA" has the section "Risk"
when: Ana types "Liab" over "Risk" and presses Escape
then:
  - the heading reads "Risk" again, and the field is left
  - read back: reopening "Vendor MSA" shows the section "Risk"
proof: none
```

## 4. Ripple
None: a rename changes only the section name its clauses carry; it sets no link. A version keeps the
old name in its snapshot (obj-lb-playbook-version.r.a-version-never-changes).

## 5. People part way through
None: a clause has no part-way state, and nobody moves through a playbook over time
(obj-lb-playbook-clause/00-about.md, section 4).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook-clause.rename-section.k.same-time | same-time | obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself |
| obj-lb-playbook-clause.rename-section.k.copy | copy | n/a: a rename never copies a clause |
| obj-lb-playbook-clause.rename-section.k.outside | outside | n/a: nothing leaves the app |
| obj-lb-playbook-clause.rename-section.k.who-may | who-may | obj-lb-playbook.r.every-write-checks-the-editor |
| obj-lb-playbook-clause.rename-section.k.time | time | obj-lb-playbook-clause.r.typing-saves-after-700-ms |
| obj-lb-playbook-clause.rename-section.k.part-done | part-done | obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails |
| obj-lb-playbook-clause.rename-section.k.call-fails | call-fails | obj-lb-playbook-clause.x.a-save-fails |
| obj-lb-playbook-clause.rename-section.k.changed-while-open | changed-while-open | obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved |
| obj-lb-playbook-clause.rename-section.k.input-while-busy | input-while-busy | obj-lb-playbook-clause.r.typing-saves-after-700-ms |
| obj-lb-playbook-clause.rename-section.k.empty-input | empty-input | obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved |
| obj-lb-playbook-clause.rename-section.k.deleted-link | deleted-link | obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused |

Two people at once: while Ana renames "Risk", the agent adds a clause to "Risk" from the chat. The
agent's clause keeps the old name, so the playbook then has two sections, "Risk" and the new name.
Nothing joins them (obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself).

No section of an archived playbook is renamed (obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only).

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook-clause.rename-section.t.taken | screen.playbook-view.section-name | A section with that name already exists. | the taken name is not saved, and the section goes back to its old name | obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved | yes |

## 8. Open questions

```question
id: q.obj-lb-playbook-clause-section-name-left-after-a-refusal
blocks: [obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved]
ask: A section's new name is saved as it is typed. When the person ends on a blank name, or on another section's name, and clicks away, which name is the section left with?
options: [the name it had when the field was entered, as Escape does (recommended); the last name typed that could stand, as today; keep the field open until a name that can stand is typed]
recommended: the name it had when the field was entered, as Escape does (recommended)
default_if_no_answer: the name it had when the field was entered, as Escape does (recommended)
door: two-way
who: the PM team
status: answered
answer: the first option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks opened on 2026-11-02". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```
