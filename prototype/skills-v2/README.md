# Clavia Skills, v2 — a skill written in the chat (screens reference)

The skill-creation flow and the skill document it writes, copied on 2026-12-15 from
https://claude.ai/artifact/5JtSnAxNBSSYUosntxBTAN (version 1797325495-602a).

Apoorva Ankit (PM) handed it over in chat on 2026-12-15: "this is the updated artifact of skills,
push this in the proto folder / update the proto folder".

**It is the same artifact `word-v1` points at, republished.** `word-v1/README.md` pins the same URL
at version 1796735847-868f, copied on 2026-12-08 for the Word right panel. So this is not a new
prototype; it is that one moved on, and the Word panel in it may have moved on too. Nothing in
`word-v1` is restated or revised here — if the panel matters, diff the two files rather than
assuming either is current.

The book reads it as a screens source, quoted as `proto:skills-v2/skills.html "<words>"`: how the
flow is laid out, what each card and row is called, how each line is worded. **What any of it does
is the PM's to decide** (K67: no `decided` rule rests on `proto` alone). Its people, companies,
clauses, figures and dates are sample data.

## Finding it in the file

`skills.html` is the file as published: the whole Clavia prototype, not the flow alone. Open it in
a browser and press **Features** (bottom right, 61 of them), then search "skill" — one entry, marked
New:

> **Skills** — A skill is created from a description · *Clarifying questions, then a SKILL.md beside
> the chat*

It runs at route `#chat/flow-skill` (registered at line 11384).

| What | Where |
|---|---|
| the five questions | `const SKQ`, line 8063 |
| the skill the flow writes | `const SKS`, line 8069 |
| the summary table's five labels | `const SKF`, line 8082 |
| the flow's own icons | `const SKI`, line 8083 |

## What the flow does

The person types a description — "Create a skill that checks a supplier's NDA against our playbook".
Clavia reads it as one kind of work, says which playbook already answers most of it, and asks **five
questions, one card at a time**. Each card has a pager (`1 of 5`, ‹ › and ✕), three numbered options
with one marked **Recommended**, a **Something else** free-text row, and **Skip**. Skipping takes the
recommended option — the lead-in says so: *"Skip any and I take the one marked Recommended."*

Each card's subtitle reasons from the answer before it, rather than standing alone:

| # | Question | Subtitle |
|---|---|---|
| 1 | What goes in each time? | I ask for it at the start of every run. |
| 2 | Which side are we on? | You said a supplier's NDA, so I lean to customer. |
| 3 | Where do its positions come from? | The skill concedes in the order the playbook sets. |
| 4 | What should it hand back? | The business reads the note. Legal reads the redline. |
| 5 | Which law should it assume? | — |

Then a trace — *Reasoned over the results · Wrote the skill* — with three ticked lines: wrote when to
use it, turned your answers into steps (10 steps), added the guardrails your team uses (3). The
answer names what it drafted and ends: *"It is a draft. Test it on an NDA you have already reviewed
by hand, then publish it when it reads right. Edit it beside this chat, or tell me what to change."*

The skill opens beside the chat as **`check-supplier-nda.md`**, headed by its name with an eye, a
`</>`, a download, a ▷ and **Publish**.

## The skill document, and how far it is from `src/`

This is the part that matters: **the skill in this artifact is a much larger object than the one the
prototype builds.** `src/skills.js` holds `{ name, about, asks, steps, uses, output, access, area }`.
This one holds:

| | `src/skills.js` | `skills-v2` |
|---|---|---|
| summary table | — | `f:` Input · Side · Playbook · Hands back · Law, filled from the five answers |
| when to use | `about`, one line | `desc` one line **and** `when`, with what it is *not* for |
| not for | — | `notFor:` three lines |
| what it needs | `asks:` label + kind | `needs:` four lines, carrying chips into Repository and Intake |
| steps | `steps:` | `steps:` ten, written from the answers |
| **positions table** | — | `pos:` six clauses × **Preferred · Fallback · Walk-away** |
| **escalate when** | — | `esc:` four lines |
| what it hands back | `output:` one word | `back:` three lines (redline, note, escalations) |
| **an example of the note** | — | `note:` the sign / don't-sign note, written out |
| **guardrails** | — | `guard:` three lines, the ones "your team uses" |
| versions, runs, access, area | yes | not shown |

Text carries chips in a `{{kind:label}}` shape — `{{tp:Mutual NDA (UK)}}` for a template,
`{{dc:Repository}}`, `{{ik:Intake}}` and `{{ik:RQ-1047}}` for intake — so a step or a line of
*What it needs* can point at the thing it means.

**Nothing in `src/` has been changed to match this.** The built prototype's Skills is still the
object above, with its own Settings list and its own creation chat (`skill-new.js`). Making the two
agree is a rewrite of the skill object, not a merge, and it is not started here: this folder is the
reference, saved word for word, exactly as `word-v1` and `settings-v1` were.
