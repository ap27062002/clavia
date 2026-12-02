# Redlining a document against a playbook — the journey

Ten cases were put to me. They are not ten journeys. They are **one
journey with four forks**, and most of what the journey needs is already
built. This is the case for that, the flow itself, and the questions a
person has to answer before any of it is decided.

Nothing here is decided. It is a recommendation with its reasoning, so
the PM team can disagree with the reasoning rather than the conclusion.

---

## Decided

Four answers from the PM, 28 Nov. Everything below is written against
them.

**D1 · A redline is a Word file, edited in an in-house Word editor.**
Not a read-only preview and not only a clause-by-clause panel: the
marked-up document opens in an editor inside Clavia, and what leaves is
a Word file. The review page stays as the *analysis* — why each clause
was marked, what the playbook says — and the editor is where the
document itself is worked on.

**D2 · One document against several playbooks gives one redline per
playbook**, from a per-clause analysis, and the person's own direction
beats the default. Where the direction is ambiguous, Clavia asks rather
than guessing.

**D3 · A playbook run later over a document already marked up is
cumulative.** It builds on what is there rather than starting from the
original.

**D4 · Nothing is written or tagged anywhere without the person doing
it.** No redline saved back to SharePoint or the repository, no request
tagged, no record updated, unless a person presses something. This is a
rule for the whole journey, not only for write-back.

**D5 · Cumulative follows acceptance.** Confirmed 28 Nov. Playbooks that
arrive before any change has been agreed to do not stack; once changes
have been accepted in the editor, the next playbook reads the document as
it now stands. See below for why this settles D2 against D3.

### Where D2 and D3 pull against each other, and how D5 settles it

Three playbooks given **at once** produce three separate redlines (D2).
A playbook given **later** builds on what is already marked up (D3). Read
literally those are two different rules for the same pair of inputs.

The line that makes them one rule: **cumulative follows acceptance.**

- Nothing accepted yet → each playbook reads the document as it stands,
  and they do not stack. There is no basis for stacking: no change has
  been agreed to.
- Changes accepted in the editor → the document has moved on, and the
  next playbook reads the moved-on version. That is the document you are
  going to send.

So D2 describes playbooks arriving together before any judgement has been
made, and D3 describes a document that has been worked on since.

This has a consequence worth naming: **accepting a change is what makes a
document the new baseline.** It is no longer only an editing action — it
is the thing that decides what the next playbook reads. The editor should
say so quietly, because a person who accepts six changes has, without
being told, chosen the document the next analysis will run against.

---

## What is already here

Worth saying first, because it changes what this costs.

| Already built | Where |
|---|---|
| The contract review page: the document on the left clause by clause, the playbook's reading on the right, each clause marked preferred / fallback / walkaway, with the reasoning, the playbook's own wording, **and a redline that can be applied**, with or without a comment | `src/review.js` |
| Running a **different** playbook over the same document, keeping what both playbooks share, marking what the old one covered and the new one does not, and listing what the new one expects and the document lacks | `rerun()`, `review.js:1067` |
| Playbooks holding, per clause, `preferred`, `fallback`, `fallback_language` and `walkaway` — **the replacement wording is in the data already** | `src/playbooks-data.js` |
| Seven ways to bring a file in: device, folder, repository, SharePoint, Drive, OneDrive, Dropbox | `src/picker.js` |
| Tagging a playbook inline with `@` | `src/composer.js` |
| An assistant turn that shows its working step by step before it answers | `botTurn`, `app.js:3086` |
| A document artifact that is **editable in place**, with a formatting toolbar | `artifacts.js:393`, toolbar at `artifacts.js:2567` |

So the journey is mostly **gathering, pairing and routing** — getting from
a sentence in the chat to the review page, once per document. The analysis
surface exists. Case 8 (a second playbook, then a third) is `rerun()`
already.

What is **not** here, and is the real build:

- **Tracked changes in the editor** — a change that can be accepted or
  rejected one at a time, with who proposed it and why. The editor and
  its toolbar exist; the markup layer does not.
- **A Word file out** — export of that markup as a .docx the other side
  can open in Word.
- Email as a source, reading a playbook out of a spreadsheet, OCR,
  archives, and any notion of a job that outlives a turn.

---

## The ten cases are four questions

Every case is `N documents × M playbooks → redlines`. They differ on four
axes and nothing else.

