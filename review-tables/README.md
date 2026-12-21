# Review Tables (prototype)

The Review Tables screens, from the Review tables design of 4 Dec 2026
(https://claude.ai/artifact/DW1w3MappyCSZzoCDT9UVz). They show under **Review Tables** in the
app's rail, after Repository. This replaces the 2 Dec design that was here before.

The book reads it as a screens source, quoted as `proto:review-tables/review-tables.html "<words>"`:
which screens exist, their buttons and their words. What any of it does is the PM's to decide
(check K67). Its people, companies, documents and numbers are sample data.

## Where the design and the book differ, the book wins

The design was made as a page of its own. The PM's answers of 2 Dec and 4 Dec 2026
(`prd-work/pm/request-2026-12-02-review-tables-new-design.md` and
`prd-work/pm/request-2026-12-04-review-tables-4-dec-design.md`) are in the book. Where the design and
the book differ, the book is right and the design is not:

| The design shows | The book says |
|---|---|
| **Vault** in the rail item and as a Source name | Repository. Today the Repository holds signed documents only: you import from it, never save to it. Vault (all documents) is later work |
| **Save to Vault** in the Save menu | Not there until the Vault exists. There is no save to the Repository |
| The Save menu also holds Rename, Open source folder, Table rules, Versions and Delete | The book's Save menu holds Save as template only; the rest are design-only until the PM decides |
| A change by chat is "saved as a new version", with a Versions submenu | No table versions |
| Answer type words such as "Text" and "Classify" | Exactly Free text, Single select, Multi-select, Yes / No, Date, Number, Currency |
| The list has no status counts and no "N new" mark | The list keeps its status counts and the "N new" mark |
| No "Say why you flagged it (optional)" after Flag | The book keeps it |
| Preview in Add / Edit column is drawn but hidden for now | Preview stays in the book; the PM will bring the buttons back |
| The filter has no Turn into a group, a shorter condition list (no Assigned to), and Clear all applies at once; its footer reads Add condition and Add group | The book keeps its full filter and "+ New filter" / "+ New group" until the PM answers q.legal-review-view-filter-turn-into-group-and-short-list |

## The 4 Dec design: what the book now follows

The PM decided these on 3 and 4 Dec 2026 (ten `dec.2026-12-04.*` decisions). The book says them now:

- **Start in chat** opens Create a new Review Table, copying the live app's Create a new Playbook page, with
  the platform's New chat message box (+, @, Improve prompt, the mic, Prompts, the model). Upload files and
  Upload folder open the computer's own pickers. The question-first page of 2 Dec is gone. A table built
  through the chat has no AI summary box on top.
- **One inline card for every start**, Put these documents in a review table?: one tile, or a total and one
  chip per source; each source's ⌄ lists its documents, with × to leave one out; 1 Use these documents,
  2 Choose other documents. Clavia searches with the Repository's own filters only. The table opens beside the
  chat only once the documents are chosen.
- **First columns** on one multi-select card, Which columns should I add? / Select all that apply.: at most 3
  unticked suggestions, an Other row, Skip that becomes Next. Skip makes the table with no columns. A template
  start asks no column card.
- **New review table has three ways:** Start in chat, Start from a template and Start from the Repository,
  each opening the chat with a message ready in the box.
- **New chat:** a clear table request goes straight in; when Clavia is unsure it asks "Do you want a review
  table for this?" (Yes, set up a review table / No, answer in chat). Legal people only.
- **Filter:** And / Or is one word you click; a new group's word starts as the opposite of the outer one.
- **Review mode and the document view:** Verify, Flag and Edit stay on the answer; the cell card stays open
  after Verify; no ← → keys.
- **Add from Repository** is the New chat picker (Counterparty, Type, Format, Owner, Modified; N documents ·
  most recent first).
- **The table's chat:** no Start review; citations stay, as circled numbers that scroll the table to the cell.

Still open for the PM (13 questions, written in the book): what Web search, Deep research and the Create items
do on Create a new Review Table; files that are not PDF, DOC or DOCX; whether Choose other documents replaces or
adds; a template with no question; whether a typed question is always a column; one-document questions and
people outside Legal on New chat; where the table flow runs; the filter group word and Turn into a group;
whether a flagged answer stays in the queue; whether an edit verifies; the picker's button and header tick;
whether Review mode on the toolbar is the only way in.

Kept as the book had it and now drawn by the design too: Edit / Review / View roles, General access
Restricted or Everyone in Legal, Archive and Restore with the archived band read only, Delete that asks first
("This cannot be undone"), the Save as template dialog, the re-run's Accept / Reject, the Source column listing
every way in, Clear sort, Show hidden columns, the role note, Full screen and Close table, @ column mentions,
and the list's Last updated filter. The design no longer has Move left / Move right, the table switcher,
Export of ticked rows or Review a Vault, as the book says.

**Prototype bugs (not product):** saving an edit in the cell card un-verifies the answer; a flagged answer
leaves the review queue when you move on; the document card says "these documents" for one document; New
chat's routing has no Legal check and skips messages that carry files.

Also not product: the design's sample data and shortcuts (6 NDAs in the Repository, 5 in a SharePoint folder;
Edit with Chat on "Signed NDAs: FY26" opens the Northwind chat), its demo flow, and its "Features" helper (a
demo aid, hidden here).

## How it is put together

| Path | What it is |
|---|---|
| `review-tables.html` | the design, one self-contained file, kept exactly as made. It is the whole Clavia prototype of that day with Review tables inside; only its Review tables screens are shown |
| `build.py` | writes `../src/review-tables-frame.js`: the design as one string, `window.RT_HTML`, with a small head of its own added |
| `../src/review-tables.js`, `../src/review-tables.css` | the app's Review Tables view: it shows `RT_HTML` in a frame (`srcdoc`) that fills the view |

The page runs in a frame so its code and styles never meet the app's. The head `build.py` adds
(never an edit of the design's code):

- hides the design's own rail (`.app > .rail`) and its Features helper (`#fgBtn`, `#fgP`);
- opens on the list, `#reviews`, unless a Review tables address is already set;
- sends the design's own Home (an empty address) back to the list;
- keeps `#…` links inside the frame (in a `srcdoc` frame they would otherwise resolve against
  the app's address).

The design's addresses inside the frame: `#reviews` (list), `#review/new` (Start in chat),
`#review/<n>` (a table), `#review/<n>/chat` (the table beside its chat). A few of its controls
lead to its other screens (the Source link to its Vault page, Templates); those show in the frame
too, without a rail.

Its clicks live in the frame's memory only. Leaving Review Tables and coming back starts it again
at the list.

## Change it

1. Replace `review-tables.html` with the new export of the design. Do not edit it by hand.
2. `python3 review-tables/build.py` (from `prototype/`): it rewrites `../src/review-tables-frame.js`.
3. `node build.mjs` as usual. Commit `review-tables.html` and `src/review-tables-frame.js` together.
