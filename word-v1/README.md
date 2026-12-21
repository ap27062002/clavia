# Clavia in Word, v1 — the right panel (prototype)

The Clavia panel that docks beside the document, copied on 2026-12-08 from
https://claude.ai/artifact/5JtSnAxNBSSYUosntxBTAN (version 1796735847-868f).

Apoorva Ankit (PM) named it the reference for the Word add-in's right panel (said in chat,
2026-12-08: "take this as the new prototype for our word add in , the right panel ... push this
into the proto folder as the new designs of the add in").

The book reads it as a screens source, quoted as `proto:word-v1/word.html "<words>"`: how the
panel is laid out, what its tabs, rows and cards are called, how each line is worded, and how it
moves. What any of it does is the PM's to decide (check K67: no `decided` rule rests on `proto`
alone). Its people, companies, clauses, figures and dates are sample data.

## Finding the panel in the file

`word.html` is the file as published: the whole Clavia prototype, not the panel alone. The panel
is **the reference**; everything else in the file is the web app as it already is, and nothing is
taken from it here.

- The panel's own page is one JavaScript string, `const SRC`, inside `script#gdd-js`. It is
  mounted as an iframe (`.gdd`) into grid column 3 of the document screen, 1194 lines and about
  175 KB once unescaped. Open the screen at route `#gdocs`.
- Its width is `--rq-side: 344px`, dragged by a 9px `col-resize` handle (`.gdd-rs`) that shows a
  1.5px `#1c438a` line at .55 opacity while hovered or held. `.shut` on the wrapper collapses the
  column to `0px`. Close posts `gdd-close` to the parent.
- **The chrome around the panel in this file is Google Docs, not Word** — a Docs menu bar, toolbar,
  ruler and outline. Only the drawer is the reference. How Word's own task pane frames it is not
  in this file and is not taken from here.

## The panel, as the code has it

**Three tabs, along the bottom, under the composer** (`nav.tabs`), not along the top:

| Tab | `data-t` | Header title | Holds |
|---|---|---|---|
| Playbook | `pb` | "Run a playbook" | the playbook list; a reading opens into `rv` |
| Chat | `ask` | *(none)* | the conversation; History opens into `hs` |
| Actions | `ac` | "Actions" | the action list; two actions open into `up` |

Chat is the tab selected when the panel opens. The sub-views light their parent's tab: `rv` lights
Playbook, `hs` lights Chat, `up` lights Actions. **There is no Document tab.** The file's own
`claude:search` description still says "Document, Ask and Actions tabs" — that description is
stale and does not match the markup. Do not quote it.

The header (`.top`) carries, left to right: Back, the title, New chat, History, Close. Back is
added by script and returns `rv`→`pb`, `up`→`ac`, `hs`→`ask`. A reading also gets a Run again
button beside the title.

The composer sits above the nav on every tab: a one-line box that grows to 88px, placeholder
**"Catch me up on this draft"**, and four controls — Attach, Improve with AI, Dictate, Send.
Chat's empty state is the quill over **"Ask Clavia"**.

## The six playbooks

`Mutual NDA` (marked **Suggested**) · `Commercial MSA` · `Letter of authorisation` ·
`SaaS subscription agreement` · `Data processing addendum` · `Professional services / SOW`,
each with a one-line description, over a "Search playbooks" box with a `/` shortcut.

## The fourteen actions

Searchable, and filtered by a menu of **All actions · Review · Draft · Edit**. The group of each
is in `GR`.

| Action | Group | One-liner in the row |
|---|---|---|
| Redline against a playbook | Review | Mark this document up against one of our playbooks |
| Redline against a document | Review | Upload a document and redline this one against it |
| Ripple check | Review | See what your changes break or leave open in other clauses |
| Read as the other side | Review | The loopholes they could use against you, each with a fix |
| Summarise the document | Review | A one-page summary of parties, terms and open points |
| Extract dates and obligations | Review | Every deadline and who owes what, in one list |
| Check defined terms | Review | Terms used but not defined, or defined but never used |
| Draft a template | Draft | Answer a few questions and draft your choices into a template |
| Fill a template | Draft | Upload reference documents and fill this one from them |
| Create artifacts | Draft | Turn this document into a checklist, summary or page |
| Proofread | Edit | Spelling, grammar, punctuation and incomplete text |
| Redact | Edit | Remove names, figures and dates from this document |
| Translate | Edit | This document in French, German or Spanish |
| Rewrite in plain English | Edit | Say the same thing in words anyone can read |

## How a row runs

The dispatcher is one line at the end of the script, and the order decides everything:

1. a playbook row → the reading (`open`)
2. `Read as the other side` → `othStart`
3. `Redact` → `redStart`
4. anything in `WF` (the other ten) → `wfStart`
5. `Redline against a document`, `Fill a template` → `upOpen`, the upload page
6. anything else → `actionRun` — **never reached** (see Prototype defects)

**A playbook reading** (`rv`) draws a proportional bar of the tier counts, a clause list that
fills in one row at a time with a "Gathering edits — n of m" footer, search, and a filter by tier.
A clause opens to its reason, a "View playbook clause" disclosure, and a Starting position card
with the word-level diff and **Edit with AI · Apply**; applied, it reads **Applied · Undo**. Each
playbook names its own tiers: the SaaS reading uses *we do not sign / below where we open /
better than ours*, the NDA reading *unacceptable / missing / meets our position*.