| Axis | Values | Which cases |
|---|---|---|
| **Where the document comes from** | local · repository · SharePoint / Drive / OneDrive / Dropbox · an artifact already in the thread · email | 1, 2, 3, 4, 10 |
| **What the document is** | text (docx) · scan or image · archive · locked | 1, 7 |
| **What the playbook is** | an in-app playbook · a file acting as one (xlsx, pdf, doc) | 5 |
| **How many, and how they pair** | 1×1 · N×1 · 1×N · N×M · arriving across turns | 6, 7, 8, 9 |

Build ten flows and you get ten things to keep working. Build one flow
with four forks and every case above is a path through it — including the
ones nobody has thought of yet, like *a zip from SharePoint against a
playbook in a spreadsheet*, which is case 3 + 5 + 7 and should not need
its own anything.

---

## The journey

### 1 · Gather

Nothing new. The document arrives through `+` (any of the seven) or by
being in the thread already; the playbook arrives through `@`, or through
`+` when it is a file.

**Email is the one genuinely new source.** It belongs as an eighth entry
in the `+` menu, not as a flow of its own.

### 2 · Read it back, in one line

Before any work: **Clavia states the job and nothing else.**

> Three contracts against the **SaaS subscription** playbook.

This single line is the most valuable screen in the journey, because it is
where a wrong pairing is caught for free, before the work rather than
after it. It is a line in the thread, editable in place — not a modal, not
a confirmation step with a button. Being wrong here is cheap to fix and
expensive to discover later.

For `N×M` it is a short table instead of a line, one row per pairing, each
row changeable.

### 3 · Say what it cannot do, once

Everything it cannot read, open or pair is raised **together, in one
message** — never one question per file. Four kinds:

- **Locked.** Clavia never asks for a password. It names the files and
  asks the person to unlock them and add them again. (A chat is the wrong
  place for a password, and a prototype is the wrong place to teach the
  habit.)
- **A scan or a photograph.** It reads what it can, says so plainly, and
  says what that costs — see question 5.
- **An archive or a folder.** It says what is inside and how many, and
  waits before running on thirty documents.
- **Cannot tell what this is.** A spreadsheet might be a playbook or a
  schedule of fees. It asks which, once.

Anything it *can* do, it gets on with. Only the blocked parts wait.

### 4 · Work

The existing step-by-step display, per pair:

> Read the agreement · 41 clauses
> Matched them to the playbook · 12 of 14 positions found
> Compared each one · 6 depart from our position
> Drafted the changes · 6 clauses

### 5 · Produce

Per document: **the review page** that already exists, opened on the
worst clause first, with the redline ready to apply clause by clause.
In the thread, a short account of what it found and a link to each one.

For several documents, the thread gets a line per document — *Orion MSA ·
6 departures · 2 at walkaway* — so the triage happens in the chat and the
page is where you do the work.

### 6 · Keep going

The thread holds what it was given. *Now check it against the DPA
playbook* is a follow-up, not a restart — this is `rerun()`, which already
keeps shared clauses, re-marks what the new playbook does not cover, and
lists what it expects and the document lacks.

---

## The four forks

### Fork A — is this a document or a playbook?

A spreadsheet with *position · fallback · unacceptable* columns is a
playbook. A forty-page agreement is a document. Where it is plain, Clavia
decides and says so in the read-back line. Where it is not, it asks once.

### Fork B — can it be read?

| State | What happens |
|---|---|
| Text | Straight through |
| Scan / image | Read what can be read, say the confidence, and say what it costs (question 5) |
| Locked | Named, and handed back to the person. No password is ever asked for |
| Archive / folder | Expanded, counted, and confirmed before running |

### Fork C — how do they pair?

| Shape | What happens |
|---|---|
| 1 × 1 | No question. Read it back and go |
| N × 1 | No question. One redline per document |
| 1 × N | One redline **per playbook** (D2), per-clause. A direction in the prompt overrides it; an ambiguous one is asked about |
| N × M | A pairing table, proposed and changeable, then go |

