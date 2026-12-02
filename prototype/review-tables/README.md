# Review Tables (prototype)

The Review Tables screens, from the Review tables design of 2 Dec 2026
(https://claude.ai/artifact/3DEHDWH7zJBGLsTGCPbSXd). They show under **Review Tables** in the
app's rail, after Repository. This replaces the 30 Nov design that was here before.

The book reads it as a screens source, quoted as `proto:review-tables/review-tables.html "<words>"`:
which screens exist, their buttons and their words. What any of it does is the PM's to decide
(check K67). Its people, companies, documents and numbers are sample data.

## Where the design and the book differ, the book wins

The design was made as a page of its own and still shows things the PM has since decided
otherwise (answers of 2 Dec 2026, request-2026-12-02, written into the book on its own branch).
Where they differ, the book is right and the design is not:

| The design shows | The book says |
|---|---|
| **Vault** everywhere: the rail item, "All vaults" on Start in chat, "Found 6 NDAs in 2 vaults", Source "Vault" | Repository. Today the Repository holds signed documents only: you import from it, never save to it. Vault (all documents) is later work |
| **Save to Vault** in the Save menu | Not there until Vault exists. There is no save to the Repository |
| **Review a Vault** in New review table | Hidden until Vault exists. The menu is Start in chat and Start from a template |
| Share roles **Owner / Editor / Viewer** | Edit, Review, View |
| General access **Anyone at the company** ("Anyone signed in can view it"), and "Add people and groups" | Restricted or Everyone in Legal; no groups |
| No **Archive / Restore**; an archived table opens fully editable | Row menu Archive and Restore (owner and Legal Admin); an archived table is read only, with the archived band and Restore |
| **Delete** a table removes it at once with Undo | Deleting a table asks first, and is for good. Rows and columns are removed at once with Undo (10 s) |
| **Save as template** saves at once | Save as template keeps its name dialog |
| A re-run that differs from a verified answer: **Use new reading / Keep verified answer** | Accept ✓ / Reject ✕ |
| The table's chat: "Each change is saved as a new version" | No table versions |
| Start in chat scoped to a named source ("All vaults") | The scope reads "All sources" |
| No status counts, no Last updated filter, no "N new" mark on the list | The list keeps status counts, the Last updated filter and the "N new" mark |
| Source column says one source per table | It lists every way documents came in (e.g. "Uploaded, SharePoint"), never "Mixed" |
| Flat filter (Where, + Add condition) | And/Or, groups, Cell status and Assigned to |
| No Clear sort, Show hidden columns, "N hidden", role note, Full screen, Close table, "Say why you flagged it", @ column mentions | The book keeps all of them |
| No Preview on 5 | Preview on 5 stays (its new design follows) |
| Its own list of answer types | Exactly Free text, Single select, Multi-select, Yes / No, Date, Number, Currency (no Clause text) |

Things the design has and the book removes: Move left / Move right in the column menu (drag
only), the table switcher (a chat's tables open from their chat cards), Previous / Next / Done in
the document view, and Export of ticked rows (export is the whole table only).

Things the book takes from the design as drawn: Verify all in this column; the footer (X of N
answers verified, with need review / verified / flagged / comments); Upload folder, OneDrive and
Dropbox in Add files; the "Not run" cell state; toolbar Sync in place of the watched-folder bar;
field-by-field template picking; the question-first Start in chat page; Edit by the pencil on the
answer in the card and by double-clicking a cell; option colours (12, in turn).

Also not product: the design's sample shortcuts (Edit with Chat on "Signed NDAs: FY26" opens the
Northwind chat; Review a Vault opens an existing table) and its "Features" helper (a demo aid,
hidden here).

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