**A question first.** Six of the ten `WF` actions ask before they run, in a card docked just above
the composer: numbered options picked by click or by number key, Escape to stop. Over four options
the list shows four and scrolls. `Draft a template` asks three (effective date, payment terms,
governing law) with a "1 of 3" pager and a "Keep the rest and draft" row. Stopping says
"Stopped. Run it again from Actions whenever you are ready."

**Then the chain of thought** — named steps tick over one by one, about 650ms apart, then collapse
to a single line you can reopen — and the answer.

**Changes come as cards**: Inserted / Replaced / Deleted, the clause, the diff, a why-line, and
**Reject · Accept**; under them a bar reads "n of m left" with **Reject all · Accept all**, and
clearing them all says "All edits reviewed." (or "All fixes reviewed.").

**The upload page** has a "Supporting files" drop zone with **Upload files** and **Vault**, a file
list with kind and size, an optional "Additional context" box, and one button — "Redline document"
or "Fill in template" — disabled until a file is there. It takes `.doc,.docx,.pdf,.rtf,.txt`.

**Redact** is the one flow that reaches out of the panel: a tick list of what it found with an
editable replacement label for each, and every tick posts `{clavia:'rdx', pv, items}` to the
parent, so the document behind the panel previews the redaction live. Durations start unticked.

**History** groups chats into Today / Earlier this week / Older, with a "Search chats" box and
"No chats found" when empty.

## Motion

Every transition and animation in the panel, so the book can quote the motion and not guess it.

**Keyframes.** `vin` — 8px up, .995 scale and a 3px blur, fading in; the panel's one entrance
animation, used at four lengths: `.45s` for a view and the composer, `.35s` for a docked question
card, `.3s` for an uploaded file row and an answered-question summary, `.25s` for a clause's
detail, `.18s` for a menu. `pp` — a .22s pop from .7 scale, on the composer's Improve-with-AI and
Attach buttons as the box fills. `cotin` — a .3s 3px rise on each chain-of-thought step as it
appears. `rvsp` and `cotspin` — .8s linear spins, the pending-clause dot and the running step.
All five use `cubic-bezier(.45,0,.2,1)` or `(.32,.72,0,1)` except the two spins, which are linear.

**The composer morph** is scripted, not declared: on focus and blur the box measures its old and
new height, pins the old one, then animates to the new over `.32s cubic-bezier(.32,.72,0,1)`,
matching the `border-radius` transition in the CSS.

**The bottom nav condenses.** 1.8s after it loads, and 500ms after the pointer leaves, `.cmp` goes
on: the selected tab's label collapses to `max-width:0` and slides 4px left, and the whole track
scales to .88 — `.4s`–`.5s cubic-bezier(.45,0,.2,1)` on padding, min-width, height, transform and
the icon's own width and height, with opacity at `.28s`–`.3s`. Pointer or focus brings it back.

**The rest**, by feel: a .18s background on every row, with the playbook and action icons
cross-fading to a play glyph on hover (`.18s` opacity, `.22s cubic-bezier(.45,0,.2,1)` transform);
`.35s cubic-bezier(.22,.8,.24,1)` on the tier bar's segments as the reading fills; `.2s
cubic-bezier(.32,.72,0,1)` on a clause chevron and `.2s` rotate on the chain-of-thought chevron;
`.25s` opacity and a 4px rise as a change card leaves; `.15s` on the drop zone, the buttons, the
tick boxes and the resize handle's line; `.12s` on a checkbox.

**Reduced motion is honoured**, twice — `@media (prefers-reduced-motion:reduce)` kills every
animation and transition, once globally and once scoped to `.w`.

## Prototype defects — do not copy into the product

Two things in the file are the prototype's own faults, not decisions. They are written down here
so nobody quotes them as the design.

1. **A whole set of questions is dead code.** `actionRun` and its `QA` map are unreachable: every
   one of the fourteen rows is caught by an earlier branch of the dispatcher. So the `QA` wording
   is stale and disagrees with the wording that actually shows. `QA` asks the playbook question
   with four options, SaaS first; the live `WPB` list has six, **Commercial MSA first, marked
   "closest fit"**. `QA` offers Create artifacts as *Checklist / Summary / Page*; the live list is
   *Issues list / Memo / Executive summary / Email to send the redline with / Negotiation map /
   Deck outline*. **Quote the live wording, never `QA`.** (`DONE` is still live — four `WF`
   answers read from it.)
2. **The selected-tab pill does not glide, it jumps.** `.w .gl` declares
   `transition-property:transform,width,height,border-radius` and no `transition-duration`
   anywhere, so the duration is `0s` and nothing animates — even though the script sets the
   transition off and on around each move and re-places the pill for 800ms expecting a glide. The
   intent is plainly a glide; the file does not show one.

## What the PM typed wins

Where this file disagrees with what the PM typed, her words win. It is the look, the wording and
the motion of the panel, not a ruling on behaviour. A behaviour shown here that her words do not
describe is not taken from here — it is a question for her, with the prototype's way as the
recommended option. The same rule as `prototype/slack-v2` and `prototype/teams-v1`.

Where it disagrees with a decision already written down — in particular
`prd/decisions/dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation.md`, a
one-way door — the written decision wins until the PM reopens it.

## Not built from here

`word.html` is not part of `build.mjs` and is not deployed. It is kept exactly as published so a
quote from it can be checked against the same bytes later.