The pairing itself should lean on what the playbook already says about
itself: every playbook carries a `description` written for exactly this
("a SaaS subscription agreement or master subscription agreement under
which we provide our hosted software…"). Match on that, show the match,
let it be corrected.

### Fork D — how big is this?

Past some number this stops being a turn in a conversation and becomes a
piece of work with progress and a notification. Question 9.

---

## The ten cases, mapped

| # | The case | Forks it uses | New work |
|---|---|---|---|
| 1 | Playbook + local file | B (if a scan) | — |
| 2 | Playbook + repository file | — | — |
| 3 | Playbook + cloud file | — | **Built.** A link is checked against the connector before the read-back, and connecting is offered in the thread |
| 4 | Playbook + an artifact in the thread | — | Treat an artifact as a source |
| 5 | Playbook **as a file** + any document | A | **Built.** A spreadsheet is read as a ladder; what it read is shown and agreed before use; a name that could mean either half is asked about |
| 6 | Several documents × several playbooks | C | **Built.** A pairing surface: one row per document, the reason in words, the playbook a control, and the playbook nobody is using named. A direction in the message is taken as given, and the surface only opens when something is left to settle |
| 7 | Folders, archives, locked files | B, D | **Built.** Everything that cannot be opened, read or trusted is said once, together. An archive is opened and counted but never run blind; a locked file is named and handed back and no password is asked for; a scan ends in an issues memo, not a redline |
| 8 | One document, then another playbook, then another | — | `rerun()` reached from the chat |
| 9 | One document × several playbooks at once | C | **Built.** One redline per playbook, then where the two ladders collide: the clauses both claim, the ones both would change to different wording, and the rule that accepting one is what decides what the other reads |
| 10 | A document out of an email | — | **Part built.** The mailbox is a connector and is asked for before anything is read; picking the attachment out of a thread is not built |
| 12 | **Two versions of the same agreement** — the version we sent and the one that came back. Not a redline: no ladder, no mapping, no whose-paper. What moved, including what is gone from the newer one | A | **Built** |
| 11 | **One agreement against another** — not in the original ten, and the same journey. The older document is the ladder: one rung per clause, no posture to choose, and every finding phrased as a difference from what we signed. The batch runs over it unchanged | A | **Built** |

Six of the ten need no new flow at all. The work is in the forks.

---

## What the ten cases left out

**A document measured against another document.** It came up after the
ten, and it is the same journey with a different kind of ladder rather
than an eleventh case — which is the clearest evidence the four-fork
shape is right. Fork A already asks *is this a document or a
playbook?*; this adds a third answer: *a document being used as a
playbook*.

It also splits in two, which was not obvious until it was built:
one of the pair can be a **settled agreement used as the position**,
or the two can be **versions of the same agreement**. Same two files
on the screen, two different jobs, and the second one throws away
the mapping, the paper question and the posture. Asking which it is
has to come before asking which document is the yardstick.

It brings one new decision, and it is a real one: **a signed agreement
has one rung, not three.** Everything about how the result is phrased
follows from that, and getting it wrong in either direction is
expensive — treat it as a red line and every sensible change the other
side made is marked up; treat it as a starting position with an
implied fallback and the agent invents concessions nobody agreed to.

---

## Questions still open

D1 to D4 answered the blocking four. These are what is left, and each has
a recommendation so none of them stops the work.

**1 · Scans and photographs.**
Tracked changes cannot reliably be put into an image. I recommend: read
it, say the confidence, and produce an **issues memo** rather than a
redline, offering "turn this into a Word file first" as the route to a
real one. Is a memo acceptable, or must a scan still end in something
redline-shaped?

**2 · Locked files.** Confirming: Clavia never asks for a password, and
hands those files back to the person to unlock. Any objection?

**3 · Which mailbox, and who picks the attachment?** For case 10 — does
Clavia find the document in a named thread, or does the person point at
the message?

**4 · A playbook that arrived as a spreadsheet.** I recommend using it
for this run and offering once, afterwards, to add it to Playbooks
properly — which under D4 is a button, never automatic.

**5 · How many is too many?** Where does this stop being a turn in a
conversation — ten documents, fifty? And when it does, is it a progress
line in the thread or a notification when it is done?

**6 · Who may redline what?** Any document, or only those the person can
already open? It matters most for the repository, where the vault holds
matters they may not be on.

**7 · What does the thread keep?** A document dropped in from a laptop —
is it held after the conversation ends, and for how long? A privacy door.

**8 · What does "per clause analysis as per directions" accept?** D2 says
the person's direction wins. How far does that go — *"use the NDA
playbook for confidentiality and the DPA playbook for everything about
data"* is a per-clause instruction, and reading it reliably is a
different problem from picking a playbook. Is that in scope now, or is
the first version "one direction per document"?
