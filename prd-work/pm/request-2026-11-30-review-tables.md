---
who: Hitansh Chandra
date: 2026-11-30
---

Hitansh Chandra's feature description for Review tables, 30 Nov 2026, word for word (the file ~/clavia-review-tables-feature-description.md, written with him over seven rounds of questions on https://claude.ai/artifact/HWEEhvaNtomTHsvbSajtbv, then checked against the updated design https://claude.ai/artifact/KJY5xsYE874mqeX6g23nv2). He sent it with "Sure lets add it. In this link: https://github.com/unify-apps/legal-brain/tree/main/prd (you first have to create a new part for the review tables feature) Also I hope you are aware that you also need to push the design in the prototype folder, where designs for all other features are pushed".

# Clavia CLM — Review tables feature: full description

---

## Contents

**Part A — The feature**
1. What Review tables is
2. Core concepts and rules
3. Where Review tables sits, and who can do what
4. List page: layout
5. List page: header and New Review Table
6. List page: toolbar (status view, owner, + Add filter, search)
7. List page: the table
8. List page: behaviour shared with Intake
9. Create page
10. The table screen: layout, opening and closing
11. Table header
12. Toolbar
13. Adding documents and watched folders
14. Filter builder
15. Columns
16. Rows and selection
17. Cells and answers
18. The cell card
19. Review states: verify, flag, edit, restore
20. Comments and History panel
21. Document view
22. Review mode
23. Progress line and counts
24. Assigning rows
25. Share
26. Export
27. Templates
28. Rename, duplicate, archive, restore, delete
29. Several people at once
30. Messages
31. Planned for later

**Part B — How Clavia behaves**
B1. Rules that hold in every flow · B2. Starting a table from Home and from New Review Table · B3. The first columns · B4. The question card · B5. The table's chat · B6. What Clavia does with each kind of message · B7. Answering from the table · B8. How Clavia reads an answer · B9. Re-runs, instructions and @mentions · B10. Generate in Add columns · B11. Suggestions after a reply · B12. Confirm first, or Undo after · B13. What Clavia never does · B14. Messages

Where this description and the prototype differ, this description wins. Faults in the prototype are fixed here, not copied (each fix is marked "Fixes the prototype").

---

# Part A — The feature

## 1. What Review tables is

- A review table puts many documents side by side and asks the same questions of each one. **Each document is a row. Each question is a column.** Clavia reads every document and fills in every cell, with the clause it took the answer from.
- People then **review** the answers: verify the right ones, edit the wrong ones, flag the doubtful ones and comment. A table is done when its answers are verified.
- Typical jobs: "which supplier agreements renew before June, and what notice do we need to give", "which NDAs let the other side assign", "what is the liability cap in every MSA".
- It has three screens:
  1. **The list** — every review table the person can see, with a status view, filters and search.
  2. **The Create page** — where a new table is started: from chat, from templates or from Repository documents.
  3. **The table** — the grid of rows and columns, opened beside the table's chat, with each answer's card, the document view and review mode.
- Clavia builds and changes a table through its chat: it adds columns, reads documents, answers questions from the answers, and works through edits with the person (Part B). Verifying is always a person's act; Clavia never verifies (B13).
- Review tables are for the **Legal team only**. Non-legal people never see them (3.4).
- Review tables do **not** use playbooks in this version (31).

---

## 2. Core concepts and rules

### 2.1 A review table
- Has a **name**, an **owner**, a **status** (Active or Archived), its **documents** (rows), its **columns**, its **instructions** (standing rules set in the chat, 15.9) and its **people** (Share, 25).
- Lives beside **one chat**, the table's chat, shared by the people on the table (B5). A chat can hold several tables (10.5).
- Every change to it — a document added, a column added, an answer read, edited, verified or flagged, a comment — is saved at once and shows to everyone on the table without reloading (29).

### 2.2 Rows (documents)
- **One row per file.** A file is never split into several rows, and several files are never joined into one row in this version (31).
- A row shows the document's name and its file kind (PDF, DOC, DOCX).
- The same file can be added twice; it then makes two rows (13.6).

### 2.3 Columns
- A column is a **question Clavia asks of every document**. It has a **name**, a **prompt** (what Clavia should find) and an **answer type** (2.4). A Pick list also has its **options**.
- A prompt can mention other columns of the same table with **@** (15.7).
- Columns are made by people (15.3, 15.4) or by Clavia through the chat (B3, B6).
- Every column is read by Clavia from the documents. There are **no calculated columns** and **no columns copied from the Repository**: a worked-out answer (a notice deadline) is asked for in the prompt and read like any answer (15.7, B8.7).

### 2.4 Answer types
| Type | What an answer holds | Edited as |
|---|---|---|
| **Free text** | A short answer in words | Text |
| **Date** | One date, written "30 Jun 2027" | The native date picker, or typed text (17.4) |
| **Number** | A number with its unit ("60 days", "3 years", "12") | Typed text (17.4) |
| **Currency** | An amount and its currency ("USD 2,000,000"), or a rule in words when the document gives one ("12 months of fees") | Typed text (17.4) |
| **Pick list (one)** | One of the column's options | A list of the options |
| **Pick list (many)** | One or more of the column's options | A list of the options with ticks |
| **Clause text** | The clause's own words, as written | Text |

- There is no Yes/No type: a yes-or-no question is a Pick list (one) with the options Yes and No.

### 2.5 Answers and their review states
Every cell holds one **answer** and is in exactly **one review state** at a time.

| Review state | Means | Set by |
|---|---|---|
| **Not yet verified** | Clavia read it; no one has checked it | Clavia, after reading |
| **Not yet verified, Needs review** | As above, and Clavia's confidence is low, so a person should look first (17.3) | Clavia |
| **Verified** | A person has checked it against the document | A person (19.1), or saving an answer edit (19.4) |
| **Flagged** | A person thinks it is wrong or risky and wants it looked at. Flagging a verified answer removes its verification | A person (19.3) |

- An answer can also be **empty**, in one of two ways. An empty answer is reviewed like any other, one by one (Verify all leaves it out, 21.3):
  - **Not found** — the document doesn't say.
  - **Not applicable** — the question doesn't apply to this document (a notice period on a contract that doesn't renew).
- A file Clavia cannot read makes every cell of its row **Unreadable** (13.7). Unreadable cells are not reviewed.
- Confidence is never shown as a number or percentage, anywhere.
- An answer keeps a **History** of every reading, change and review act, with Restore (20.3).

### 2.6 Statuses of a table
| Status | Means | Who sees it | Can it change |
|---|---|---|---|
| **Active** | In use | Everyone on the table | Yes, by each person's role |
| **Archived** | Kept for the record | Only the owner and Legal Admins | No — read only for them too |

- A new table is Active. Only the owner and Legal Admins archive and restore (28.3, 28.4). There is no Draft, Published, Publish or versions.

### 2.7 Watched folders
- When documents are added from a **SharePoint or Google Drive folder**, the table **remembers the folder** and keeps watching it while the table is Active (13.5).
- New files, changed files and removed files in a watched folder are noticed and shown; nothing enters or changes the table until someone presses a button.
- Hand-picked files, uploads from the computer and documents from the Repository are not watched.
- There is no list of watched folders to show or manage. A folder is watched until the table is archived or deleted.

### 2.8 Names
- A table's name is up to 100 characters. An empty name keeps the old one.
- Names need not be unique. When Clavia names a table and the person already has a table of that name, it adds a number: "Supplier renewals (2)".

### 2.9 Dates
- Dates in answers read **"D Mon YYYY"** ("30 Jun 2027"). Dates on the list follow the Templates list ("Today, 14:05" / "24 Sep").

### 2.10 Limits
| Limit | Value | When it's hit |
|---|---|---|
| Documents per table | 10,000 | "That would take the table over 10,000 documents." |
| Columns per table | 100 | "A table can have up to 100 columns. Remove one first." |
| Preview | the first 5 documents in the table's current order | — |
| Export sent by email | over 10,000 cells (rows × columns) | 26.4 |

The chat says the same limits in its own words and never hangs on them (B6).

---

## 3. Where Review tables sits, and who can do what

### 3.1 In the app
- **Review tables** is a top-level item in the navigation, after the Repository, shown to Legal roles only. The app frame stays as it is.
- The navigation folds only when the person folds it. Opening a table never folds it.
- "Vault" is called **the Repository** everywhere in Review tables ("Add from Repository").

### 3.2 Roles
Two things decide what a person can do: their **side and level** (the PRD's grid: Legal Admin, Legal Senior, Legal Junior; Non-legal Admin, Senior, Junior) and their **role on the table**.

| Role on the table | Who has it | In short |
|---|---|---|
| **Owner** | The person who made the table. The owner never changes. | Everything |
| **Legal Admin** | Every Legal Admin, on every table, without being shared | Everything the owner can |
| **Edit** | Shared as Edit | Everything the owner can, except Archive, Restore and Delete |
| **Review** | Shared as Review, or given rows to review (24) | Review work on the rows assigned to them only |
| **View** | Shared as View, or through General access | Look at the table only |

### 3.3 What each role can do
Every control is shown only to the people who may use it, and the server checks every action. "Own rows" means rows assigned to that person.

| Action | Owner, Legal Admin | Edit | Review | View |
|---|---|---|---|---|
| See the table on the list and open it | Yes | Yes | Yes | Yes |
| Use the table's chat | Yes | Yes | Yes (acts on own rows) | No |
| Sort, filter, search, hide columns, wrap text (for themselves) | Yes | Yes | Yes | Yes |
| Open a cell's card | Yes | Yes | Yes (read only on other rows) | Yes (read only) |
| Hover or open a citation | Yes | Yes | Own rows | No |
| Open the document view, download a document | Yes | Yes | Own rows | No |
| Comment on any cell; reply | Yes | Yes | Yes | Yes |
| Verify, unverify, flag, edit, restore an answer; re-run one answer | Yes | Yes | Own rows | No |
| Review mode, Verify all | Yes | Yes | Own rows | No |
| Add, edit, re-run, reorder, remove columns; instructions | Yes | Yes | No | No |
| Add or remove documents; re-run a row | Yes | Yes | No | No |
| Assign rows | Yes | Yes | No | No |
| Rename, Duplicate, Save as template | Yes | Yes | No | No |
| Share | Yes | Yes | No | No |
| Export | Whole table | Whole table | Own rows | No |
| Archive, Restore, Delete | Yes | No | No | No |

### 3.4 Non-legal people
- Never see the Review tables item, the list, or any table, and can't be given any role.
- A table's share list offers Legal people and Legal teams only. @mentioning a Non-legal person in a comment says: "<Name> isn't on the Legal team, so they can't be added."
- If a chat that holds a table is shared with a Non-legal person (through the chat's own Share), they see the chat, but each table and its card is replaced by one line: "A review table is here. Only the Legal team can open it." Clavia's replies stay as written, and their citations don't open.
- Clavia never offers or builds a review table for a Non-legal person (B2.4).

### 3.5 Who sees which tables on the list
- **Owner, Edit, Review, View:** the Active tables shared with them, and their own.
- **Legal Admin:** every table.
- **Archived tables:** only the owner and Legal Admins (28.3).

---

## 4. List page: layout

From top to bottom:
1. **Header row** — the title "Review Tables" on the left, **New Review Table** on the right.
2. **Toolbar** — the status view, the Owner filter, **+ Add filter**, and search on the right.
3. **The table** — one row per review table.

## 5. List page: header and New Review Table

- **Title:** "Review Tables".
- **New Review Table** — the page's only primary button, for every Legal role. It opens a menu of three ways:
  | Way | Line under it | What it does |
  |---|---|---|
  | **Start in chat** | Add documents and say what you need. AI sets up the columns. | Opens the Create page empty (section 9) |
  | **Start from a template** | Use columns your team has already refined. | Opens the template picker (27.3), then the Create page with the chosen templates as chips |
  | **Start from the Repository** | Ask the same questions of documents in the Repository. | Opens the Repository picker (13.2), then the Create page with the documents as a chip ("N documents from the Repository") |
- The menu closes on a click outside, Escape, or a second click on the button.
- (The design's "Review a Vault" is the planned Vault feature and is not in this version, 31.)

## 6. List page: toolbar

### 6.1 Status view
- A single-choice menu: **All status** (default), **Active**, **Archived**, each with a count. Archived is offered only to the owner of an archived table and to Legal Admins.
- The button reads the chosen view ("Active").
- All status shows every table the person may see, archived ones included (for those who may see them).

### 6.2 Owner
- Opens a menu with a search box, then the owners of the tables the person can see, each with a count. The signed-in person is first, as "<Name> (You)"; the rest A–Z.
- Multi-select. Several ticks mean OR. The status view, filters and search combine with AND.
- With something ticked the button reads "Owner: Matt Rivera" or "Owner: Matt Rivera +1", and the menu shows "N selected · Clear".
- The menu closes on a click outside, Escape, a second click on the button, or another menu opening.

### 6.3 + Add filter
- Offers **Last updated** only, in this version. Picking it adds it to the bar and opens it; closing it with nothing chosen takes it off again.
- **Last updated:** This week · This month · Past 3 months · Older · **Custom range…** (as the Templates list: a calendar, Monday first; "Pick a start date" → "<start> – pick an end" → "<start> – <end>"; **Back** and **Apply**, Apply off until both ends are picked). A range reads "3–17 Nov".
- **Clear filters** appears once a filter is set and empties the filters. It keeps the status view, search and sort.

### 6.4 Search
- A glass that opens a box "Search review tables".
- Matches the table's **name** and its **owner's name**, upper and lower case the same, as Intake's search does.
- Escape clears it. It combines with the filters (AND); Clear filters does not clear it.

### 6.5 Not in this version
No Columns menu and no Group By on the list.

## 7. List page: the table

### 7.1 Columns and cells
| Column | Shows |
|---|---|
| **Name** | A table icon and the name. For people who may add documents (owner, Edit, Legal Admin), the watched-folder marks beside it: **"3 new"** and **"1 changed"** (only the parts that are not zero; hover: "New files in the folders this table uses since it was last updated"; 13.5) |
| **Status** | Active or Archived |
| **Documents** | How many rows the table has |
| **Owner** | Face and name |
| **Last updated** | When anyone last changed anything in the table (documents, columns, answers, review states, comments): "Today, 14:05" / "24 Sep" |

- There is no Source column: one table can hold documents from several places.
- Text that does not fit is cut with "…" and shows in full on hover. A table just made (by Create, Duplicate or an Undo) is highlighted once.

### 7.2 Sorting
- **Default: Last updated, newest first.**
- Every column heading sorts: first click A→Z (newest first for dates, largest first for numbers), second click reverses. Status sorts Active, Archived.

### 7.3 Opening a table
- Clicking a row (not its ⋯ or a "new"/"changed" mark) or Enter on a focused row opens the table **with its chat hidden** (the table takes the room; Show chat brings it back). **Edit with Chat** on the row's ⋯ opens it with the chat showing.
- Clicking **"3 new"** or **"1 changed"** opens the table with its watched-folder bar in view (13.5).

### 7.4 Row actions (⋯)
Each item shows only to the people who may use it:
1. **Open** — the table, chat hidden.
2. **Edit with Chat** — the table beside its chat (not for View, who has no chat).
3. **Duplicate** — owner, Edit, Legal Admin (28.2).
4. (divider)
5. **Archive** or **Restore** — owner, Legal Admin (28.3, 28.4).
6. **Delete** — owner, Legal Admin; asks first (28.5).

Rename, Share and Export are in the table itself (11, 25, 26).

## 8. List page: behaviour shared with Intake

The list behaves as the Intake list: how it loads and scrolls, what the page address keeps, when search runs, how sorting refreshes rows, and the loading and error states. The Intake PRD is the reference.

Wording specific to Review tables:
- **No tables at all:** "No review tables yet." — with New Review Table.
- **A status view with nothing in it:** "Nothing under <Status>."
- **Filters on, nothing matches:** "No review tables match these filters" — "Take a filter off, or clear them all to see every table." — with **Clear filters**.
- **Search, nothing matches:** "Nothing matches “<text>”" — "Try another word, or clear the search."

---

## 9. Create page

### 9.1 Entry
- Each way of New Review Table (section 5) ends on the **Create** page: a "‹ Review Tables" back link, Clavia's quill, the heading **Create New Review Table**, and an ask box: "Add the documents, and say what you need to know from them".
- Chips above the text show what was chosen: one per template (27.3), and "N documents from the Repository". Clicking a chip's × takes it off.
- The box's **+** menu: **Upload files** (PDF, DOC, DOCX), **Repository**, **SharePoint**, **Google Drive**, each opening its own picker (13.2). Files can also be dragged onto the box. Added documents show as chips too.
- **Send** is on once there is text or a chip.

### 9.2 Send
- Send opens a **new chat** with the person's words as the first message. With chips only, the words are made for them: "Set up a review table from the <template> template." / "…from the <A> and <B> templates." / "…for these N documents from the Repository.", with the documents as chips.
- **With documents:** Clavia makes the table, names it (B2.8) and opens it beside the chat; templates' columns are added first, then the first columns of B3.
- **With words only:** Clavia finds the documents first, in the Repository, and asks before making the table (B2.3).

### 9.3 Leaving the page
- The back link, or the navigation, leaves the page. Anything typed is kept as a draft for that person until sent or cleared.

## 10. The table screen: layout, opening and closing

### 10.1 Opening
- A table opens **beside its chat**, the chat on the left and the table on the right, except from the list's **Open**, which opens it with the chat hidden (7.3). The chat can be hidden and shown again; the navigation stays as the person left it.
- **View** opens the table **without a chat**, full width (View has no chat, B5.2).
- From History in the navigation, opening the table's chat shows the table beside it again if it was open when the person left.
- An Archived table opens read only for the owner and Legal Admins; everyone else's link shows "This review table is archived." (28.3).
- A deleted table's link and chat show "This review table was deleted." (28.5).
- Someone with no access who opens a table's link sees "You don't have access to this review table. Ask its owner to share it."

### 10.2 Layout
- **Header** (section 11) on top, then the **toolbar** (section 12), then the **grid** (rows and columns), with the **progress line** under it (section 23).
- The **cell card** opens over the grid (section 18). The **Comments and History panel** opens at the right of the table, in place of the card (section 20).
- The **document view** takes the table's place, with the chat still beside it (section 21).
- The divider between the chat and the table can be dragged, or moved with ← and → when it has focus. The width is kept for the person.

### 10.3 Full screen and close
- **Full screen** folds the chat into its narrow rail and gives the table the room; the navigation is not touched. **Exit full screen** or Escape brings the chat back.
- **× Close table** hides the table, and the chat takes the full width. The table stays on the list and in the chat (10.5).

### 10.4 Keys
- **Escape** closes the topmost thing first, in this order: a menu › a dialog › an answer being edited › the document view › the cell card › the Comments and History panel › full screen › the selection.
- Menus: ↑ and ↓ move, Enter picks. The grid: arrows, Enter or Space, double-click (17.2). Dividers: ← and →.

### 10.5 Several tables in one chat
- One chat can hold several tables (each made in it). A **table switcher** above the table lists the chat's tables by name; picking one shows it in place of the current one.
- Clavia always acts on the table that is open beside the chat; naming another table in a message switches to it first (B5.3).
- Someone who is in the chat but not on one of its tables sees that table, in the switcher and in the chat, as **"A review table you don't have access to"**. Messages about it stay, and their citations don't open.

---

## 11. Table header

Left to right. Each control shows only to who may use it.

| Element | Who | Behaviour |
|---|---|---|
| **Show chat** | Anyone with a chat | Shows or hides the chat |
| **Name** | Everyone (in full on hover) | — |
| **Rename** (pencil beside the name) | Owner, Edit, Legal Admin | 28.1 |
| **Role note** | Edit, Review, View | "Shared by <owner> · you can edit" / "· you review the rows assigned to you" / "· view only" |
| **Archived note** | Owner, Legal Admin, on an archived table | "Archived · read only" with **Restore** |
| **Save** | Owner, Edit, Legal Admin | A menu: **Save as template** (27). (Save to Vault is not in this version, 31.) |
| **Share** | Everyone except View | Opens the Share and Export box (25, 26). Hover: "Share" for those who may share; "Export" for a Review person, who sees the Export tab only |
| **Full screen / Exit full screen** | Anyone with a chat | 10.3 |
| **× Close table** | Everyone | 10.3. View, who has no chat, goes back to the list |

Archive, Duplicate and Delete are on the list's row ⋯ (7.4); Restore is there too, and on the Archived note.

## 12. Toolbar

Order: **Add files** · **Filter** · **N hidden columns** · **Add columns** · **Add template** · **Assign** · (space) · watched-folder, preview or re-run boxes when they apply · **Wrap text** · **Review mode**.

| Control | Who | Behaviour |
|---|---|---|
| **Add files** | Owner, Edit, Legal Admin | A menu of sources (13.1) |
| **Filter** / **Filter · N** | Everyone | Opens the filter builder (section 14). N counts the rules in use. Highlighted when N > 0 |
| **N hidden column(s)** | Everyone, only when some columns are hidden for them | A menu with one row per hidden column; clicking one shows it; **Show all** when more than one |
| **Add columns** | Owner, Edit, Legal Admin | Opens the Add columns dialog (15.4) |
| **Add template** | Owner, Edit, Legal Admin | Opens the template picker in the table (27.3) |
| **Assign** | Owner, Edit, Legal Admin | Assigns the ticked rows, or with none ticked every row in view (section 24) |
| Boxes | As each says | "N columns in preview · Discard · Run all" (15.3); "Re-ran <X> · N changed · N to choose · Show changed · Dismiss" (15.6) |
| **Wrap text** | Everyone | On: answers show in full; off: an answer is cut at its last whole word with "…" and shows in full on hover. Kept per person per table |
| **Review mode** | Owner, Edit, Legal Admin; Review on own rows | Shown when the queue has answers. Hover: "Review N answers" (or "Review your N"). Opens review mode (section 22) |

Settings kept **per person per table**: wrap, column widths (the Name column's too), hidden columns, sort and filters. They change only that person's view.

---

## 13. Adding documents and watched folders

### 13.1 Add files menu
Owner, Edit and Legal Admin. **Add files** opens a menu: **Upload files**, **Repository**, **SharePoint**, **Google Drive**. The same four sources are on the Create page's + menu (9.1), and the chat can add documents too (B6).

### 13.2 The pickers
- **Upload files** — the computer's own file chooser, several files at once. Accepts PDF, DOC and DOCX. Files can also be dragged onto the table.
- **Repository** — "Add from Repository": "Tick the documents to add. Each one becomes a row, read for every column."
  - Filters, each a menu with ticks and counts: **Type**, **Counterparty** (with its own search "Find a counterparty"; "No matches"), **Status**, **Created at** (Any time, Last 30 days, Last 90 days, Last 12 months, More than a year ago). An active filter reads "Type: NDA +2". Each menu has **Clear**; a **Clear** link resets them all.
  - Search "Search documents" matches the document's name or counterparty.
  - List columns: Document, Type, Counterparty, Status, Created at. Every heading sorts: ascending, descending, off. A whole row can be clicked to tick it.
  - The header tick box selects **every match of the current filters**; unticking it clears only those.
  - Empty: "No documents match these filters. Clear a filter to see more."
  - Footer: **Cancel** and **Add N rows**, off with nothing ticked or when the table would go over 10,000.
  - The Repository picker lists only what the person may open there. (Repository: signed documents, Legal only.)
- **SharePoint** and **Google Drive** — each in its own native picker, through the company's connection. A **folder** can be picked as well as files; picking a folder adds every PDF, DOC and DOCX in it and **watches** it (13.5). Without a company connection the item reads "Connect SharePoint in Settings" (or Google Drive) and is off, with a hover saying a Legal Admin connects it.

### 13.3 What happens after picking
1. The documents become rows at the end of the table.
2. Message: "Added N documents. I’m filling in every column for them now."
3. Every existing column is read for the new rows only; their cells show as being read (17.1). Answers already in the table are not touched.
4. When done: "N rows added and read."
- New rows start **Not yet verified**, like any new reading.
- Files added from the computer, SharePoint or Google Drive stay **in the table only**; they never go into the Repository.

### 13.4 File types and scans
- PDF, DOC and DOCX only. Anything else is refused before upload: "Only PDF, DOC and DOCX files can be added." (TXT and images are not accepted.)
- A scanned PDF is read with text recognition.
- A file that still gives no text becomes a row marked **Unreadable** (13.7).

### 13.5 Watched folders: new, changed and removed files
- While a table is Active, each SharePoint or Google Drive folder it took documents from is watched.
- **New file** in the folder: counts towards **"N new"**.
- **Changed file** (a new version of a file already in the table): counts towards **"M changed"**.
- **Removed file** (no longer in the folder): its row stays, and its name shows **"No longer in the folder"**. Its answers are kept.
- The marks show on the list beside the name (7.1), and in the table as a bar above the grid, for the owner, Edit and Legal Admins only:
  - "3 new files in the folders this table uses." — **Add and read them**
  - "1 file has changed." — **Update**
  - Both together: "3 new files and 1 changed file in the folders this table uses." — **Add and read them** · **Update**
- **Add and read them** adds the new files as rows and reads every column for them (13.3).
- **Update** reads the changed files again for every column, as a re-run (15.6): an answer that reads the same is kept; one that was not verified takes the new reading; a verified or hand-edited one that reads differently waits for Accept or Reject. It ends with the re-run box: "Updated N files · N changed · N to choose".
- Nothing is added or changed by itself. Archived tables stop watching; Restore starts again, and any files that arrived meanwhile show as new.
- There is no list of watched folders and no Stop watching.

### 13.6 The same file twice
A file is simply added again as its own row. There is no check and no message.

### 13.7 Unreadable files
- Every cell of the row reads **Unreadable**. Under the name, for owner, Edit and Legal Admin: "No text could be read from this file. **Upload a better copy**".
- **Upload a better copy**: "<file> has no text Clavia can read. Upload a PDF or Word copy and Clavia reads it again." with **Choose a file** (PDF, DOC, DOCX) and **Cancel**. On a file: "Reading <file>…", then "<name> read. Its answers are in the table."
- An unreadable row is never dropped silently. It can be removed like any row (16.2).

---

## 14. Filter builder

### 14.1 Opening
- From the toolbar **Filter**, or from a column's menu › **Filter** (with a new rule for that column already added).
- Title "Apply filters", × Close. Changes apply only on **Apply**.
- With no rules, one blank rule is shown.
- Filters are the person's own (12): they never change what others see.

### 14.2 Rules and groups
- A rule: the lead word ("Where" on the first; "And" or "Or" after it, set once for all on the second row), **Field**, **Condition**, **Value**, **Turn into a group**, and **Remove**.
- A group holds rules with their own "Where / And / Or" (default **Or**), **Add filter to group** and **Remove group**. One level only; a group of one rule becomes a rule again.
- Footer: **+ New filter** (reuses an empty row first), **+ New group**, **Clear all**, **Apply**.
- Empty: "No filters yet. Add one to narrow the rows."

### 14.3 Fields and conditions
| Field | Kind |
|---|---|
| **Document** (the document's name) | Text |
| Every column (also hidden ones) | By its type: Free text and Clause text → text; Date → date; Number and Currency → number; Pick list → pick |
| **Cell status** | State |
| **Assigned to** | Pick ("Me", "No one", then the people on the table) |

| Kind | Conditions | Value |
|---|---|---|
| Text | Contains · Does not contain · Is empty · Is not empty | Typed; upper and lower case the same |
| Pick | Is · Is not · Is empty · Is not empty | The column's options (for Pick list (many), "Is" matches when the answer includes the option) |
| Date | Is before · Is after · Is empty · Is not empty | The native date picker |
| Number | More than · Less than · Equals · Is empty · Is not empty | Typed. Periods compare in days (a week is 7 days, a month 30, a year 365) |
| Currency | More than · Less than · Equals · Is empty · Is not empty | Typed amount, compared in the same currency only; a rule in words ("12 months of fees") never matches a number |
| State | Is · Is not | Needs review · Flagged · Not yet verified · Verified · Not found · Not applicable · Unreadable |

- **Cell status** matches a row when **any shown cell** in it has that state; "Is not" when any shown cell lacks it.
- Empty answers (Not found, Not applicable, Unreadable) count as empty for text, date, number and currency.

### 14.4 Apply
- Drops unfinished rules, applies the rest, closes, and says "N of M documents match." or "Filters cleared."
- Ticked rows hidden by a filter are unticked.
- A filtered column shows a filter mark in its header.
- Nothing matches: the grid says "Nothing matches these filters. **Clear the filters**".

---

## 15. Columns

### 15.1 The header cell
- The whole header is a button that opens the column's menu (15.2). Its hover shows the full name.
- It shows the type's icon (hover: the type's name), the name, and these marks when they apply: the sort direction, "Filtered", "Preview" (15.3), and a reading mark while the column is being read.
- **Resize** by dragging its right edge. Widths are kept per person per table. The Name column stays in view on sideways scroll.
- **Reorder** (owner, Edit, Legal Admin): drag a header to another place. The order is the same for everyone. Moving it with the keyboard: the column menu's **Move left** / **Move right**.
- After the last column: **+ Add column** (owner, Edit, Legal Admin), which opens the single-column card (15.3).

### 15.2 The column menu
In order, each only for who may:
1. **Edit column** — owner, Edit, Legal Admin (15.5).
2. **Re-run column** — owner, Edit, Legal Admin (15.6).
3. (divider)
4. **Sort ascending**, **Sort descending**, and **Clear sort** when sorted by this column.
5. **Filter** — reads "On" when a rule uses this column (14.1).
6. **Move left**, **Move right** — owner, Edit, Legal Admin.
7. **Show hidden columns (N)** — when some are hidden.
8. (divider)
9. **Hide**.
10. **Remove** — owner, Edit, Legal Admin.

↑ and ↓ move through the items; Escape closes it.

- **Sort:** one sort at a time; only from the menu (clicking a header never sorts). Empty answers always go last. Dates compare as dates; Number as amounts (periods in days); Currency as amounts within one currency, with rules in words after amounts; text A–Z ignoring case; Pick lists in the order of their options.
- **Hide:** for this person only. "Column hidden. Show it again from the toolbar." with Undo.
- **Remove:** asks first: "Remove <name>?" — "This removes the column and its N answers from this table, verified ones included. The documents are not changed." When another column's prompt mentions it: "<Other column> uses this column in its prompt. Its answers stay as they are, and the mention becomes plain text." — **Cancel** · **Remove column**. Then "<name> removed." with Undo.

### 15.3 + Add column, and preview
Owner, Edit and Legal Admin. **+ Add column** after the last column opens the column card at the right of the table, without covering the last column. (Edit column opens the same card, 15.5.)
- Title "Add column", × Close.
- **Column name**, placeholder "e.g. Liability cap". Optional: left blank, a short name is made from the prompt (up to three words, question words left out), or "Untitled column".
- **Answer type**: a menu of Free text, Date, Number, Currency, Pick list (one), Pick list (many), Clause text.
- For a Pick list: **Options**, starting with Yes and No; "Type an option, then Enter" adds one; × removes one; a repeat is ignored. Each option has a **colour** (Grey, Blue, Green, Amber, Terracotta, Violet): clicking the option opens the six; new options take the next colour in turn. Answers show as tags in their option's colour.
- **Prompt**, "e.g. What is the liability cap, and what does it not cover?", with Clavia's quill in its corner (hover: "Clavia asks this of every document"). Required. Typing **@** lists the table's columns (15.7).
- Footer: **Preview** ("Answer the first 5 documents in the table") and **Add**, both off until there is a prompt.
  - **Add** adds the column at the end and reads every document. When done: "<name> is filled in for every document."
  - **Preview** adds the column now, tagged **Preview**, moves the table to it, and reads **only the first 5 documents in the table's current order** ("Reading the first 5 documents…", then "Answers are in the first 5 rows. Run it on the rest when you are happy."). Message: "<name> previewed on 5 documents. Run it when you are happy."
  - After a preview the footer reads **Preview** (read the same 5 again after changing the prompt, type or options: "Updating the 5 answers…") and **Run** (keep the 5 answers and read the rest). × removes the preview column and its answers.
- **In the table, while columns are in preview:**
  - the other rows show "···" (hover: "Not run yet");
  - a **Run** button sits under each preview column after the last previewed row ("Read the other N documents for <name>");
  - the toolbar shows one box: "N columns in preview · **Discard** · **Run all**" ("Previewing N columns…" while the 5 are read; Discard is off then). Discard removes every preview column: "Discarded the preview". Run all reads the rest for each.
  - each preview column can also be removed from its menu: "Removed the preview of <name>";
  - **Edit column** on a preview column opens the card with **Cancel** and **Preview again** (read the same 5 documents with the changed prompt).
- While a column fills in, its header shows the progress: "12 of 54". When done: "<name> is filled in for every document."
- A column with the same name already in the table: "<name> is already a column in this table. Give this one another name."
- At 100 columns: "A table can have up to 100 columns. Remove one first."

### 15.4 Add columns (the dialog)
Toolbar **Add columns**, for owner, Edit and Legal Admin. Title "Add columns", "Each column is a question Clavia asks of every document." Two tabs over one list:
- **Generate with Clavia:** a box "Describe what you want to find, e.g. renewal terms and liability caps" and **Generate** (Enter also generates). Clavia drafts columns from the words (B10) and adds them to the list tagged **Clavia**: "N columns added to the list. Remove any you don’t want." It adds what it finds **even when the table already has such a column**, so the person decides in the list. Small typos are forgiven. Under 3 characters keeps focus in the box. Nothing usable: "I couldn’t find anything to look for in that. Name what to find, such as notice period or governing law."
- **Write it yourself:** **Column name** and **Answer type** side by side, **Options** for a Pick list (starting with Yes and No), **Prompt** ("e.g. What is the liability cap, and what does it not cover?", with @), and **Add to list** (off until there is a prompt): "Added “<name>” to the list".
- **Columns to add (N):** one row per column: its type, name, tag (**Clavia** or **You**), its whole prompt (and options), the answer type, **Edit** (pencil: name, type, options and prompt open in place; **Done** closes them) and **Remove**.
- Names must be unique in the table and in the list: "<X> is already a column in this table. Give this one another name." / "<X> is already in this list. Give this one another name." (Generate's own drafts are the exception above; each keeps its name, and the person can rename it.)
- **Footer:** **Cancel**, **Preview on 5** ("Answer the first 5 documents, then run from the table"), and **Add N columns** (off with none in the list).
  - **Preview on 5** adds them as preview columns (15.3), moves the table to them and closes the dialog.
  - **Add N columns** adds them and reads every document. The chat shows the reading (B6.12).
- Closing with columns in the list asks: "Discard the column you set up?" / "Discard the N columns you set up?" — **Keep editing** · **Discard**.

### 15.5 Edit column
Owner, Edit, Legal Admin. The column's menu › **Edit column** opens the same card as + Add column, titled "Edit column", with the column's name, type, options (with their colours) and prompt.
- **Cancel** and **Save and re-run** (the prompt, type or options changed; the words follow as the person types) or **Save** (name or colours only: "Column saved").
- When the prompt, type or options change and the column has verified answers: a tick box **"Re-read the N verified answers too"**.
  - Unticked: the re-run reads every answer; verified and hand-edited answers that read differently **wait for Accept or Reject** (15.6).
  - Ticked: verified answers are read again and **replaced** outright by the new reading, Not yet verified.
- Note when other columns mention this one: "<Other> uses this column in its prompt."
- An empty prompt keeps focus in it. A Pick list with no options: "Add at least one option for a pick list."
- For a column still in preview: **Cancel** and **Preview again** (15.3).

### 15.6 Re-run (column, row, answer)
- **What a re-run is.** Clavia reads again. A new reading only ever comes from a re-run: a changed prompt, type or options, **Re-run column**, **Re-run row** (16.2), **Re-run** on the selection bar, **Re-run** on one answer (18.1), **Update** on changed files (13.5), or a re-run accepted after an instruction changes (B9.2).
- **One answer** (the card's Re-run): the answer shows "Reading the contract again…" in place, then its outcome. No message.
- **Column, row or rows:** read in the background, then one box in the toolbar: "Re-ran <column, document or N rows> · N changed · N to choose" (or "· no changes") with **Show changed** (the table shows only those rows: "Showing N re-run rows" · **Show all**) and **Dismiss**.
- **The outcome of each answer**, shown under the answer in its card, in the document view and in review mode:

| What the re-run found | The answer | Shown |
|---|---|---|
| The same answer | Unchanged, keeps its state | "Answer remains same" |
| A different answer, and the answer was **not verified and not edited by hand** | Takes the new reading; it is marked **Needs review** | "Answer updated" with **Undo** (puts the old answer back) |
| A different answer, and the answer was **verified or edited by hand** | **Stays as it is** until someone chooses | "Re-run found a different answer", the new reading under it ("Read more" when long), **Accept** ✓ and **Reject** ✕ |

- **Accept** (who may edit the answer): the new reading becomes the answer, **Not yet verified**, with its own reasoning; "Answer updated" with Undo follows. **Reject**: the answer stays; the new reading is dropped.
- A flagged answer keeps its flag through a re-run.
- The outcome line stays until the card is next opened on another answer.
- History: "re-ran it: same answer" · "re-ran it: now reads <value>" · "accepted the re-run <new> in place of <old>" · "kept <old> over the re-run <new>" · "undid the re-run and went back to <old>".

### 15.7 @column in prompts
- Typing **@** in a prompt (in 15.3, 15.4, 15.5, or when Clavia writes one) lists the table's columns. Picking one inserts its name as a mention.
- For each row, Clavia uses the mentioned column's answer **from that row**, together with the document. Example: Notice deadline — "The last day to give notice: @Renewal date minus @Notice period."
- A column is read **after** the columns it mentions. A column can't mention itself, or a column that mentions it: "A column can’t use itself, or a column that uses it."
- When a mentioned answer changes (edited, re-run, restored), that row's answer in the mentioning column is marked **Needs review** if it is not verified. **A verified answer stays verified.**
- Removing a mentioned column asks first and names the columns that use it (15.2); the mention becomes plain text.
- Renaming a mentioned column renames the mention.

### 15.8 Reading
- One reading runs at a time per table; others wait ("Waiting for the current reading to finish").
- While a column or row is read, its cells show as being read; clicking one says "Still reading this document."
- The chat shows the reading with **Stop** (B6.12). Stop keeps what was read: "Stopped. The answers read so far are kept." Clavia then offers to read the rest.

### 15.9 Instructions
- Standing rules for the table ("from now on, treat a 12-month cap as standard") are set, listed, changed and removed only in the chat (B9.2). There is no control for them on the table screen.
- They apply to columns added or re-run afterwards. Clavia offers to re-run the columns they affect.

---

## 16. Rows and selection

### 16.1 The Name column
- A tick box (owner, Edit, Legal Admin on every row; Review on own rows), the file's icon (PDF or Word), and the document's name (hover: the name in full).
- Under the name when it applies: "No longer in the folder" (13.5), or the Unreadable line (13.7).
- On the right: the assignee's face (hover "Assigned to <name>") and **⋯** row actions.
- **Clicking the name** (or the file icon) opens the document view at that row, every answer closed, at the top of the document (21.1), for who may open it. The **tick box** selects the row.
- The Name column can be dragged wider or narrower like every other column, and stays in view on sideways scroll.

### 16.2 Row ⋯
Each only for who may:
- **Open document** — the document view at that row (owner, Edit, Legal Admin; Review on own rows).
- **Assign** — owner, Edit, Legal Admin (section 24).
- **Re-run row** — owner, Edit, Legal Admin: every column read again for this row, with the outcomes and the toolbar box of 15.6.
- (divider) **Remove from table** — owner, Edit, Legal Admin: "Remove this document from the table?" — "<name> and its N answers leave this table. The document stays where it came from." — **Cancel** · **Remove**. Then "Removed from the table." with Undo.

### 16.3 Selecting rows
- The header tick box "Select all rows" selects **only the rows in view** (after filters), and clears them when all are ticked. It shows a dash when some are ticked.
- Shift-click ticks a range. Rows hidden by a filter are unticked. Escape clears the selection last.
- A Review person can tick only their own rows; View can't tick.

### 16.4 Selection bar
Shown while rows are ticked:
- "N selected"
- **Open** (one row, and the person may open it)
- **Assign** (owner, Edit, Legal Admin)
- **Re-run** (owner, Edit, Legal Admin): the ticked rows read again, with the outcomes and the toolbar box of 15.6.
- **Export** (owner, Edit, Legal Admin; Review on own rows) — exports the ticked rows (26)
- **Remove from table** (owner, Edit, Legal Admin): "Remove N documents from the table?" — "Their answers leave this table. The documents stay where they came from." — **Remove**. Then "N documents removed." with Undo.
- × **Clear selection**

### 16.5 Empty and large tables
- A table with no rows: "This table has no documents. **Add files** to start." (the link for owner, Edit, Legal Admin).
- Large tables scroll smoothly; only the rows in view are drawn.

---

## 17. Cells and answers

### 17.1 What a cell shows
| State | The cell shows |
|---|---|
| Being read | That it is being read; a click says "Still reading this document." |
| Preview, outside the first 5 | "···" (hover: "Not run yet") |
| Not yet verified | The answer |
| Needs review | The answer and a Needs review mark (hover: "Needs review") |
| Verified | The answer and a Verified mark (hover: "Verified") |
| Flagged | The answer and a Flagged mark (hover: "Flagged"), in place of the Needs review mark |
| Not found | "Not found" |
| Not applicable | "Not applicable" |
| Unreadable | "Unreadable" |
| Has open comments | A comment mark in its corner (hover: "N comments") |
| Two possible answers | "<A> or <B>", with the Needs review mark |
| Pick list answer | A tag in its option's colour (15.3) |
| Re-run found a different answer, waiting | The answer as it was; the card shows the choice (15.6) |

An edited answer looks like any other answer; the edit shows only in History (20.3).

### 17.2 Opening and editing in place
- **Click** opens the cell's card (section 18); clicking it again, or outside, closes it.
- While the Comments and History panel is open, clicking another cell shows that cell in the panel.
- **Keyboard:** one cell takes focus; the arrows move; Enter or Space opens the card.
- **Double-click** edits in place, for those who may edit that answer (19.4). Enter or clicking away saves; Escape cancels.

### 17.3 Needs review
- Clavia marks an answer **Needs review** when its confidence is low: for example, two possible answers, unclear or conflicting wording, the answer found only in a schedule or in what looks like an amendment, a scan that is hard to read, or a mentioned column's answer changed (15.7).
- No separate reason is written next to the mark: Clavia's reasoning (18.3) already says what it found and what it isn't sure of.
- Needs review is not a fourth state: the answer is still Not yet verified. Verifying, editing or flagging it ends the mark.

### 17.4 Typed answers: what is accepted
- **Date:** the native date picker, or typed "30 Jun 2027", "30/06/2027", "30.06.2027", "2027-06-30"; saved as "30 Jun 2027". Otherwise: "Enter a real date, for example 30 Jun 2027."
- **Number:** must hold a number; a period may say days, weeks, months or years ("60 days", "6 weeks", "3 months"). Otherwise: "Enter a number, for example 60 days."
- **Currency:** an amount with a currency ("USD 250,000", "$250,000", "€1m"), or a rule in words. A bare number asks for the currency: "Add the currency, for example USD 250,000."
- **Pick list:** one of the options (one), or ticks (many). New options are added from Edit column, not from a cell.
- **Free text, Clause text:** any text.
- Empty or unchanged input changes nothing.

---

## 18. The cell card

Opens over the grid at the cell, wherever there is room; if the cell is off screen sideways, the grid scrolls it into view first.

### 18.1 Header
The column's type icon and name, then the tools. Each tool shows only to who may use it (owner, Edit, Legal Admin on every row; Review on own rows):
- **Verify** — or **Verified** ("Verified · click to unverify"). Off on a cell with two possible answers: "Pick one of the two answers first."
- **Flag** — or **Flagged** ("Flagged · click to remove the flag"). Shown on a verified answer too; flagging it removes the verification (19.3).
- **History** — for everyone; opens the panel's History tab (20.3).
- **Re-run** — this answer only (15.6); not on an unreadable row. While it reads, the answer shows "Reading the contract again…".
- **Close**.

### 18.2 Answer
- "Answer", with the **Needs review** mark beside it when it applies, and **Edit** on the right (who may edit).
- The answer itself, or "Not found", "Not applicable", "Unreadable".
- **After a re-run**, the outcome line under the answer (15.6): "Answer remains same", "Answer updated" with Undo, or "Re-run found a different answer" with the new reading, Accept and Reject.
- **Two possible answers:** each is shown with its clause and page, and **Use**: "Answer chosen and verified." with Undo, which puts back only that answer with its two choices. (Fixes the prototype, whose Undo after Use failed.)
- **Edit:** Edit, or a double-click on the answer, turns it into the field for its type (17.4). Enter or clicking away saves; Escape cancels. The field also offers **Not found** and **Not applicable**. Saving follows 19.4.

### 18.3 Reasoning and citations
- "Reasoning": Clavia's explanation in a few sentences of what it found, where, and what it isn't sure of (B8.3). Each fact ends with a citation number.
- **Hover a number** (who may open the document): a preview beside the card with the file name, "Page N · clause X", the cited paragraph with the words highlighted, and **Open in the document**.
- **Click a number**, or Open in the document: the document view at that clause (section 21).
- After an edit the reasoning stays as Clavia wrote it, under the edited answer (19.4).
- An empty answer (Not found, Not applicable) still has reasoning saying where Clavia looked, with numbers to those places, so the document can be opened from it.

### 18.4 Comments in the card
- **Recent comment**: the newest thread with face, name ("You"), time ("Today, 14:17"), "· Resolved" when resolved, its text with @names, and "N replies" / "Hide replies". **View comments** (with the count when more than one) opens the panel's Comments tab (20.2).
- A comment box at the foot: "Add a comment", **@** "Mention someone", and Send. Enter sends; Shift+Enter makes a new line.
- After **Flag**, the box takes focus with "Say why you flagged it (optional)".

### 18.5 Read-only card
For **View**, and for **Review** on rows not assigned to them:
- The card opens with the answer, its review state and the reasoning.
- Nothing on it can be acted on except the comment box: no Verify, Flag, Edit or Re-run, and citation numbers neither preview on hover nor open.
- History and the comments can be read.

---

## 19. Review states: verify, flag, edit, restore

One review state at a time (2.5). Who may: owner, Edit, Legal Admin on every row; Review on own rows.

### 19.1 Verify
- Sets **Verified**, by the person, today. Clears a flag if there was one.
- "Verified" with Undo. History: "verified it" / "verified it and removed the flag".
- Undo puts back only that answer, never other answers in the row. (Fixes the prototype.)

### 19.2 Unverify
- Clicking **Verified** sets **Not yet verified**; the answer keeps its value.
- "Verification removed" with Undo. History: "removed the verification".

### 19.3 Flag
- On any answer, verified or not. Sets **Flagged** and opens the comment box with "Say why you flagged it (optional)". A comment sent then is shown in the thread with the tag "Flagged".
- Flagging a **verified** answer removes the verification (one state at a time). History: "flagged it" / "flagged it and removed the verification". No message.
- **Remove the flag** (click Flagged): back to Not yet verified. History: "removed the flag".
- **Verify** on a flagged answer clears the flag (19.1).

### 19.4 Edit
- Saving a changed answer: the new answer replaces it, is **Verified** by the person, and any flag is removed.
- The card shows the edited answer as the answer, with Clavia's reasoning and citations still below it. Nothing on the card says it was edited.
- History: "Edited by <name> · Clavia read <value>", with **Restore this answer**.
- "Answer changed" with Undo.
- Only an edit of the **answer** verifies. Editing a comment, a column or anything else does not.
- Marking **Not found** or **Not applicable** from the edit field is an answer edit, and verifies it.

### 19.5 Restore
- In History, **Restore this answer** sits under every earlier value that differs from the current one (Clavia's first reading included), for who may edit.
- The answer goes back to that value, **Not yet verified**; Clavia's reasoning comes back when it is Clavia's reading.
- "Restored <value>. It needs verifying again." with Undo. History: "restored <value>".

---

## 20. Comments and History panel

### 20.1 The panel
- Opens at the right of the table, in place of the card, from **View comments** or **History** on a card.
- Top: the document's name and × Close; the column's type and name; "Answer" with its state (Verified, Flagged or Needs review) and the answer (long answers with "Read more" / "Show less"); then the tabs **Comments** (with the count) | **History**.
- It can be resized by dragging its edge, or with ← and →.
- While it is open, clicking another cell shows that cell in it. Escape closes it.
- The document view has no comments.

### 20.2 Comments
- A filter: **All N** · **Open N** · **Resolved N**. "Nothing open." / "Nothing resolved." when a filter is empty.
- Every thread on this answer, newest first; resolved threads are faded. Each thread: face, name, time, the text, the resolve tick (or Resolved, which reopens), and "N replies". Clicking a thread opens it: its replies and a reply box "@mention or reply".
- No comments: "No comments yet" — "Ask a question or leave a note about this answer." The comment box for a new thread is at the foot.
- **Who comments:** everyone on the table, on any row, View and Review included. It is the only thing they can do on a card they can't otherwise work on.
- **Thread actions:**
  - **Reply** — anyone who may comment: "Reply sent".
  - **Resolve** / **Reopen** — the thread's author, the owner, Edit and Legal Admins: "Thread resolved" / "Thread reopened", with Undo.
  - **⋯ Edit** — your own comment only; it then shows "(edited)".
  - **⋯ Delete** — your own; the owner and Legal Admins can delete any. "Delete this comment?" — "It is removed for everyone. Replies stay in the thread." — **Delete**. Then "Comment deleted" with Undo.
- **@mentions:** typing @ lists "People with access" (with their role), then Legal people without access. Picking one inserts "@Full Name".
  - Mentioning a Legal person without access asks: "Share with <name>?" — "<First> can’t open this table yet. Mentioning <First> shares it with View, so they can read the comment and the answer it is on." — **Cancel** · **Share and send**.
  - A Non-legal person can't be mentioned (3.4).
- **Notices:** a mention notifies in the app and by email. Sending: "Comment added" or "Comment added. <names> is notified."
- History: "commented", "replied", "resolved a comment", "reopened a comment", "deleted a comment".

### 20.3 History
- One line per event, newest first, grouped under the day ("Monday 26 October"): the face (Clavia's quill or the person's initials), the name ("You" for the reader) and what happened, with values in bold and longer detail on hover; the time at the right. The list ends with "Column added to the table".
- "commented" and "replied" are links that open the Comments tab at that comment, marked for a moment. "found the answer in <clause>" opens the document at that clause.
- **Restore this answer** under earlier values (19.5), for who may edit.

| Event | Wording |
|---|---|
| Clavia read a value | "found <value> in <clause>" |
| Clavia found nothing | "found nothing in the document" (Not found) |
| Not applicable | "marked it Not applicable" |
| Could not read | "could not read the file" |
| Low confidence | "marked it Needs review" |
| A mentioned answer changed | "marked it Needs review: <column> changed" |
| Verify | "verified it" / "verified it and removed the flag" |
| Unverify | "removed the verification" |
| Edit | "Edited by <name> · Clavia read <value>" |
| Two answers | "chose <X> from <clause>, and verified it" |
| Flag | "flagged it" / "flagged it and removed the verification" / "removed the flag" |
| Comments | "commented" · "replied" · "resolved a comment" · "reopened a comment" · "deleted a comment" |
| Restore | "restored <value>" |
| Re-run | "re-ran it: now reads <value>" / "re-ran it: same answer" |
| Assignment (on every answer in the row) | "assigned the row to <name>" / "removed the assignment" |
| Re-run outcomes | "accepted the re-run <new> in place of <old>" · "kept <old> over the re-run <new>" · "undid the re-run and went back to <old>" |

---

## 21. Document view

### 21.1 Opening
- From a citation number or its preview's **Open in the document** (opens at that clause, highlighted); clicking a document's name in the table, row ⋯ › **Open document**, or the selection bar's **Open** (opens with every answer closed, at the top of the document); or review mode (22).
- Owner, Edit and Legal Admin, on any row; Review on own rows; never View.

### 21.2 Two panes, and three in review mode
- **Normally, two panes:** the document, and the answers panel beside it. The chat stays beside them.
- **In review mode, three panes:** the **documents list** on the left, the document, and the answers panel (22).
- The bar over the document: **Show chat**, **← Back to the table (Esc)**, the **document name ▾** (the document switcher, 21.4; in review mode the name only) with its file kind, in review mode **‹ › Previous / Next** and **Done** (22.3), then **Download** (who may open it) and **Full screen** (folds the chat).
- No zoom and no page picker: the document scrolls, and each page is numbered at its foot.
- The divider between the document and the answers can be dragged, or moved with ← and →.

### 21.3 The answers panel
- **Head:** **Answers N ▾** on the left (a list of every shown column with its mark; picking one opens that answer and keeps it open when the document changes; a kept answer wins over the switcher's "first answer that needs review", 21.4); **Assign** (owner, Edit, Legal Admin) showing the assignee, and **Verify all** while any answer here can be verified, or the words **All verified** when none is left (a state, not a button. Fixes the prototype, where clicking it unverified the whole row) on the right.
- **One entry per shown column.** Closed: type icon, name, mark, and the whole answer; hovering it shows **Verify** and **Flag** (who may). Open (several can be open): Verify / Verified, Flag / Flagged, Fold; "Answer" with Needs review and **Edit**; the answer (pick lists as tags); the re-run outcome line (15.6); the reasoning with numbers.
- Opening an answer moves the document to its first citation. Clicking a number moves to that clause and highlights it.
- **Edit** works here as in the card (18.2). (Fixes the prototype, where it showed no field.)
- **Verify all** verifies every answer left in the row, except those with two possible answers, empty answers (Not found, Not applicable), flagged answers and unreadable cells: "N answers verified." with Undo, plus "One answer has two possible answers; pick one first." when it applies.

### 21.4 Document switcher (normal view)
- The document name ▾: "Search documents"; chips **All N**, **Needs review N**, **Flagged N**; the documents in table order, each with its marks, the current one marked. A Review person sees only their rows. "No documents match." Picking one opens it at its first answer that needs review.

### 21.5 Back and unreadable files
- **Back** or Escape returns to the table and brings back the cell you came from.
- An unreadable file shows "No text could be read from this file."

## 22. Review mode

### 22.1 Starting
- **Review mode** on the toolbar (hover "Review N answers", or "Review your N").
- Opens the three-pane document view (21.2) at the first document, in table order, with an answer in the queue, with every answer closed and the document at the top.

### 22.2 The queue
- Every answer in a shown column that is **Needs review** and not verified, and every **Flagged** answer. For a Review person, only their own rows.
- The toolbar's hover and the documents list count the same answers.
- A flagged answer is shown with its flag's comment.

### 22.3 The three panes
- **Documents N** on the left: every document (a Review person: their rows), each with a mark when it has answers to review and its progress; the current one marked. Above the list: **Sort** (A to Z, Z to A), **Add documents** (the Add files menu, who may) and **Search** ("Search documents"). Clicking a document opens it.
- The document in the middle, the answers on the right (21.3).
- In the bar over the document: **‹ Previous** and **Next ›** step through the queue, moving document as needed (Next skips an answer and leaves it as it is); **Done** ends review mode and goes back to the table. Off at the ends.

### 22.4 Acting in review mode
- **Verify** — verified (a flag is cleared); moves on to the next answer in the queue.
- **Edit** and save — verified (a flag is cleared); moves on.
- **Flag** — flagged, the comment box opens; **Next** moves on. The answer stays in the queue.
- Moving to the next document: "<document> has nothing left to review. Moved on to <next>."
- At the end: "Everything has been reviewed." Previous and Next turn off.
- Escape leaves review mode.

## 23. Progress line and counts

- Under the grid, for everyone, when at least one column is shown: a thin bar and "**V of T answers verified**", then "· **N need review**", "· **N flagged**", "· **N assigned to you**" (non-zero parts only).
- **N need review**, **N flagged** and **N assigned to you** are buttons that filter the rows to them (for that person); clicking again takes the filter off.
- T counts every answer in the columns shown to that person, except unreadable cells, so these counts and review mode's queue (22.2) always agree.
- The same counts are used in the chat (B7.4), the export message (26.4).
---

## 24. Assigning rows

### 24.1 Who assigns, and to whom
- The owner, Edit and Legal Admins assign. Review and View can't assign or pass rows on.
- **A row has one assignee at a time.** It can be anyone on the table except View: the owner, an Edit person, a Legal Admin, or a Review person.
- A Review person works **only on the rows assigned to them** (3.3). With none: the grid, and "No rows are assigned to you yet."

### 24.2 Where
- The toolbar **Assign**: the ticked rows, or with none ticked every row in view.
- Row ⋯ › **Assign**; the selection bar's **Assign**; **Assign** at the head of the document view's answers panel.

### 24.3 The assign menu
- "Search people"; "Assign N rows to" when more than one row.
- The people who can review every row or are on the table as Review (owner, Edit, Legal Admins, Review), with "(you)"; for one row, the current assignee ticked.
- Under "Will get Review": every other Legal person (View included).
- "No one matches."
- **Unassign**: for the rows that are assigned (one or many).
- Picking a Legal person without access, or with View, asks: "Give <name> Review?" — "<name> can’t review answers in this table yet. Assigning this row (these rows) gives <First> Review, so they can verify and edit the rows assigned to them." — **Cancel** · **Give Review and assign**.
- From the toolbar with nothing ticked, rows already assigned to someone else are left as they are.

### 24.4 After assigning
- "N rows assigned to <name>." / "…, who now has Review." Plus, from the toolbar: "One row already assigned to someone else was left as it was." / "N rows already assigned to others were left as they were." Or "Assignment removed." All with Undo.
- Ticks are cleared. Each answer in the row records it in its History ("assigned the row to <name>").
- The person is told **in the app at once, in their daily digest, and by email straight away**: "<name> assigned you N rows in <table>." with a link that opens the table filtered to their rows.
- **Unassigning** takes the rows from that person; their edits, verifications and comments stay.
- Removing a Review person from the table (25.3) unassigns their rows.
- "Assigned to: Me" is a filter (14.3), and "N assigned to you" on the progress line filters to them (23).

---

## 25. Share

### 25.1 Who shares
- The owner, Edit and Legal Admins. **Share ▾** opens a box with two tabs, **Share** | **Export** (Export: 26).
- Only **Legal people and Legal teams** can be added (3.4).

### 25.2 The Share tab
- **Add people and teams**, with a role for the new people. The default role is **View**.
  - **Edit** — "Can change the table and review every answer"
  - **Review** — "Can review the rows assigned to them"
  - **View** — "Can look at the table"
- While typing: Legal people and teams whose names match and who aren't listed yet, with their email (a team shows how many people).
- Picked people become chips; the box offers **Add more**; Backspace in the empty box removes the last chip; a note says what the chosen role allows. **Share** puts them in the list.
- **People with access:** the owner ("(you)" when it is you, "Owner"; never changeable), then each person with a role menu: Edit, Review, View, and **Remove access**. Edit people can give any role, Edit included; nobody can remove or change the owner.
- **General access:** **Restricted** — "Only the people above can open it" (the default), or **Everyone in Legal** — "Every Legal person can view it" (as View).
- Footer: **Copy link** and **Done**. **Done** saves the people, roles and General access.

### 25.3 After Done
- "Shared with N more people." or "Sharing updated."
- **Only people newly added** are told: in the app and by email, "<name> shared <table> with you." People already on the table are not told again. (Fixes the prototype.)
- Removing a person takes the table off their list at once; a Review person's rows are unassigned (24.4); their comments and review work stay.
- **Copy link** copies the table's address and says, for the setting **currently chosen** in the box: "Link copied. Every Legal person can open it." or "Link copied. Only people with access can open it." (Fixes the prototype, which reported the saved setting.)
- Sharing the table also lets each new person (except View) into the table's chat (B5.1).

---

## 26. Export

### 26.1 Who
- **Export** is a tab in the Share box, and on the selection bar for ticked rows.
- The owner, Edit and Legal Admins export the whole table; a Review person exports their own rows; View has no export.
- An archived table can still be exported by the owner and Legal Admins.

### 26.2 Formats
- **Excel**, **CSV**, **PDF report**.

### 26.3 What goes in
- **Rows:** the ticked rows ("Exports the N selected rows."), otherwise the rows in view after the person's filters, in the shown order.
- **Columns:** the shown columns, in the shown order.
- **Excel and CSV:** a **Document** column, then for each answer column: the answer, its **Status** (Verified, Needs review, Flagged, Not yet verified, Not found, Not applicable, Unreadable) and its **Citation** ("<clause heading>, p. N: “<quote>”"). In Excel each citation links to that clause in Clavia, which opens for people with access.
- **PDF report:** each document, then each answer with its status and its clause quoted.
- Not in this version: comments, history, where each document came from.

### 26.4 Messages
- Up to 10,000 cells: "Exported N rows to Excel, with a Status and Citation column after each answer." (or "to CSV"), or "Exported N rows to a PDF report, with each answer's clause.", plus ". N answers aren’t verified yet." when some aren't.
- Over 10,000 cells: "Exporting N rows. We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working."

---

## 27. Templates

### 27.1 Saving
- **Save › Save as template**, for the owner, Edit and Legal Admins.
- "Save as template": **Name** ("e.g. NDA renewals"; Enter saves; an empty name keeps focus there). A Legal Admin also sees **Available to all Legal**.
- **Cancel** · **Save template**. Then "Saved template “<name>”" with Undo.
- A template keeps the table's **column names, prompts (with their @mentions), answer types, options (with their colours) and instructions**. No documents, no answers.
- Templates never check against a playbook (31).

### 27.2 Which templates a person sees
- Their own, and those a Legal Admin made available to all Legal.
- There is no page to rename, delete or share templates in this version (31).

### 27.3 Picking templates
Two places, the same picker: **"Review table templates"** from New Review Table › Start from a template, and **"Add template"** from the table's toolbar.
- "Search templates"; each template with a tick box, its name and "N columns", and a chevron that shows its columns with their types ("Show columns" / "Hide columns"). Ticking selects the whole template; the chevron only shows what is inside. "No template matches “<text>”."
- Several can be ticked. Footer: **Cancel** and **Use N templates** (start) / **Add N templates** (table), off with none ticked.
- **At the start:** each chosen template becomes a chip on the Create page (9.1); Send makes the table with their columns.
- **In the table:** their columns are added and read; a column already in the table is not added twice. "Added “<name>”" / "Added N templates". A template already used in this table shows "Added" and can't be ticked ("Already added to this table").
- By chat: "use my NDA renewal template" works the same (B9).

## 28. Rename, duplicate, archive, restore, delete

### 28.1 Rename
- From the pencil beside the table's name, or the chat. Owner, Edit, Legal Admin.
- "Rename table": **Name** (up to 100 characters) — **Cancel** · **Rename**. Enter renames; an empty name keeps the old one. "Renamed".
- The table's chat keeps its own title unless it was the same as the old name, in which case it follows.

### 28.2 Duplicate
- From the list's row ⋯. Owner, Edit, Legal Admin. Makes a new Active table with the same documents, columns and instructions, **read again from the start**.
- Not copied: verifications, edits, flags, comments, assignments, sharing, history.
- Named "<name> (copy)"; the person who duplicates it owns it. It opens beside a new chat. "Duplicated as “<name> (copy)”".

### 28.3 Archive
- From the list's row ⋯. Owner and Legal Admins only. No dialog: "<name> is archived." with Undo.
- An archived table:
  - is **read only** for the owner and Legal Admins, and **only they see and open it** (as Archived on their list);
  - leaves everyone else's list; their link and their place in its chat say "This review table is archived.";
  - stops watching its folders;
  - can still be exported by the owner and Legal Admins;
  - keeps its answers, comments, history and sharing.
- Its chat stays; asked to change anything there, Clavia says: "This table is archived. Restore it to change it." Questions about it are still answered for the owner and Legal Admins.

### 28.4 Restore
- From the list's row ⋯, or the archived note's **Restore** in the table. Owner and Legal Admins only.
- The table is Active again; everyone gets their role back and it returns to their list. Watched folders are watched again; files that arrived meanwhile show as new. "<name> is restored."

### 28.5 Delete
- From the list's row ⋯, Active or Archived. Owner and Legal Admins only.
- "Delete <name>?" — "This deletes the table, its answers, comments and history for everyone. It can’t be undone. The documents stay where they came from." — **Cancel** · **Delete table**.
- Then "<name> deleted." (no Undo). The table leaves every list. Its chats stay in History, with the table replaced by "This review table was deleted."; its link shows the same.

---

## 29. Several people at once

- Changes by others — answers read, edited, verified, flagged; comments; columns and documents added or removed; assignments; sharing — show **live**, without reloading.
- Two people editing the same answer: the later save wins, and the earlier editor sees "<name> changed this answer just now." in the card.
- A reading started by one person shows its progress to everyone on the table.
- Losing access while a table is open (removed, or the table archived or deleted) closes it with the matching message (10.1).

---

## 30. Messages

Messages appear the same way as in Intake (same component, position and timing). Messages with Undo stay 10 seconds; a confirmation of three words or fewer has no full stop.

| When | Message |
|---|---|
| Documents added | "Added N documents. I’m filling in every column for them now." → "N rows added and read." |
| Over the document limit | "That would take the table over 10,000 documents." |
| File type refused | "Only PDF, DOC and DOCX files can be added." |
| Better copy | "Reading <file>…" → "<name> read. Its answers are in the table." |
| Watched folders updated | "Updated N files · N changed · N to choose" |
| Column limit | "A table can have up to 100 columns. Remove one first." |
| Column name taken | "<name> is already a column in this table. Give this one another name." |
| Column added | "<name> is filled in for every document." |
| Columns generated | "N columns added to the list. Remove any you don’t want." · "Added “<name>” to the list" |
| Preview | "<name> previewed on 5 documents. Run it when you are happy." / "N columns previewed on 5 documents. Run them when you are happy." · "Discarded the preview" · "Removed the preview of <name>" |
| Templates | "Added “<name>”" / "Added N templates" |
| Column hidden | "Column hidden. Show it again from the toolbar." + Undo |
| Column removed | "<name> removed." + Undo |
| Column saved | "Column saved" |
| Re-run | (one answer) "Answer remains same" · "Answer updated" + Undo · "Re-run found a different answer" + Accept / Reject · (column, rows) "Re-ran <X> · N changed · N to choose" + Show changed / Dismiss |
| Mention loop | "A column can’t use itself, or a column that uses it." |
| Reading stopped | "Stopped. The answers read so far are kept." |
| Still reading | "Still reading this document." |
| Filters | "N of M documents match." / "Filters cleared." |
| Row removed | "Removed from the table." / "N documents removed." + Undo |
| Verify | "Verified" + Undo |
| Unverify | "Verification removed" + Undo |
| Verify all | "N answers verified." + Undo |
| Two answers | "Answer chosen and verified." + Undo |
| Edit | "Answer changed" + Undo |
| Invalid answer | "Enter a real date, for example 30 Jun 2027." / "Enter a number, for example 60 days." / "Add the currency, for example USD 250,000." |
| Restore | "Restored <value>. It needs verifying again." + Undo |
| Comments | "Comment added" / "Comment added. <names> is notified." · "Reply sent" · "Thread resolved" · "Thread reopened" (+ Undo) · "Comment deleted" + Undo |
| Non-legal mention | "<Name> isn't on the Legal team, so they can't be added." |
| Assign | "N rows assigned to <name>." / "…, who now has Review." · "Assignment removed." + Undo |
| Share | "Shared with N more people." / "Sharing updated." |
| Link | "Link copied. Every Legal person can open it." / "Link copied. Only people with access can open it." |
| Export | "Exported N rows to Excel, with a Status and Citation column after each answer." / "Exported N rows to a PDF report, with each answer's clause." (+ ". N answers aren’t verified yet.") / "Exporting N rows. We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working." |
| Template | "Saved template “<name>”" + Undo |
| Rename | "Renamed" |
| Duplicate | "Duplicated as “<name> (copy)”" |
| Archive / Restore | "<name> is archived." + Undo / "<name> is restored." |
| Delete | "<name> deleted." |
| Review mode | "<document> has nothing left to review. Moved on to <next>." / "Everything has been reviewed." |
| Someone else's edit | "<name> changed this answer just now." |
| Archived table (others) | "This review table is archived." |
| Deleted table | "This review table was deleted." |
| No access | "You don't have access to this review table. Ask its owner to share it." |
| Non-legal, in a shared chat | "A review table is here. Only the Legal team can open it." |
| Table not shared with you, in a chat | "A review table you don't have access to" |

---

## 31. Planned for later

- **Vault**: named folders of documents. Then "Review a Vault" as a way to start, a table made from a whole vault and watching it ("N new"), and **Save to Vault**. Until then the Repository stands in wherever the design says Vault, and nothing is saved back to the Repository.
- **Repository folders** watched like SharePoint and Google Drive folders.
- **Review in a table** from the Repository list (documents ticked there start a new table).
- **Intake request documents** (drafts) as a source; more sources (OneDrive, iManage, Dropbox, Box).
- **Grouping an agreement with its amendments** into one row, read together.
- **Managing templates**: renaming, deleting, sharing; templates checked against a playbook.
- **Playbooks** in review tables (checking answers against a playbook).
- Comments and history in exports; where each document came from, shown and exported.
- Group By, list columns and more filters on the list.

---

# Part B — How Clavia behaves

Part B describes what Clavia, the agent, does: how it starts a table, which columns it adds, how it reads and answers, what it does with each kind of message beside a table, and what it never does. The chat's own parts (the ask box, Thoughts, the question card, Copy and Edit under messages, History in the navigation) are Part 1's and are used as they are. "A13.4" points to section 13.4 of Part A.

## B1. Rules that hold in every flow

### B1.1 Who Clavia does review-table work for
- **Legal people only.** For a Non-legal person Clavia never offers, builds or opens a review table (B2.4).
- **Beside a table, Clavia acts with the asker's role** (A3.3), and the server checks every action it takes:
  - Owner, Edit, Legal Admin: everything in B6.
  - Review: answer work on **their own rows** only (bulk edit, re-run one answer, review questions), and questions about the whole table (B5.4).
  - View: has no chat (B5.2).
- When someone asks for something their role doesn't allow, Clavia says who can: "Only people who can edit this table can add columns. <Owner> or someone with Edit can." (B14).

### B1.2 Thoughts
- Every Clavia turn shows **Thoughts** (Part 1), at least "Read your request: <text>". While working, the steps arrive one at a time in the present tense ("Searching the Repository…", "Reading the table…", "Reading the documents…", "Adding columns…", "Adding rows…", "Setting up a review table…", "Editing the table…"); when done they fold, in the past tense, with counts.
- Step wording: "Searched the Repository: <what> · N results / No results" · "Read your request: <text>" · "Read the documents: <N documents or name>" · "Added rows: N documents to <table> · N rows" · "Read the table: <columns> for N documents · N rows" · "Set up a review table: one row per document" · "Added columns: <names> · N columns" / "Added a column: <name>" · "Edited the table: <what>" · and plain lines: "Sorted them by renewal date, soonest first.", "Answered from the answers already in the table.", "Reading every document for it now.", "Following N table instructions.".
- **Thoughts only ever state what actually happened.** A column named in Thoughts is in the table; a count in Thoughts is the real count. (Fixes the prototype, whose Thoughts claimed columns that weren't added.)

### B1.3 Answers come from the documents
- Every answer, in a cell or in the chat, comes from the table's documents and **cites its clause** (page, clause, exact quote). Nothing is answered from memory, from other chats, or from general knowledge about contracts.
- In the chat, an answer taken from a cell cites the **cell** (a chip "<document> · <value>" that selects and shows the cell); an answer read from a document without a cell cites the **clause** ("Clause 12.2", which opens the document there, for who may open it).
- Clavia reads only the table's documents, and the Repository when asked to find documents there (B6.3). It never reaches outside the company's own documents.

### B1.4 Plain and brief beside a table
- One line for an action done ("Sorted by Notice deadline, soonest first."), with Undo where it changes the view. A **card** only when a choice is needed (B4).
- Never the person's own words back as a suggestion. Never a percentage for confidence.
- The chat is forgiving of typos (home and table chats alike), and "them", "those" or "the other N" mean the last set Clavia listed in this chat.

### B1.5 One thing at a time
- One message is answered at a time; a message sent while Clavia is working waits its turn.
- One reading runs at a time per table; a second waits: "Waiting for the current reading to finish".
- Clavia never hangs on a limit: at 100 columns or 10,000 documents it says so and stops (B14).

### B1.6 Verifying is a person's act
- Clavia never verifies, unverifies, flags or removes a flag on its own (B13). The one way the chat changes answers is a **bulk edit the person confirms** (B6.4): that is the person's edit, so, as in A19.4, the answers become verified by them and any flag is removed.

---

## B2. Starting a table from Home and from New Review Table

### B2.1 What Clavia does with a message on Home
Every message is typo-fixed first. Then, in this order:

| # | The message | What Clavia does |
|---|---|---|
| 1 | A greeting that asks nothing ("hi", "good morning") | "Hi <First name>. I can find documents in the Repository, answer questions about them, and draft from what they say." / "For work across many documents, I set up a review table: one row per document and one column per question, with every answer linked to the clause it comes from." / "Where would you like to start?" + suggestions: "Analyse my files in a review table" · "Which contracts renew in the next 90 days?" · "Summarise the <counterparty> agreement" (a real counterparty the person can open) |
| 2 | An open ask ("what can you do", "help") | The same, without "Hi <name>." |
| 3 | Thanks | "You’re welcome. Ask me anything else about your contracts." |
| 4 | "ok", "sure", "got it" | "Okay. Ask me anything about your contracts when you’re ready." |
| 5 | **A question about one document**, or one counterparty's documents ("When does the Kestrel agreement renew?", "What is the liability cap with Brightline?") | Answered straight in the chat from that document, citing the clause. No table (B2.5) |
| 6 | **A summary, comparison or explanation** of one or a few named counterparties | Answered in the chat (B2.5) |
| 7 | **A draft** to one counterparty ("Draft a non-renewal notice to Kestrel Freight") | Drafted from that document, with no table (B6.9) |
| 8 | A named company that has no documents in the Repository | "I couldn’t find any documents with <name> in the Repository. Add the documents you want to review from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document." |
| 9 | **A search across documents** (a type, counterparties, a date window, a clause topic, "all our contracts") | Searches the Repository (B2.2), says what it found and asks (B2.3) |
| 10 | A request to review documents, with none attached and nothing to search for | "Which documents would you like to review? Add them from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document[, showing the <a>, <b> and <c> for each]." The + button is highlighted until used; the next documents sent carry on with this request |
| 11 | Documents sent with or without words | B2.6 |
| 12 | Anything else | "I can’t help with that one, but I can find documents in the Repository, answer questions about them, and draft from what they say." + the other two paragraphs of 1 and the suggestions |

### B2.2 How a search is read
- **Document type:** NDA, non-disclosure, confidentiality agreement → NDAs; DPA, data processing agreement → DPAs; statement of work, SOW; order form; amendment; MSA, master (services) agreement; supplier, services, licence, subscription agreement; renewal order — and every contract type the company keeps in Settings.
- **Counterparty:** a counterparty in the Repository named in full, or by a word that starts exactly one counterparty's name ("Brightline" → Brightline Hosting).
- **Date window** (when the words are about renewing, expiring, ending or being due): "in the next 90 days", "within 6 months", "between January and June 2027", "in March", "next year", "this year", "in 2027", "next month", "next quarter", "soon" (90 days). "Renewals" or "expiring" with no window means the next 90 days, and the reply says so.
- **Clause topics** ("change of control", "liability caps", "termination rights") are kept as **what to find** for the columns (B3.1), alongside any search words. Every topic in the request is kept. (Fixes the prototype, which replaced a whole request with its change-of-control part.)
- **Signed:** the Repository holds signed documents, so a search there is always over signed documents.
- With a window, results are ordered by renewal date ("Sorted them by renewal date, soonest first.").
- **A named SharePoint or Google Drive folder** ("our order forms in Google Drive"): Clavia opens that folder through the company connection and says "I found the folder. Its N documents will be checked, and only those that match will be kept." When the table is made, the files that don't match are left out, and Clavia says how many ("12 of the 40 files in the folder matched; the other 28 were left out.").
- The chat is named from the search: "Contracts renewing Jan–Jun 2027", "NDAs renewing in the next 90 days", "Signed DPAs", "Brightline Hosting contracts", "All contracts". The reply says "contracts" when the person said contracts, "documents" otherwise.

### B2.3 "I found N…" and the question card
- Reply: "I found 59 signed master agreements." / "I found 233 contracts that end or renew in the next 90 days." / "I found 3 documents with Brightline Hosting." The verb is "end or renew" when any found does not renew by itself.
- Then, for a Legal person, the question card (B4) asks: **"Put these documents in a review table?"** ("Put this document in a review table?" for one; "Use the documents you added earlier?" when they were attached earlier in this chat). The card shows the set: "<N> documents" and where they are from ("Repository", "SharePoint · Legal / NDAs", "Google Drive · Commercial / Renewals 2027", "Your computer", or one line per source when several). Options:
  1. **Use these documents** (Recommended)
  2. **Choose other documents** — the + menu opens; the next documents sent carry on with the same request, and the card's answer reads "Added N other documents".
- **Use these documents:** the table is made (B2.7).
- Nothing found: "I couldn’t find any <type or documents> <with X> <that renew …> in the Repository." plus the line of B2.1 row 10.
- Over 10,000 found: "I found 12,400 documents, more than a table can hold (10,000). Narrow it by type, counterparty or dates." — no card.

### B2.4 A Non-legal person
- Clavia never offers a review table, never shows the card of B2.3 and never builds a table for them.
- Asked to compare or analyse documents ("compare these 5 contracts in a table"), it answers **in the chat itself**: its analysis, or a plain table in the message (one row per document, a few columns), from the files they attached and the documents they may open. It says nothing about review tables, unless asked; then: "Review tables are for the Legal team. I can answer here from the documents you added."

### B2.5 One-document questions and summaries on Home
- **One document or one counterparty's family:** "<Counterparty> has N documents with us." (when several), then for up to 3 documents the name and the answer with its clause: "Renewal date: 31 Jan 2027 · Clause 12.2". Read from the document; no column, no table.
- **Summary:** for up to 3 documents, the name and a few sentences: "A <type> between us and <counterparty>, where we are the customer. It started on <date> for an initial term of N months, and renews automatically on <date> unless notice is given N days before. Liability is capped at <cap>, and the law of <law> governs it. Annual fees are <amount>." Then "And N more: 4 amendments, 4 order forms and 7 others."
- **Compare** (two or more counterparties and a topic): "Here’s how they compare on <topic>:" then for each, the main document, the answer and its clause. Without a topic Clavia asks, on the question card, what to compare (its suggestions are the common topics: liability cap, renewal and notice, termination, governing law; Something else).
- A counterparty named but not found is said: "I couldn’t find <name> in the Repository." — never dropped silently. (Fixes the prototype.)
- **Several documents and a question across them** (more than one family) is a search (B2.1 row 9), not an answer here.

### B2.6 Sending documents
- Documents are added from the ask box's + (Upload files, Repository, SharePoint, Google Drive) or dragged onto it, and show as cards (up to 10 one by one; 11 or more as one card per source with a list). Only PDF, DOC and DOCX are accepted (A13.4).
- Sent from Home: a new chat, named from the words (cut short) or "New Review Table". The table is made at once (B2.7); there is no "Put these documents…" card when the person sent the documents themselves.
- Sent in a chat that already has a table: the question card asks **"Add these to <table>, or start a new table?"** — **Add to <table>** (Recommended) · **Start a new table** (B5.3). Added: "Added N documents to <table>. I’m filling in every column for them now." N is the number sent; a file already in the table is added again as its own row (A13.6).
- Words sent with the documents are read as **what to find** when they ask something (a question, a topic, "find the notice period"); words like "review these", "put these in a table", "here are the contracts" ask nothing (B3).

### B2.7 Making the table
- Thoughts: "Read the documents: N documents" (up to 6 names) | "Set up a review table: one row per document" | then the first columns' step (B3).
- The table opens **beside the chat**; the navigation stays as it is. The chat shows the table card: "<table name> · Review table · N documents · N columns[ · reading]"; clicking it opens the table beside the chat.
- The person who asked owns it.

### B2.8 Naming the table
In order: the name the chat already has from a search ("Signed master agreements"); "<Counterparty> contracts" when every row has one counterparty; "<Type> review" when every row has one type ("DPA review"); else from the request: "Supplier contract review", "Customer contract review", "NDA review", "Contract review". A chat with no name takes the table's name. Taken already by the person: a number is added ("NDA review (2)").

### B2.9 Other chat jobs
- The Chat part's **renewal calendar** job stays a separate job, and the **issues list** stays for one document. Clavia never turns either into a review table, and a review table never replaces them.

### B2.10 From the Create page
- Send opens a new chat (A9.2):
  - **Start in chat** with documents added: as B2.6. With words only: Clavia searches the Repository and asks with the card of B2.3.
  - **Start from a template:** the templates' columns are added first and read (A27.3); the request's own topics are added after them, without repeating a column. With no documents yet, Clavia asks for them: "Which documents should I use? Add them from the Repository, your computer, SharePoint or Google Drive."
  - **Start from the Repository:** the chosen documents become the rows; the first columns follow B3, after any template's.
- A template named in the words ("use my NDA renewal template") is used the same way.

---

## B3. The first columns

### B3.1 When the request says what to find
- When the request (or the words sent with the documents) names what to find — topics ("liability caps, renewal notice deadlines, termination rights and change of control"), or a question ("Which of these renew before June, and what notice do we need?") — Clavia **adds those columns and reads them at once**.
- Thoughts: "Added columns: <names> · N columns". Chat: "Adding the <A>, <B> and <C> columns for what you asked." with the reading row (B6.12), then "I’ve added the <A>, <B> and <C> columns for what you asked, and read all N documents. You can edit or remove them from each column’s menu." + Undo (removes them and their answers).
- If the request was a question, Clavia then answers it from the new answers (B7), and offers up to 3 suggestions (B11).
- Which columns a topic or question needs: B3.3. A topic Clavia has no column for becomes **one** new column, named from the topic, with the topic as its prompt (B3.3, last row).
- Example, board 4's request: "Review our supplier master agreements before renewal season: liability caps, renewal notice deadlines, termination rights and change of control." → Liability cap, Cap amount, Notice period, Notice deadline (prompt: "The last day we can give notice to stop the agreement renewing: @Renewal date minus @Notice period", with Renewal date added for it), Termination rights, Exit without cause, Change of control.

### B3.2 When it doesn't
- When the request doesn't say exactly what to find — Clavia isn't sure, has only an idea of what would be useful, or has none — the table opens with **rows and no columns**, and Clavia **always** asks with the **question card** (B4):
  - Before the card: "Your review table is ready, with one row per document. What should I look for first?"
  - The card: **"What should I look for in these documents?"** with **1 to 3 suggested columns**, each as a short question with its column name ("When do they end or renew? — Renewal date, Notice period"), one marked **Recommended**; **Something else** (type your own question); **Skip**.
  - Picking a suggestion adds that column (or those columns) and reads them at once, with Undo. Something else adds a column for the typed question (B3.3). The card then asks again with the next suggestions, until the person presses **Skip** or adds 3 in a row. Skip closes it: "No columns yet. Ask a question, or use + Add column or Add columns in the table."
  - Under the card the message reminds: "You can also add columns yourself: + Add column for one, or Add columns to describe several."
- **Suggestions** come from what the documents are and what the request hints at:
  - mostly NDAs: "When does the confidentiality obligation end?" · "Which law governs them?" · "Who are the parties?"
  - mostly DPAs: "How are sub-processors approved?" · "How fast must a breach be reported?" · "Where is the data hosted?"
  - otherwise: "When do they end or renew?" · "What is the liability cap?" · "Can they be assigned?", then "Which law governs them?" · "Can we end them early?" · "What are the payment terms?"
  - a hint in the request comes first ("before renewal season" → "When do they end or renew?").
  - Never a column the table already has, never the person's own words back, one suggestion per column.

### B3.3 Which columns a topic or question needs
Matched by meaning, not only by these words; and **a column already in the table that answers it is used, by its name or its prompt, whoever made it** (a template's, a renamed one, one Clavia made earlier). (Fixes the prototype, which offered duplicates of the table's own columns.)

| The topic or question is about | Columns (name — answer type) |
|---|---|
| Renewal, notice, deadlines, expiry | Renewal date — Date · Notice period — Number · Notice deadline — Date, prompt "The last day we can give notice to stop it renewing: @Renewal date minus @Notice period" |
| Renewing automatically | Auto-renews — Pick list (one): Yes / No |
| End date, when the term ends | End date — Date |
| Liability, caps | Liability cap — Free text (and Cap amount — Currency when an amount is asked for) |
| Change of control, acquisition, merger | Change of control — Pick list (one): Consent needed / Notice only / Not addressed |
| Assignment, transferring the contract | Assignment — Free text |
| Ending early, termination, exit, walking away | Termination rights — Free text · Exit without cause — Pick list (one): Us only / Either party / Neither |
| Governing law, jurisdiction, "what law governs" | Governing law — Free text |
| Payment, invoices | Payment terms — Free text |
| Fees, value, spend | Annual value — Currency |
| Insurance · audit · service levels | Insurance · Audit rights · Service levels — Free text |
| The counterparty, the parties | Counterparty · Parties — Free text |
| Our side (buyer or seller) | Our side — Pick list (one): Buyer / Seller |
| Start date, initial term | Start date — Date · Initial term — Number |
| Signed by both | Signed by both — Pick list (one): Yes / No |
| Sub-processors · breach notice · data location · deletion on exit · international transfers | One Free text column each |
| A summary of each document | Summary — Free text (one line, short or full, from the words) |
| Anything else | **One** new Free text column: a short name from the question (up to three words, question words left out), and the question as its prompt. The offer card shows both, and they can be changed (B6.11) |

### B3.4 A draft as the first request
- "Draft a non-renewal notice to Kestrel Freight" from Home is drafted from that document with no table (B6.9).
- In a table's chat, a draft reads the answers it needs from the table; when a column it needs is missing it reads the document without adding one (B6.9).

---

## B4. The question card

Every choice Clavia asks for uses the **existing question card** of Part 1 (as in Intake Submit with AI, Playbook Build with AI and Templates): it rises above the chat box, one question at a time, each option a row with its number (1–4), the recommended option marked **Recommended** and selected from the start, **Something else** (a free-text row) unless the question is a fixed choice, **Skip** where the question can be skipped, and **Next**. Keys 1–4 pick, Enter moves on. Typing in the chat box while a card is up answers it as Something else. On the last question the answers post as the person's message. Nothing new is drawn.

The questions Clavia asks in Review tables:

| Question | When | Options | Kind |
|---|---|---|---|
| "Put these documents in a review table?" | A search found documents (B2.3) | Use these documents (Recommended) · Choose other documents | Needed · fixed |
| "What should I look for in these documents?" | First columns, request unclear (B3.2) | 1–3 suggestions · Something else · Skip | Can skip |
| "Add these to <table>, or start a new table?" | Documents or a new review request in a chat that has a table (B5.3) | Add to <table> (Recommended) · Start a new table | Needed · fixed |
| "Add a <name> column?" (the offer card) | A typed question needs a column the table doesn't have (B6.11) | Add column (Recommended) · Not now; the column's **name and prompt** are shown and can be changed | Needed · fixed |
| "List them here, or filter the table?" | A "which ones" answer has more than 5 (B7.2) | List them · Filter the table (Recommended) | Needed · fixed |
| "Which documents should I change <column> for?" | A bulk edit names no documents (B6.4) | All N · The ones I name (Something else) | Needed |
| "Change N answers in <column>?" (the confirm card) | Before a bulk edit, a removal, an assignment, or a re-run (B12) | Change N answers / Remove / Assign / Re-run (Recommended) · Cancel; the changes are listed (8 shown, "and N more") | Needed · fixed |
| "Re-run the columns this affects?" | After an instruction is saved or changed (B9.2) | Re-run N columns (Recommended) · Not now | Needed · fixed |
| "Which table do you mean?" | A message names a table the chat doesn't have open and the name fits several | One row per table · Something else | Needed |
| "What should I compare them on?" | A compare with no topic (B2.5) | Liability cap · Renewal and notice · Termination · Something else | Needed |

---

## B5. The table's chat

### B5.1 One shared chat per table
- A table has **one chat**, shared by the owner, Edit, Legal Admins and Review people on it. It is the chat the table was made in. Everyone in it sees every message; each message shows who asked.
- Clavia answers each person **with that person's role** (B1.1): the same question from an Edit person and from a Review person can get different actions, and a Review person's answers cite only their rows (B5.4).
- The chat shows in each of those people's History (navigation). From the list, **Edit with Chat** opens the table beside this chat; **Open** opens it with the chat hidden, and Show chat brings it back.
- People added to the table later see the whole chat from the start.

### B5.2 View has no chat
- View opens the table without a chat (A10.1) and can't read it. Chat answers are never shown to View, even quoted elsewhere.

### B5.3 Several tables in one chat
- A chat can hold several tables. Clavia acts on **the table open beside the chat**; the switcher above it lists the chat’s tables (A10.5).
- A message that names another of the chat's tables ("in the DPA table, which ones…") switches to it first: "Switched to <table>." then the answer. When the name fits several: the card "Which table do you mean?".
- A **new review request** (documents sent, or a new search) in a chat that has a table asks: **"Add these to <table>, or start a new table?"**. Start a new table makes it in the same chat and opens it.
- Someone in the chat who isn't on one of its tables sees it as "A review table you don't have access to"; Clavia never answers them from it: "You don't have access to <that table>. Ask its owner to share it."

### B5.4 A Review person in the chat
- Can ask about the whole table; Clavia may use every answer to reply (counts, summaries), but **cites and quotes only their own rows**, and opens nothing on other rows. Example: "14 of the 59 renew before June; 3 of them are yours to review: <chips to their 3 rows>."
- Can act only on their own rows: bulk edit their answers, re-run one of their answers, "what's left for me?", "which of mine are flagged?". Asking for more: "You review the rows assigned to you, so I can change only those. <Owner> or someone with Edit can change the rest."
- Can't add columns, documents or instructions, rename, share or assign (B1.1).

### B5.5 Archived and deleted tables
- **Archived:** for the owner and Legal Admins, Clavia still answers questions from it; any change gets "This table is archived. Restore it to change it." Others see "This review table is archived." in place of the table and can't ask about it.
- **Deleted:** the chat stays, the table is replaced by "This review table was deleted.", and Clavia says so if asked about it.

---

## B6. What Clavia does with each kind of message beside a table

Tested in this order (the first that fits wins). Each reply's exact words are below and in B14.

| # | The message | Section |
|---|---|---|
| 1 | Small talk: greeting, open ask, thanks, ok | B6.1 |
| 2 | A view change: sort, filter, show only, show all, hide or show a column | B6.2 |
| 3 | Adding documents by naming them or their source | B6.3 |
| 4 | Changing answers: "set / change / make <column> to <value> for …" | B6.4 |
| 5 | Assigning rows | B6.5 |
| 6 | Column changes: add, rename, remove, move, re-run | B6.6 |
| 7 | Instructions: "from now on…", list, change, remove | B9.2 |
| 8 | Review questions: needs review, flagged, verified, assigned to me, who verified, what changed, unreadable rows | B6.7 |
| 9 | Actions Clavia doesn't do: verify, flag, share, export, save as template, archive, delete | B6.8 |
| 10 | A draft | B6.9 |
| 11 | Summaries and comparisons | B6.10 |
| 12 | A question: answered from the table (B7), or from one document, or needing a new column (offer card) | B6.11 |
| 13 | Off-topic | B6.1 |

### B6.1 Small talk and off-topic
- Greeting: "Hi <First>. Ask me anything about the N documents in this table."
- Open ask: "I answer questions about the N documents in this table, add a column for anything it doesn’t cover yet, filter and sort it, and draft emails and notices from what the documents say."
- Thanks: "You’re welcome." · OK: "Okay. Ask me anything else about this table when you’re ready."
- Off-topic (nothing about documents, the table, its answers or its review): "I can only help with this table and its documents. Ask about a clause or a term, and I’ll add it as a column if the table doesn’t have it yet."
- Review and action words are never off-topic (B6.7, B6.8). (Fixes the prototype.)

### B6.2 View changes
For everyone with a chat. They change only the asker's view, happen at once, and always carry **Undo** (for Hide, Undo and Show it do the same).
- **Sort:** "sort by <column> [soonest first / highest first / A to Z …]" → "Sorted by <Column>, soonest first." (dates: soonest/latest first; numbers and amounts: lowest/highest first; text: A to Z / Z to A) + Undo → "Undone.". No such column: "This table has no <words> column to sort by."
- **Filter by value:** "show only the ones with 30 days' notice", "filter to Either party" → "Filtered the table to the 7: Notice period is 30 days. Show all 27" + Undo.
- **Show only named documents** ("show only Brightline and Kestrel") → "Filtered the table to the 2. Show all 27". A name not in the table: "There’s no <name> in this table." and, for those who may add documents, the offer of B7.7.
- **Show all / clear filters:** "Cleared the filters. All N rows are back."
- **Hide:** "hide <column>" → "Hid <Column>. Its answers are kept; show it again from N hidden columns in the toolbar." + **Undo** → "<Column> is showing again."
- **Show a hidden column:** "show the <column> column" → "<Column> is showing again."
- An answer that sorts or filters the table (B7.3) says so and carries Undo too. (Fixes the prototype, where those had none.)

### B6.3 Adding documents by chat
Owner, Edit, Legal Admin.
- "Add the MSAs from the Repository", "add the Kestrel contracts", "add the order forms in the Renewals folder on Google Drive": Clavia finds them (B2.2), then asks with the confirm card: "Add N documents to <table>?" listing them (8 shown, "and N more") — **Add N documents** (Recommended) · **Cancel**. Added: "Added N documents to <table>. I’m filling in every column for them now."
- Documents attached and sent: B2.6.
- None found: "I couldn’t find any <words> in the Repository."
- **Removing documents:** "remove the Kestrel documents", "take out the expired ones" → the confirm card "Remove N documents from the table?" listing them — "Their answers leave this table. The documents stay where they came from." — **Remove** · **Cancel**. Then "Removed N documents." + Undo (A16.2).
- Others: "Only people who can edit this table can add documents. <Owner> or someone with Edit can."

### B6.4 Changing answers (bulk edit)
Owner, Edit, Legal Admin on any row; Review on own rows.
- "[please] set / change / make / update <column> to <value> [for <documents> / for all]".
- No documents named: the card "Which documents should I change <column> for?" (All N · Something else).
- The value is checked like a cell edit (A17.4): "Enter a real date, for example 30 Jun 2027." · "Enter a number, for example 60 days." · "Add the currency, for example USD 250,000." A Pick list value must be one of its options: "<value> isn’t one of <Column>’s options: <options>."
- Answers that are verified are included only when named one by one; with "for all", the card lists them separately: "N verified answers are left as they are." Answers already at that value are left out: "<Column> is already 90 days for them."
- **Confirm card:** "Change N answers in <Column>?" with "<document> <old> → <new>" rows, and the note "They’ll show as changed by you and verified. The old answers stay in History." — **Change N answers** · **Cancel**.
- Change: each answer is set, verified by the asker, any flag removed, History "Edited by <name> · Clavia read <value>" (A19.4). "Changed <Column> to 90 days for Ridge Utilities and Gale Insurance." (names for 3 or fewer, else "for N documents") + Undo → "Undone; the old answers are back." Cancel: "Cancelled. Nothing was changed."
- Answers in columns that mention this column (A15.7) are marked Needs review if not verified, and the message says so: "<Other> uses <Column>, so N of its answers are marked Needs review."
- View has no chat; Review asking beyond their rows: B5.4.

### B6.5 Assigning rows by chat
Owner, Edit, Legal Admin.
- "Assign the Brightline rows to Grace", "give Priya the ones renewing in December": the confirm card "Assign N rows to <name>?" listing them — **Assign** · **Cancel**. Someone without Review or more: the card says "<name> gets Review." Done as A24.4, with Undo.
- "Unassign Grace's rows" → card "Unassign N rows from <name>?".
- A Non-legal person: "<Name> isn't on the Legal team, so they can't be given rows."

### B6.6 Column changes by chat
Owner, Edit, Legal Admin. Others: "Only people who can edit this table can change its columns. <Owner> or someone with Edit can."
- **Add:** "add / create / include a <name> column [for <topic>]", "add columns for liability cap and termination for convenience": added and read at once (they were asked for by name), as B3.1: "Adding the <A> column." → "Added the <A> column to the table." + Undo (removes it and its answers). Names map to B3.3; anything else becomes a Free text column named as typed, with the prompt "Does the document include a <name> clause? If it does, what does it say?". Already there: "<A> is already in the table." with **Go to the column**.
- **Rename the table:** "rename this table to <new>" → "Renamed the table to <New>." + Undo (A28.1).
- **Rename:** "rename <column> to <new>", "call it <new>" (the last column Clavia added) → "Renamed <Column> to <New>." Mentions follow (A15.7). Unknown: "Which column should I rename? Say, for example, “rename Notice deadline to Exit date”."
- **Remove:** "remove / delete <column>" → the confirm card "Remove <Column>?" — "This removes the column and its N answers from this table, verified ones included." (+ the mention note of A15.2) — **Remove column** · **Cancel**. Then "Removed <Column> and its N answers." + Undo → "<Column> is back in the table, with its N answers." (Fixes the prototype, which removed without asking.)
- **Move:** "move <column> after <other>" / "to the start" → "Moved <Column> after <Other>." + Undo.
- **Re-run:** "re-run <column>", "read the Brightline row again", "re-read the notice period for Kestrel" → the confirm card "Re-run <Column>?" — "N answers will be read again. Verified and edited answers that read differently will wait for you to accept or reject." — **Re-run** · **Cancel**. Then the reading row, and the outcome: "Re-ran <Column> · 3 changed · 1 to choose." The same box shows in the toolbar with **Show changed** and **Dismiss** (A15.6). A Review person may re-run one of their own answers this way.
- **Change a prompt or type:** "change the notice period column to a number", "make the cap column ask for the amount in dollars": Clavia shows the new prompt and type on the confirm card "Change <Column>?" ("Prompt: … · Answer type: …") — **Save and re-run** · **Cancel**; when the column has verified answers the card adds "Verified answers that read differently will wait for you. Say “and re-read the verified ones” to replace them."
- Unknown column: "I can’t find a column called “<words>”."
- At 100 columns: "This table already has 100 columns, the most it can have. Remove one first, then ask again." — and nothing else happens.

### B6.7 Review questions
For everyone with a chat (a Review person's answers cover their own rows only, B5.4). Clavia answers from the review states; nothing is changed.
- "How many answers are verified?" → "120 of 413 answers are verified. 65 need review and 4 are flagged." + **Start review**.
- "Which answers need review?" / "what's flagged?" → the list rule of B7.2: up to 5 listed ("<document> · <column> · <answer>" chips), more: "List them here, or filter the table?".
- "What's assigned to me?" / "what's left for me?" → "You have 12 rows; 7 answers in them still need review." + **Review your 7**.
- "Who verified the Pylon renewal date?" → "Grace Coleman verified it on 26 Oct." with a chip to the cell.
- "What changed in the Ridge notice period?" / "where does it come from?" / "why is it 16 Sept?" → the cell's History in one or two lines, or its reasoning and citation.
- "Which documents couldn't be read?" → "2 documents couldn’t be read: <chips>. Upload a better copy from each row." (the last sentence for those who may).
- "How many NDAs are in this table?" → counted from the documents.

### B6.8 What Clavia doesn't do, and says where it is
- **Verify, unverify, flag, remove a flag** ("verify all the Brightline answers", "flag the risky ones"): "Verifying is for you to do, so I don’t verify answers. Open an answer and use Verify, or Verify all in the document view." / "…use Flag on the answer." Clavia may offer **Start review** or filter to the answers in question.
- **Share:** "Use Share at the top of the table to add <name>." (with the role words when given).
- **Export:** "Use Share › Export at the top of the table, or tick rows and use Export."
- **Save as template:** "Use Save › Save as template at the top of the table."
- **Archive, restore, delete:** "Use ⋯ on this table’s row in the Review Tables list: Archive or Delete." (for those who may; others: "Only <owner> or a Legal Admin can archive or delete this table.").
- **Accept or reject a re-run's new reading:** "Open the answer and use Accept or Reject under it." (it's the person's choice, like verifying).
- **Calendar, reminders, charts, emails sent for you:** "I can’t add reminders or send anything. I can list the dates, or draft the email for you to send."
- These never become columns. (Fixes the prototype, which offered junk columns such as "Export table excel".)

### B6.9 Drafts
- A draft to a counterparty in the table ("Draft a non-renewal notice to Brightline", "write an email to Kestrel about the liability cap"): Clavia reads the answers it needs from the table (Renewal date, Notice period; the cap) and, for any it lacks, reads the document without adding a column.
- **Notice:** "Here is a notice of non-renewal to <counterparty>, under clause <n>. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it." then the notice: "Subject: Notice of non-renewal – <document type>" / "Dear <counterparty> team," / "We refer to the <type> between us and <counterparty> dated <start>. In accordance with clause <n>, we give notice that we do not wish the agreement to renew at the end of the current term, on <renewal date>." / "Please confirm that you have received this notice." / "Kind regards, <your name>". Our own deadline is left out of the letter.
- **Email:** "Here is a draft to <counterparty>. Edit it before you send it." then Subject, greeting, the points with their clauses, a closing.
- When an answer it drafts from isn't verified, the message says so: "The renewal date isn’t verified yet; check clause 14.2 before you send it."
- A draft to several ("a renewal reminder for the ones due in December"): one draft per counterparty, up to 5; more: "That’s 14 drafts. I’ll write them one per counterparty in this chat. Go ahead?" (card: Write 14 drafts · Cancel).
- No counterparty: "Which contract is this about? Name the counterparty, for example “Draft an email to Kestrel Freight about the liability cap”, and I’ll write it from that contract."
- Nothing is sent; drafts are copied with the message's Copy.

### B6.10 Summaries and comparisons
- **One document or family** ("Summarise the Brightline agreement"): answered in the chat as B2.5, from the table's documents.
- **Compare** named documents in the table on a topic ("Compare Brightline and Kestrel on liability cap"): from the cells when the column exists, else from the documents, each with its clause. A name not in the table is said (B7.7), never dropped.
- **Every document** ("summarise each one in a line"): a Summary column, through the offer card (B6.11): "Add a One-line summary column?".

### B6.11 Questions, and the offer card
1. **The table already answers it** (its columns, by name or prompt, B3.3): answered from the answers (B7).
2. **About one document (or family) and no column has it** ("What law governs the Kestrel agreement?"): answered from that document, citing the clause, without adding a column: "Kestrel Freight – Supplier Agreement · Governing law: England and Wales · Clause 23.1".
3. **Across documents, and no column has it**, for owner, Edit, Legal Admin: the **offer card** "Add a <Name> column?" with "The table doesn’t have this yet. I’ll fill it in for all N documents, then answer your question." The card shows the **name and prompt** Clavia will use, both editable. **Add column** adds it and reads every document (with Stop), then answers; **Not now**: "No column added."
   - Several columns: "Add <A>, <B> and <C> columns?".
   - Two questions in one ("…and what are their liability caps?"): each part is answered in turn; each part needing a column gets its own card.
4. **Across documents, no column, and the person can't add one** (Review): "This table has no <A> column, and only people who can edit it can add one. I can answer from the ones it has: <list>."

Suggestions clicked, the first request, and "add a … column" are added at once (B3.1, B6.6); only typed questions get the offer card.

### B6.12 Reading in the chat
- While reading: a row "Reading N of M" with a bar and **Stop**. A second request waits: "Waiting for the current reading to finish".
- **Stop:** "Stopped. The answers read so far are kept." The row becomes "Stopped after N of M", and the message: "Added the <A> column. Reading stopped after N of M." with **Read the other N**. (Fixes the prototype, which pointed to a toolbar Run all for this; Run all belongs to preview columns only, A15.3.)
- Done: the message turns to the past tense. If the person is elsewhere: "<table> is ready." with Open, and the chat is marked unread.
---

## B7. Answering from the table

### B7.1 Where answers come from
- **The table's answers first**, counted from the cells, never from the words of the question. Thoughts: "Read the table: <columns> for N documents · N rows" | "Answered from the answers already in the table."
- Each cited cell is a **chip** "<counterparty> · <value>" (with the document type when a counterparty has several); clicking one shows the table, clears that person's filters, shows the column if hidden, and selects the cell.
- An answer about a column that is still being read for some rows reads them first ("Reading them now, then answering."), for those who may run a reading; for others: "I’ve read N of M so far." and the answer from those.

### B7.2 "Which ones…" and lists
- **5 or fewer:** listed in the chat: "These 4: <chips with values>."
- **More than 5:** "<Column> is 60 days for 7 of the 27 documents." then the card **"List them here, or filter the table?"** — List them · **Filter the table** (Recommended). List: "These 7: 1. <document> · <value> …". Filter: "Filtered the table to the 7. Show all 27" + Undo.
- **None:** "None of the 27 documents has a <Column> that is <value>."
- **Comparisons with amounts** ("a cap over $1m", "more than 60 days' notice", "at least 12 months"): compared as numbers, in the same currency; answers in words that can't be compared are said: "3 give the cap as a rule in words, so I left them out: <chips>."
- **Pick lists and yes-or-no:** counted by option: "15 of the 59: Us only. Either party: 9. Neither: 35."
- **Presence** ("which have a non-solicit clause"): "N of the M documents have an answer for <Column>: <chips>. The other N don’t mention it."
- **Summary of a column** ("what are the notice periods?"): "<Column> across 27 documents: 90 days in 10, 60 days in 7, 30 days in 4. Not found in 6." (up to 3 common answers, then "and N others, for example: <5 chips>").

### B7.3 Dates, order and windows
- **Before a date** ("Which renew before 1 January 2027?", "What do we need to act on before March?"): renewal words use Renewal date, acting words use Notice deadline. "**21 of the 27 renew before 1 January 2027.**" + a small table (Document · Renewal date · Notice deadline; 10 rows, "11 more in the table") + "13 of their notice deadlines have already passed, and 2 are due in the next 30 days." / "None of them renews before …".
- **Order** ("which come first", "most urgent", "next deadline"): "The first 5 notice deadlines: <chips>. I’ve sorted the table by Notice deadline, soonest first. 16 have already passed." + **Undo**.
- **A window** ("Which end in March?", "…in the next 60 days"): "N of the M documents end or renew in March 2027: <chips>." + the sort with Undo.
- **The window the chat searched** ("which renew in that window?"): "All 101 end or renew in that window: 88 renew automatically and 13 simply end. I’ve sorted the table by notice deadline, so the ones that need a decision soonest are at the top." + Undo.
- "Which renews last?", "list the renewal dates": answered as asked (the last one; the list rule of B7.2). (Fixes the prototype, which gave the window sentence to every renewal question.)
- In the small table, a document name opens the document at that column's clause, and a value selects its cell.

### B7.4 Saying what isn't verified
- An answer that cites answers says how many of them **aren't verified yet**: "9 of these 14 aren’t verified yet." It says nothing when all are verified.
- When every cited answer is verified: no note.
- A Review person's answers count only their rows (B5.4).

### B7.5 The message after reading
- After the first columns are read (B3.1), and after a large reading, Clavia sums up what stands out, and says its counts are **its readings**, then how many need review:
  - "I’ve set up seven columns for the review: Liability cap, Cap amount, Notice deadline, Notice period, Termination rights, Exit without cause and Change of control, and read all 59 agreements."
  - "From my readings, three things stand out. 4 agreements have their renewal notice deadline in the next 90 days, so those decisions are due now. 35 of the 59 give us no way to end early without cause (we can walk away on notice from 15), so for most suppliers the renewal notice is our main lever. And 14 suppliers need our consent before a change of control, so a sale of any of them would come to us first."
  - "None of these answers is verified yet, and 65 need review." + **Start review**.

### B7.6 One document, no column
- "What is the liability cap for Brightline?" when the table has a Liability cap column: answered **from the cell** (its words, its review state): "Brightline Hosting – Master Agreement · Liability cap: Capped at the fees paid in the 12 months before the claim… · Clause 11.3 · not verified yet."
- Without such a column: read from the document, citing the clause, without adding a column (B6.11).
- Intent words are answered as asked (who verified it, where it comes from, why, what changed: B6.7). (Fixes the prototype, which gave the same row answer to all of them.)

### B7.7 A counterparty that isn't in the table
- "There’s no <name> in this table." Then, for those who may add documents, when the Repository has its documents: "The Repository has 3 documents with <name>. Add them to the table?" (card: Add 3 documents · Not now). Added and read; then the question is answered.
- When it has none: "…and I couldn’t find any in the Repository either."

### B7.8 Unread rows
- When a reading was stopped, an answer adds "I’ve read N of M so far." and **Read the other N** (for those who may run a reading).

---

## B8. How Clavia reads an answer

### B8.1 What it reads
- For each cell, Clavia reads **the whole file** of that row: the body, schedules, annexes, and anything else in it. It reads **only that file** (one row per file, A2.2).
- It follows the column's prompt, its answer type and options, the table's instructions (B9.2), and, when the prompt mentions columns, their answers on that row (A15.7).
- Scanned PDFs are read with text recognition. A file with no text gives Unreadable cells (A13.7).

### B8.2 The answer
| Type | How Clavia writes it |
|---|---|
| Free text | One or two plain sentences that answer the prompt, with the key figure first ("Capped at the fees paid in the 12 months before the claim, about $627,000 at current fees. Death, personal injury and fraud are outside the cap.") |
| Date | One date, "30 Jun 2027". When the document gives a rule, the date it works out to, with the rule in the reasoning |
| Number | The number and its unit as the document puts it ("90 days", "3 years") |
| Currency | The amount with its currency ("USD 627,000"); a rule in words when the document gives no figure ("12 months of fees") |
| Pick list | Exactly one option (one), or every option that applies (many); never a value outside the options. When none fits: Not applicable, with why |
| Clause text | The clause's words exactly as written, with its number |

### B8.3 Reasoning and citations
- **Reasoning:** a few sentences on what the document says, where, and how Clavia got from it to the answer: "The current term ends on 1 Mar 2027, counting 24 months from the start date in clause 14.1.[1] Clause 14.2 renews it for further periods of 12 months unless either party gives at least 90 days’ written notice before then.[2] Counting back 90 days from 1 Mar 2027 gives 1 Dec 2026."
- It says what it checked ("I also checked the schedules and the amendments in the file and found nothing that changes this.") and what it isn't sure of ("Schedule 3 gives a different cap for data breaches, so check which applies.").
- **Citations:** every fact ends with a number before the full stop, never at the start of a line. Each number keeps the clause, its heading, the page, and the exact quote.
- An empty answer cites where Clavia looked (A18.3).

### B8.4 Needs review
Clavia marks an answer Needs review when its confidence is low. It never shows a number. Typical cases:
- two possible answers (both shown, A18.2);
- unclear or conflicting wording;
- the answer found only in a schedule, a side letter, or a document in the table that looks like an amendment to this one (B8.6);
- a scan that is hard to read;
- a mentioned column's answer changed (A15.7);
- nothing found where the column expects an answer (a Notice period on a contract that renews).
The reasoning says which; no separate reason line is shown (A17.3).

### B8.5 Not found and Not applicable
- **Not found** — the document doesn't say: "This contract has no clause on <topic>." / "There are no fees in this contract." The reasoning says where Clavia looked.
- **Not applicable** — the question doesn't apply: "It doesn’t renew by itself, so there is no notice to give." (a Notice period on a fixed-term contract). Not "Not found". (Fixes the prototype, which called these "Not in contract".)
- An answer like "None (doesn’t renew)" is written as Not applicable, not as a free-text answer.

### B8.6 Amendments and related documents
- One row per file. When another document **in the same table** looks like an amendment, order form or side letter to this one (same counterparty, refers to it, later date), Clavia says so in the reasoning ("Amendment No. 2, also in this table, may change the term.") and marks the answer **Needs review**. It doesn't read the other file into this answer.

### B8.7 Worked-out answers and @mentions
- A worked-out answer is asked for in the prompt, with @mentions when it depends on other columns: "The last day to give notice: @Renewal date minus @Notice period." Clavia uses the mentioned answers from that row, checks them against the document, and works it out. The reasoning shows the working: "Renewal date 1 Mar 2027 minus 90 days is 1 Dec 2026. The notices clause says notice counts when received, so it has to arrive by then."
- Month arithmetic keeps to the month's end (31 Jan less 2 months is 30 Nov).
- When a mentioned answer is empty: the answer is Not applicable or Not found, with why ("There is no notice period, so there is no notice deadline.").
- It is reviewed like any other answer; nothing is verified by itself.

### B8.8 Never making things up
- No answer without a citation. When the document doesn't say, the answer is Not found; Clavia never fills a gap from what such contracts usually say.
- Clavia never states a figure it didn't read or work out from read figures.

---

## B9. Re-runs, instructions and @mentions by chat

### B9.1 Re-runs
- By chat as B6.6 (Re-run), always after the confirm card.
- The outcomes are A15.6's: the same answer stays; a changed unverified answer takes the new reading and is marked Needs review; a verified or hand-edited answer that reads differently waits for the person's **Accept** or **Reject**. Clavia never accepts or rejects for them.
- "Re-read the verified ones too" (said, or ticked in Edit column) replaces verified answers outright, after the confirm card says so: "N verified answers will be replaced and need verifying again."

### B9.2 Instructions
Owner, Edit, Legal Admin. Others: "Only people who can edit this table can change its instructions."
- **Save:** "from now on / going forward / for this table, <rule>" → "Saved as an instruction for this table: **<rule>**. New columns, and columns read again, will follow it." Then the card "Re-run the columns this affects?" naming them ("Renewal date and Notice deadline would be read again. Verified and edited answers that read differently will wait for you to accept or reject.") — **Re-run N columns** · **Not now**. Clavia picks only the columns the rule affects (a date rule: Date columns; a currency rule: Currency columns; a rule about our side: every column).
- **What an instruction can change:** how answers are written (date format, currency, units, length), what Clavia should treat as standard or flag for review ("treat a 12-month cap as standard; mark anything lower Needs review"), which side we are on, what to look in first ("check the order form before the master agreement"). It can't change who may do what, or make Clavia verify.
- **List:** "what instructions does this table have?" → "This table has 2 instructions: 1. … 2. … Tell me to change or remove any of them." / "This table has no instructions yet. Tell me “from now on…” and every column added afterwards will follow it."
- **Change:** "change instruction 2 to …" / "change the date rule to …" → "Changed instruction 2 to **<rule>**." + the re-run card.
- **Remove:** "remove instruction 2" / "stop following the date rule" → "Removed the instruction **<rule>**. Answers already in the table don’t change." / "I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered."
- Every reading step after that ends its Thoughts with "Following N table instructions.", and the answers do follow them. (Fixes the prototype, where saved instructions changed nothing.)
- Instructions are saved with a template (A27.1).

### B9.3 @mentions written by Clavia
- When a column Clavia makes depends on others (a deadline, a total, a comparison), it writes the prompt with @mentions and adds the mentioned columns first if they are missing (B3.1).
- Asked to change such a column ("work the deadline out from the end date instead"), it rewrites the prompt with the new mention, on the confirm card (B6.6 Change a prompt).

---

## B10. Generate in Add columns

- The words in the box are matched by meaning, with small typos forgiven; for each topic, the columns of B3.3, at most 6 at a time, in the order the words name them. They join the list tagged Clavia.
- Clavia adds what it finds **even when the table already has such a column**, so the person sees it and decides; it never removes or changes the table's own columns.
- Examples: "liability caps, governing law and termination for convenience" → Liability cap, Governing law, Termination rights, Exit without cause. "payment terms and audit rights" → Payment terms, Audit rights. "data protection" → Sub-processors, Breach notice, International transfers, Data location.
- A topic Clavia has no column for becomes one Free text column named from it, with a written prompt.
- Nothing usable: "I couldn’t find anything to look for in that. Name what to find, such as notice period or governing law." Clavia never makes up columns from noise.

## B11. Suggestions after a reply

- After an answer, up to **3 suggestions** under the latest message only; they go away once anything else is asked.
- They are questions the table can't answer yet (each would add a column), or follow-ups on the answer just given ("Draft a notice to the 4 due first", "Filter to the 4"). Never a column the table already has (by name or prompt), never the person's own words back.
- Clicking one sends it as if typed; a suggestion that adds a column adds it at once (B6.11).
- After a reply that cites unverified answers: **Start review** is one of them.
- For a Review person: only suggestions about their own rows; never one that adds a column.

---

## B12. Confirm first, or Undo after

| Kind | Examples | How |
|---|---|---|
| Changes the asker's view only | Sort, filter, show only, show all, hide, show | At once, with **Undo** |
| Adds | A column asked for by name, a suggestion clicked, the first request's columns | At once, with Undo, which removes it with its answers |
| Adds, from a typed question | A column the table lacks | Offer card first (B6.11) |
| Changes answers | Bulk edit, re-run, re-run after an instruction, changing a column's prompt or type | **Confirm card first**, then Undo where it can be undone (bulk edit) |
| Removes | A column, rows | **Confirm card first**, then Undo |
| Gives work or access | Assign rows (and the Review it may give) | **Confirm card first**, then Undo |
| Adds documents by name | "Add the MSAs from the Repository" | **Confirm card first** |
| Instructions | Save, change, remove | At once; the re-run they cause asks first |

---

## B13. What Clavia never does

- Verify, unverify, flag or remove a flag on its own, by any words; it says where the control is (B6.8). (A bulk edit the person confirms verifies their edited answers and removes flags, because it is their edit: B1.6.)
- Share, change roles, export, save as template, archive, restore or delete a table. It says where the control is.
- Act beyond the asker's role; act for View; show View or a Non-legal person anything from a table.
- Replace a verified or hand-edited answer by a re-run without the person's Accept (unless they asked to re-read the verified ones too); accept or reject a re-run for them.
- Answer from memory, from outside the table's documents (except a Repository search it was asked for), or without a citation.
- Make up a value, a clause, a column or a count; claim in Thoughts work it didn't do.
- Turn an action or a review question into a column.
- Send anything to anyone (drafts are for the person to send).
- Show a confidence percentage.

---

## B14. Messages

| When | Message |
|---|---|
| Not allowed by role | "Only people who can edit this table can <add columns / add documents / change its columns / change its instructions>. <Owner> or someone with Edit can." |
| Review beyond own rows | "You review the rows assigned to you, so I can change only those. <Owner> or someone with Edit can change the rest." |
| Archived | "This table is archived. Restore it to change it." |
| Another table, no access | "You don't have access to <that table>. Ask its owner to share it." |
| Non-legal asks for a table | "Review tables are for the Legal team. I can answer here from the documents you added." |
| Found | "I found 59 signed master agreements." / "I found the folder. Its N documents will be checked, and only those that match will be kept." |
| Not found | "I couldn’t find any <…> in the Repository." |
| Too many found | "I found 12,400 documents, more than a table can hold (10,000). Narrow it by type, counterparty or dates." |
| Asking for documents | "Which documents would you like to review? Add them from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document." |
| First columns added | "Adding the <A>, <B> and <C> columns for what you asked." → "I’ve added the <A>, <B> and <C> columns for what you asked, and read all N documents. You can edit or remove them from each column’s menu." |
| First columns asked | "Your review table is ready, with one row per document. What should I look for first?" |
| Skipped | "No columns yet. Ask a question, or use + Add column or Add columns in the table." |
| Offer | "Add a <Name> column?" — "The table doesn’t have this yet. I’ll fill it in for all N documents, then answer your question." · "No column added." |
| Column added by chat | "Adding the <A> column." → "Added the <A> column to the table." + Undo · "<A> is already in the table." |
| Column limit | "This table already has 100 columns, the most it can have. Remove one first, then ask again." |
| Rename / remove / move | "Renamed <A> to <B>." · "Removed <A> and its N answers." + Undo → "<A> is back in the table, with its N answers." · "Moved <A> after <B>." |
| Unknown column | "I can’t find a column called “<words>”." |
| Sort | "Sorted by <Column>, soonest first." + Undo → "Undone." · "This table has no <words> column to sort by." |
| Filter | "Filtered the table to the 7. Show all 27" · "Cleared the filters. All N rows are back." |
| Hide | "Hid <Column>. Its answers are kept; show it again from N hidden columns in the toolbar." + Undo · "<Column> is showing again." |
| Bulk edit | "Change N answers in <Column>?" · "Changed <Column> to 90 days for <names / N documents>." + Undo → "Undone; the old answers are back." · "Cancelled. Nothing was changed." · "<Column> is already 90 days for them." |
| Re-run | "Re-run <Column>?" — "N answers will be read again. Verified and edited answers that read differently will wait for you to accept or reject." · "Re-ran <Column> · 3 changed · 1 to choose." · "N verified answers will be replaced and need verifying again." · "Open the answer and use Accept or Reject under it." |
| Instructions | "Saved as an instruction for this table: <rule>. New columns, and columns read again, will follow it." · "Changed instruction 2 to <rule>." · "Removed the instruction <rule>. Answers already in the table don’t change." · "This table has no instructions yet. Tell me “from now on…” and every column added afterwards will follow it." · "I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered." |
| Reading | "Reading N of M" · "Waiting for the current reading to finish" · "Stopped. The answers read so far are kept." · "Stopped after N of M" · "<table> is ready." |
| Unverified note | "9 of these 14 aren’t verified yet." |
| After reading | "From my readings, … None of these answers is verified yet, and N need review." |
| Not in the table | "There’s no <name> in this table." · "The Repository has 3 documents with <name>. Add them to the table?" |
| Verify asked | "Verifying is for you to do, so I don’t verify answers. Open an answer and use Verify, or Verify all in the document view." |
| Other controls | "Use Share at the top of the table to add <name>." · "Use Share › Export at the top of the table, or tick rows and use Export." · "Use Save › Save as template at the top of the table." |
| Can't send | "I can’t add reminders or send anything. I can list the dates, or draft the email for you to send." |
| Draft | "Here is a notice of non-renewal to <counterparty>, under clause <n>. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it." · "Here is a draft to <counterparty>. Edit it before you send it." · "Which contract is this about? Name the counterparty, for example “Draft an email to Kestrel Freight about the liability cap”, and I’ll write it from that contract." |
| Off-topic | "I can only help with this table and its documents. Ask about a clause or a term, and I’ll add it as a column if the table doesn’t have it yet." |
| Small talk | "Hi <First>. Ask me anything about the N documents in this table." · "You’re welcome." · "Okay. Ask me anything else about this table when you’re ready." |

## Decisions log (rounds A to H, R and round 7), as Hitansh Chandra settled them

Each line is a choice he made on the questions page, round by round, before the description above was written; he read the description and answered "All fine, write it". Where a line and the description differ, the description is the later word and wins.

## Review tables — decisions (29 Nov 2026)

Settled by the user, round by round, on the questions page https://claude.ai/artifact/HWEEhvaNtomTHsvbSajtbv. "Pick" = my recommended option, accepted.

### A. Who can use it
- A1 Only Legal roles (Legal Admin, Senior, Junior) see Review tables. Non-legal people never see the nav item or any table.
- A2 A Legal Admin can do everything the owner can, on every table.
- A3 Three share roles: Edit, Review, View (N3–N5, P2–P5).
- A4 Non-legal people get no role and never see a review table, even in a chat shared with them (N6, N7).

### B. The list
- B1 Two statuses: Active and Archived. No Draft, Published, Publish or versions.
- B2 "N new" beside a name = new files in the table's watched folders, with Add and read them (N1, Q1).
- B3 New documents added with one click by the owner, Edit or a Legal Admin; only the new rows are read. New rows start Not yet verified.
- B5 No Source column (a table can have several sources).
- B6 Toolbar: search (name, owner), Status (All status [default, archived included], Active, Archived), Owner, + Add filter = Last updated only. Columns: Name, Status, Documents, Owner, Last updated, plus optional Columns and Verified (N of M). Every column sorts; newest Last updated first. Row ⋯: Open, Rename, Share, Duplicate, Export, Archive / Restore, Delete — each only for who may. No Group By.
- B7 Archive and Delete separate; owner and Legal Admins only.
- B8 Duplicate copies documents, columns, instructions and reads fresh; nothing of the review (verifications, edits, comments, assignments, sharing) is copied; "<name> (copy)", owned by whoever duplicates.

### N. Roles, archive, delete
- N1 Watched: SharePoint and Google Drive folders only. Not Repository searches, not hand-picked files or uploads. Repository folders (feature not built) → watched once they exist (Planned for later).
- N2 Sources: Upload, Repository (Vault), SharePoint, Google Drive. No source shown on the list, in the document view or in exports.
- N3 Edit = everything the owner can except Archive, Restore, Delete; can share with any role; can't remove the owner.
- N4 Review = answer work only on rows assigned to them: verify, unverify, flag, edit answer, restore earlier value, re-run one answer, comment, review mode, Verify all, bulk edit by chat after confirm, export (own rows).
- N5 View = view only (detail in P2).
- N6 Chat shared with a Non-legal person: they see the chat; the table and its card are replaced by "A review table is here. Only the Legal team can open it." Clavia's replies stay; citations don't open. Share list offers Legal people only; @mentioning a Non-legal person says they can't be added.
- N7 Legal person, request over several documents → Clavia suggests putting them in a review table. Non-legal → never offered a review table; Clavia gives its analysis, or a plain table, in the chat itself.
- N8 Archived = read only, only the owner and Legal Admins open it and restore it (P6).
- N9 Delete from either status, owner or Legal Admin, confirm says what goes and that it can't be undone. Documents stay at source. Chats beside it say "This review table was deleted."

### C. Starting a table, documents
- C1 New review table opens a page like New Template › Describe / New Playbook › Build with AI (P11; design being updated).
- C2 No "Review in a table" from the Repository list in this version (Planned for later).
- C3 Sources: Repository, this computer, SharePoint, Google Drive, each in its own picker. Intake documents later.
- C4 Uploaded/SharePoint/Drive files stay in the table only; never added to the Repository.
- C5 PDF, DOC, DOCX only. Scanned PDFs via text recognition; still no text → row marked Unreadable with Upload a better copy. No TXT, no images.
- C6 Limits: 10,000 documents, 100 columns, preview on 5 documents, export over 10,000 cells sent by email.
- C7 Same file twice → simply added again as its own row. No check, no message.
- C8 One row per file. An amendment-looking document elsewhere in the table → said in the reasoning, answer marked Needs review. Grouping later.

### D. Columns
- D1 Types: Free text, Date, Number, Currency, Pick list (one), Pick list (many), Clause text. Yes/No = pick list with Yes and No. No Calculated, no From the record.
- D2 Both add-column ways as designed today (toolbar Add columns: Generate / Write a column; header + Add column), updated when the redesign lands.
- D3/P7 Preview (on 5 documents, or Run on all) only in + Add column and toolbar Add columns. Columns added from chat, clicked suggestions and the first request are read on every document at once. "Over 200 docs read 5 first" dropped.
- D4/P9 A new reading only comes from a re-run (changed prompt or type, Re-run on column/row/answer, accepted re-run offer after instructions change). A re-run skips verified answers: "N verified answers were kept." To re-read one, unverify it first. How a new reading beside a verified answer looks → later.
- D5 No Lock.
- D6 No calculated type; worked-out things (notice deadline) asked for in the prompt and read like any answer, reviewed like any answer.
- P8/Q3 @column NOW: typing @ in a prompt lists the table's columns; mention shown as the column name; per row Clavia uses the mentioned answer from that row plus the document; a column is read after the columns it mentions; no self or circular mentions; when a mentioned answer changes (edit, re-run, restore) that row's answer is marked Needs review — but a VERIFIED answer stays Verified; removing a mentioned column asks first and names the columns using it; Clavia writes @mentions when it makes such a column.
- P10 No Repository detail columns; everything is built in the table.
- D8 Owner and Edit drag columns; same order for everyone.
- D9 Instructions through chat only; apply to columns added or re-run afterwards; Clavia offers to re-run affected columns; listed/changed/removed by chat.

### P. Follow-ups
- P1/Q1 No list of watched folders. The table remembers the folders it fetched from. New file → "N new" (Add and read them). Changed file → "M changed" (Update re-reads, verified kept). Removed file → row stays, "No longer in the folder". Watched until archived or deleted.
- P2 View: grid (scroll, search, and sort/filter/hide/wrap for themselves); can open a cell card read only — nothing on it can be actioned, not even citation hover; no document view, no chat, no export, no assigning. Can comment (Q2).
- P3 Review on rows not assigned to them: whole grid, sort/filter/search all; card opens read only, no action, no hover snippet, no document. Can comment (Q2).
- P4 Owner, Edit and Legal Admins assign; Review can't assign or pass on. One Review person per row. Assigning a Legal person with no access gives them Review. Unassigning takes the row from them; their edits and comments stay. No rows → grid + "No rows are assigned to you yet."
- P5 Review's chat acts only on their rows; may use the whole table's answers to reply but cites/quotes only their rows. (Own chat vs G9 shared chat → round 5 R1.)
- P6 While archived only the owner and Legal Admins see it (Archived in their list) and open it read only. Everyone else loses it from their list; their link and chat say "This review table is archived." Restore gives everyone their role back.
- P11 A Create review table page (design coming): ask box "Describe what you want to review, and add the documents"; + menu Upload files (PDF, DOC, DOCX), Repository, SharePoint, Google Drive; Send opens a new chat with the words and files; the table opens beside it once documents are picked.

### E. Answers and review
- E1 Needs review only when Clavia's confidence is low (two possible answers, unclear wording, amendment elsewhere, hard scan…). No separate reason text; the reasoning covers it. Never a percentage.
- E2 Two empty states: Not found, Not applicable; set by Clavia or a person; both verified like any answer.
- E3 One review state at a time: Not yet verified (± Needs review), Verified, Flagged. Flag is not available on a verified answer (unverify first). Verify clears a flag. Only an answer edit verifies (and clears a flag). Flagging opens the comment box for an optional reason.
- E4/Q4 Nothing about the edit on the card: it shows the edited answer (verified) with Clavia's reasoning and citations still below. History: "Edited by <name> · Clavia read <value>" with Restore.
- E5 Everyone on the table sees every answer with its review state.
- E6/Q2 Everyone on the table comments on any row's card (View and Review included) — the only action on a card they can't work on. Reply/resolve/reopen: author, owner, Edit, Legal Admins. Edit own; delete own (owner and Legal Admins any). @mention someone without access asks "Share with <name>?" (gives View); Non-legal can't be mentioned. Mentions notify in app and by email.
- E7 As designed today: card shows latest comment + comment box; View comments and History open the side panel (Comments | History); no comments in the document view.
- E8 Assigned rows: told in the app at once, in the daily digest, and by email straight away. "Assigned to me" filter, "Review your N".
- E9/Q6 Queue includes flagged answers (with their flag comment). Button and bar same count. For Review, own rows only. In review mode Verify clears the flag, an answer edit verifies and clears it, Skip leaves it.
- E10/Q5 ‹ › arrows in the document view: previous/next document in the current filter and sort; Review only their rows; same column stays selected.
- E11 Live updates without reload.

### F. Share, export, save
- F1 Owner, Edit and Legal Admins share; Legal people only; add, change role, remove (never the owner). General access: Restricted (default) or Everyone in Legal, as View.
- F2 Owner, Edit, Legal Admins open and download every document in the table; Review only their rows' documents; View none.
- F3 Owner, Edit, Legal Admins export the whole table; Review their own rows; View none. Excel/CSV: each answer column + its Status and Citation (clause, page, quote). PDF report: each answer with its clause. Ticked rows or rows in view; shown columns in shown order. Over 10,000 cells → email. No comments.
- F4 Save as template kept (design being updated): owner and Edit; saves column names, prompts, types, options, instructions; own templates and Legal-Admin-shared ones offered when starting a table, in Add columns, and by name in chat; Templates view on the list.
- F5 Save to Vault hidden for now; Vault comes later (Planned for later).

### G. Clavia
- G1 Request gives direct details of what to find → add those columns and read them at once. Otherwise (unsure, some idea, or none) → always show suggestion cards; the person picks, writes their own via + Add column / Add columns, or skips. (Where the cards show → R4.)
- G2 Typed question needing a missing column → offer card "Add a <name> column?" with editable name and prompt, Not now / Add column (reads every document, with Stop). Suggestions, the first request and "add a … column" add at once, with Undo.
- G3 Answers from the table's answers first, citing cells; one-document question with no column → answered from that document citing the clause, no column; cross-document with no column → offer card. Nothing outside the table's documents unless asked to search the Repository.
- G4 Says how many cited answers aren't verified yet; summary after reading says counts are Clavia's readings and ends with "N answers need review" + a way into review.
- G5 Chat can: add/rename/hide/remove columns; add documents; re-run column/row/answer; sort; filter; bulk-edit answers; assign rows; review questions; instructions; summaries, comparisons, drafts. Never: verify, unverify, flag, share, export, save, archive, delete (says where the control is). Only within the asker's role.
- G6 Confirm card before anything that changes answers or removes something (bulk edit, remove column/rows, assign, re-read). View changes at once with Undo.
- G7 "Which ones…": 5 or fewer listed in chat; more → ask List them / Filter the table.
- G8 Several tables in one chat (R2, R3).
- G9 One shared chat for everyone on the table (R1).
- G10 One-contract questions from Home answered straight from that document; table only for several documents; "Draft a notice to X" drafted with no table.
- G11 Counterparty not in the table → Clavia says so and offers to find its documents in the Repository and add them.
- G12 Renewal calendar stays a separate chat job; issues list stays for one document.
- G13 No playbooks in this version (Planned for later).

### H
- H1 Same shape as Templates (Part A feature, Part B Clavia, exact messages, Planned for later), behaviour only, saved as ~/clavia-review-tables-feature-description.md, no PR until asked.

### Defaults (all 24 stand), with updates from answers
- #2 "Vault" called the Repository everywhere ("Add from Repository").
- #7 A re-run never changes a verified answer.
- #13 Filter over every column by type, Cell status, Assigned to and the document's name.
- #22 Limits (100 columns, 10,000 documents) said in chat too.
- #23 Prototype faults fixed, not copied (duplicate columns on board 4, junk columns, missing Undo, broken Undo after Use, flags surviving an edit, review count mismatch).
- Others as on the page.

### R. Round 5 (29 Nov)
- R1 One shared chat per table for the owner, Edit, Legal Admins and Review. Each message shows who asked. Clavia acts with the asker's role (a Review person's request touches and cites only their rows). View doesn't see the chat. (Replaces P5's own-chat.)
- R2 Several tables in one shared chat: someone not on one of them sees the chat; that table shows as "A review table you don't have access to"; messages about it stay; its citations don't open (as N6).
- R3 Clavia acts on the table open beside the chat; a switcher above the canvas lists the chat's tables; naming another table switches to it; a new review request asks "Add these to <table>, or start a new table?"
- R4 When the request doesn't say exactly what to find (G1), the table opens with rows and no columns and Clavia asks with the EXISTING question card (Part 1 chat-turn.r.question-card-*, as in Intake Submit with AI, Playbook Build with AI, Templates B3): one question at a time, 1–3 suggested columns with one marked Recommended, Something else (type your own), Skip, Next; keys 1–4 and Enter. Picking adds that column and reads it. A pointer to + Add column / Add columns stays in the message. No new card.

### Defaults — back on the page for the user to answer (round 6)

### Round 7 — the updated design (30 Nov), overrides earlier rounds where they differ
- S1 Vault is the planned folders feature: "Review a Vault" and Save to Vault are hidden (Planned for later). Wherever the design says Vault, it is the **Repository** in this version ("Add from Repository" everywhere). No Save to Repository. "N new" counts new files in watched SharePoint and Google Drive folders.
- S2 New Review Table opens a menu of three ways: Start in chat · Start from a template · the third (Vault) way becomes Start from the Repository. Each ends on the Create page with its chips; Send opens the chat.
- S3 List row ⋯: Open (table, chat hidden) · Edit with Chat (table with chat) · Duplicate · Archive or Restore (owner, Legal Admin) · Delete (owner, Legal Admin). Rename, Share, Export stay in the table.
- S4 Delete keeps the confirm, no Undo.
- S5 Keep + Add filter with Last updated.
- S6 Keep Edit / Review / View; no verified-only box; View doesn't export.
- S7 Re-runs follow the design: verified and hand-edited answers are read too; same → "Answer remains same"; changed unverified → "Answer updated" + Undo (now Needs review); changed verified or edited → "Re-run found a different answer" with Accept / Reject (verified answer stays until then). Column/row re-runs end with "Re-ran <X> · N changed · N to choose" + Show changed / Dismiss. Edit column offers "Re-read the N verified answers too" (replaces them outright).
- S8 Flag shows on a verified answer; flagging removes the verification.
- S9 ‹ › only in review mode (previous/next answer to review); the normal document view switches documents with the name ▾.
- S10 Generate adds what it finds even if the table already has that column (tagged Clavia).
- S11 No Templates view: templates made with Save as template, picked in Start from a template and the table's Add template (own + those a Legal Admin made available to all); rename/delete later; no playbook template.
- All 20 "taken from the design" items accepted (list, Create page, template picker, header, toolbar incl. Add template, Add columns tabs, Add/Edit column card, preview flow, option colours, resizable Name column, name click opens document, two-pane / three-pane views, answers panel, review mode in the top bar, Comments/History pane with All/Open/Resolved + keep edit/delete own, assignment in every answer's History, single re-run in place, "None (doesn't renew)" stays Not applicable).

## Answers in chat, 2026-11-30 (Hitansh Chandra, for the PM team)

- Round 7, after the updated design: "S1 What is a Vault?: your pick Note: You pick, for now instead of import from Vault, we would just have import from Repository everywhere. (although save to repository not available)"; "S4 Delete: option b) Keep the confirm, and no Undo."; "From the design: all fine."
- Where the feature goes in the book: "you first have to create a new part for the review tables feature".
- How thorough should the book run be? "Full book run (Recommended)": the request file, a new part with thing, action, screen and kinds pages, the Area option, build and check at 0, and review rounds, as Templates had.
- How the design goes into the prototype folder: "Into the main app": Review Tables is a rail item of the prototype app (prototype/src/review-tables.js), after Repository; the design's code is in prototype/review-tables/.

## Plan check in chat, 2026-11-30 (Hitansh Chandra, for the PM team)

Each answer is the person's choice or words, as given, under the question it answers (plan-review-tables.md, Questions for the plan check).

- Q1 The thing and action lists (10 things, 99 actions, full depth for all 17 features), with Clavia's chat replies as part-1 actions: "Keep all in part-10": Clavia's review-table chat replies live in a folder of their own in part-10, not in part-1.
- Q2 B2.1 and Home's own chat jobs. Asked first: "Did not undersptand what you are talking about, why is home chat a discussion about review table?"; told that B2.1 sets Clavia's reply to every message on Home, with a review-table greeting and a "can't help" line for anything else, while Home already runs other chat jobs. Then: "Add, don't replace (Recommended)": Home keeps its other jobs; B2.1 adds the review-table paths (a search ends in "Put these in a review table?", files sent make a table, the greeting names review tables); the "can't help" line is said only when nothing else fits.
- Q3 File types on Home against dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling: "Rows only (Recommended)": Home still takes any type; when Clavia makes a table only PDF, DOC and DOCX become rows and Clavia says how many files it left out; the Create page and Add files refuse other types.
- Q4 Review-table assignments in the daily digest against dec.2026-11-27.the-daily-digest-ships-with-requests-only: "Add a section (Recommended)": the digest gains a section for the review-table rows assigned to the person, after their requests; a new decision replaces the 27 Nov one for this.
- Q5 A message sent while Clavia is working (B1.5) against dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why: "Same as every chat (Recommended)": the words wait in the box, as the 29 Nov decision says; "waits its turn" is read that way.
- Q6 SharePoint or Google Drive with no company connection (A13.2) against dec.2026-11-12.one-company-connection: "Show off, platform connects (Recommended)": the item shows, off; its hover says the platform team connects it until Settings can; the 12 Nov decision stands.

## More answers in chat, 2026-11-30 (Hitansh Chandra, for the PM team)

- What Clavia says on Home to a Non-legal person's greeting (q.legal-review-chat-what-home-says-to-a-non-legal-person): "As Home does today (Recommended)": their greeting gets Home's normal reply, with nothing about review tables.
- A Review person's counts, where §23 (the progress line's V of T counts every answer) and B6.7 (Clavia's "how many are verified" counts only their rows) differ: "Both own rows (Recommended)": for a Review person, the progress line and Clavia both count only their own rows, so the numbers always agree.

## One-way answers in chat, 2026-11-30 (Hitansh Chandra, for the PM team)

Each answer is the person's choice or words, as given, under the question it answers. He was shown every option; "(Rec.)" marks the option that was recommended. The four engineering questions (q.legal-review-table-store, q.legal-review-row-file-store, q.legal-review-comment-store, q.legal-review-watched-folder-how-noticed) were not asked: they stay with engineering.

- q.legal-request-digest-what-the-review-table-section-shows: The daily digest gains a section for the review-table rows assigned to the person, after their requests. The request names the section, not its lines. What does it show, and which rows does it list? Options: [one line a table the person may still open, Archived and deleted tables left out, with the table's name, how many of their rows still need review, and a link to their rows; a person with rows and no requests gets the section with no request table | one line a row, with the document's name, the table and the answers that need review | only the rows assigned since the last digest, as a list of the assignment notices]. Answer: "Its yet to be decided how would the daily digest feature work, so we can skip that and keep it for later"
- q.legal-review-notices-and-the-switches: Do a person's notification switches cover review-table notices (assignment, mention, share)? Options: [yes: the digest switch covers the digest section, the assignment switch covers review-table assignments; mentions and shares are always sent | no: review-table notices are always sent, whatever the switches say | a new switch for review-table notices]. Answer: "This part we would cover later"
- q.legal-review-row-assigning-yourself: A person assigns rows to themselves. Are they sent the notice, the email and the digest line? Options: [no: nothing is sent to the person who assigned themselves | yes: as for anyone]. Answer: "Yes, as anyone"
- q.legal-review-row-assign-notices-at-once: A person is given rows by two assigns close together, or one assign's call is sent twice. How many notices and emails do they get? Options: [one for each assign that landed, never two for one assign | one, gathering the rows of assigns made within a few minutes]. Answer: "One per assign (Rec.)"
- q.legal-review-row-unassign-tells-the-person: Rows are taken back from the person they were assigned to. Is that person told? Options: [no: their rows leave their grid and counts live, with no notice or email | yes: in the app only | yes: in the app and by email]. Answer: "App and email"
- q.legal-review-table-team-members-told: A Legal team is added to a review table. Who is told? Options: [each person of the team who was not already on the table, once (recommended) | nobody: a team share is silent | only the team's own channel, if it has one]. Answer: "Each new member (Rec.)"
- q.legal-review-table-share-notice-holds: What may the share notice and its email hold beyond the words "<name> shared <table> with you."? Options: [nothing more than a link that opens the table for that person; never an answer, a document's name, a comment or the table's other people (recommended) | also the person's role and the number of documents]. Answer: "Just a link (Rec.)"
- q.legal-review-comment-mention-notice-words: What does a mention notice say, in the bell and in the email, and may the email hold the comment's words? Options: [who mentioned them, the document, the column and the table, with a link that opens the table at the comment; never the comment's words (recommended) | the same, with the comment's words in full | the same, with the first line of the comment]. Answer: "No words (Rec.)"
- q.legal-review-comment-a-mention-added-by-an-edit: An author edits a comment and adds an @mention of someone it did not mention before. Is that person told, and asked about first if they can't open the table? Options: [yes: as a new comment's mention, the share ask then a notice; people mentioned before are not told again (recommended) | no: only sending a comment or a reply tells anyone]. Answer: "Like a new mention (Rec.)"
- q.legal-review-comment-who-may-share-by-mention: Everyone on a table may comment, but only the owner, Edit and Legal Admins may share (legal-review-table.share.r.who-shares). A View or Review person @mentions a Legal person who can't open the table. Does their mention share the table with View? Options: [no: only those who may share get Share with <name>?; for View and Review, Legal people without access are listed but cannot be picked (recommended) | yes: any mention by anyone on the table shares it with View, after the ask]. Answer: "Your recommendation, but legal people without access should not be shown in the list"
- q.legal-review-table-delete-erases-added-files: A review table is deleted. Beyond its rows, columns, answers, comments and history, what goes with it, and when? Options: [everything that is its own goes at once and for good: its readings (stopped), each person's view, its watched folders, its instructions and its own copies of files added from a computer, SharePoint or Google Drive; Repository documents and the files in SharePoint and Google Drive stay; its chats stay with "This review table was deleted." (recommended) | the same, but its own file copies are kept for 30 days before they are erased | its own file copies are kept until a Legal Admin erases them]. Answer: "All its own, at once (Rec.)"
- q.legal-review-chat-who-reads-a-deleted-tables-chat: A review table is deleted. Its chat stays in History (28.5), but the table's people are deleted with it. Who then reads and sends in the chat? Options: [the people who could read it at the delete (owner, Edit, Review and the Legal Admins of that moment), kept as a list on the chat; they read and send as before (recommended) | only the person who started the chat, as any chat with no table | the people who had it may read it, but nobody may send]. Answer: "Everyone who had it (Rec.)"
- q.legal-review-row-repository-document-gone: A Repository document that is a row in a review table is deleted from the Repository, or erased after its seven years. What happens to the row? Options: [the row stays with its answers, its name marked as no longer in the Repository, as a removed watched file is; its document no longer opens | the row and its answers go with the document | the Repository delete is refused while a table holds the document]. Answer: "Row stays, marked (Rec.)"
- q.legal-review-row-better-copy-of-a-repository-or-folder-document: An Unreadable row that came from the Repository or a watched folder gets a better copy. Where does the copy go, and what does the row read afterwards? Options: [the copy stays in the table only and the row reads it from then on; the Repository document or folder file is not changed, and a later new version in the folder still counts as M changed | the copy also replaces the file in the Repository or the folder]. Answer: "Table only (Rec.)"
- q.legal-review-row-folder-service-whose-access: The pickers work through the company's one connection. Does a person see every file the company connection may read, or only the files they may read themselves in SharePoint or Google Drive? Options: [only what the person may read themselves, signed in to the provider's picker | everything the company connection may read]. Answer: "Only their own (Rec.)"
- q.legal-review-reading-citations-into-a-replaced-version: Update takes a folder file's newer version as the row's file. An answer that keeps its old reasoning and citations (it read the same, or its new reading was rejected) cites the earlier version. What does such a citation open? Options: [the row keeps each earlier version of its file, and a kept answer's citation opens the version it was read from (recommended) | only the newest version is kept, and a kept answer's citation opens it at the cited page, which may no longer hold the quote | only the newest version is kept, and Update reads every kept answer's citations again against it]. Answer: "Re-check citations"
- q.legal-review-answer-history-store-and-keep: Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). Options: [person ids and the event, values in bold as the request shows them (contract values, not personal data), kept as long as the answer, erased with the row or the table (recommended) | the same, but a person's id is dropped from the line when they leave the company, and the line says a former user | kept a fixed time (one year), then erased, whatever happens to the answer]. Answer: "Life of the answer (Rec.)"
- q.legal-review-table-export-file: The emailed export of a large review table: is the file attached, or sent as a link, and how long does it last? What does the person get if it fails? Options: [a link that opens the file for that person only, signed in, kept 7 days; a failure sends an email saying it couldn't be made, with Try again in the app (recommended) | the file attached to the email | a link anyone with it can open, kept 24 hours]. Answer: "Private link, 7 days (Rec.)"
- q.legal-review-table-email-export-access-lost: A person's export is being made for email, and before it is ready they are removed from the table, their role changes, or the table is deleted. Is the file still sent? Options: [no: who may export is checked again when the file is made, and no file is sent (recommended) | yes: the file of the rows they could export when they pressed Export is still sent]. Answer: "Not sent (Rec.)"
- q.legal-review-view-when-a-person-leaves-the-table: A person is removed from a table (or leaves the company). What happens to their view of it, and to filters of others that name them in Assigned to? Options: [their own view is erased at once; others' Assigned to rules that name them stay and match no row | their view is kept in case they are added back | both are erased]. Answer: "Erase both"
- q.legal-review-template-keep-and-erase: A review-table template can't be deleted in this version. How long is it kept, and what happens to it when its owner leaves the company or the Legal side? Options: [kept until template management lands; the owner is kept by id only and shows the deleted state; a template available to all Legal stays offered, and a private one is seen by nobody until it can be deleted | erased when its owner leaves the company | handed to a Legal Admin when its owner leaves]. Answer: "Keep, hide private (Rec.)"
- q.legal-review-reading-model-and-cost: Which model reads a review table's cells, and what may one reading cost at most? A table may hold 10,000 documents and 100 columns. Options: [the model the app's chat uses, with a cost ceiling per reading on the goals page, set from the reading feature's load and cost answer (recommended) | a smaller model for Date, Number and Pick list columns and the chat's model for Free text and Clause text, under the same ceiling | no ceiling: every reading runs to the end whatever it costs]. Answer: "Dev team to decide"

## Two-way answers in chat, 2026-11-30 (Hitansh Chandra, for the PM team)

Each answer is the person's choice or words, as given, under the question it answers. "(Rec.)" marks the option that was recommended. Where he asked what a question meant, the explanation and his answer to the question asked again are both given.

- q.legal-review-table-legal-teams: The share list offers "Legal teams". Which teams are they? Options: [the platform teams whose members are all on the Legal side (recommended) | any team with at least one Legal person, adding only its Legal people | only teams a Legal Admin marks as Legal]. Answer: "No teams concept for now"
- q.legal-review-table-files-left-out-words: When Clavia makes a table from documents sent on Home and some are not PDF, DOC or DOCX, what words does it use for the files it left out? Options: [N files weren’t added: only PDF, DOC and DOCX can be rows. (recommended) | I left out N files that aren’t PDF, DOC or DOCX. | a line naming each file left out]. Answer: "N weren't added (Rec.)"
- q.legal-review-table-template-start-with-no-documents: A start from a template is sent with no documents. Is the table made at once with the templates' columns and no rows, or only once documents are sent? Options: [only once documents are sent: Clavia asks for them, and the next documents sent make the table with the templates' columns (recommended) | at once, with the templates' columns and no rows, beside the chat, and the documents sent next become its rows]. Answer: "After documents (Rec.)"
- q.legal-review-reading-what-n-of-m-counts: Reading N of M and Stopped after N of M: does N of M count documents (rows) or cells (rows times columns)? Options: [documents: M is the rows it reads, and a document counts once every column of it is read (recommended) | cells: M is rows times columns]. Answer: "Documents (Rec.)"
- q.legal-review-table-chat-share-and-table-people: A person removed from a table: do they leave its chat? A person the chat itself was shared with, who is on none of its tables: what do they see? Options: [removed from the table, they leave its chat unless the chat was shared with them on its own; chat-only people see each table as A review table you don't have access to (recommended) | they stay in the chat and keep reading it; only the table closes for them]. Answer: "Leave; table hidden (Rec.)"
- q.feat-review-table-reading-load-and-cost: How much reading at once and a day, how fast, and what may one cell cost? A reading is a model call per cell over that row's whole file, with text recognition for a scan; a table may hold 10,000 documents and 100 columns, so one reading may be a million cells. Which model reads is q.legal-review-reading-model-and-cost on legal-review-reading/start.md; this asks the numbers. The request gives none. Options: [5 readings at once across the company, 20,000 cells a day, a usual column of 200 documents read in under 10 minutes, a cell under 1 cent; 20 readings at once, 200,000 cells a day, a usual column of 2000 documents read in under 30 minutes, a cell under 3 cents]. Answer: "Dev team to decide"
- q.legal-review-comment-a-reply-on-its-own: Edit and Delete are on your own comment. May a reply be edited or deleted on its own, and what does deleting a first comment that has no replies leave? Options: [yes: ⋯ Edit and ⋯ Delete are on every comment, the first or a reply, by the same rules; deleting a first comment with replies keeps the thread and its replies, and with none removes the thread (recommended) | only the first comment can be edited or deleted; replies are kept as sent]. Answer: "On deleting a comment, everything under that comment like all the replies shiould go right (hoe does it happen in word or google docs)"
- q.legal-review-column-a-type-change-and-views: A column's answer type changes (Free text to Number) while people sort or filter by it. What happens to their sort and filters? Options: [the sort stays and now compares as the new type; a filter rule on the column whose condition the new type does not have is dropped from that person's view, and they see Filters cleared for it (recommended) | every sort and filter rule on the column is dropped from every view]. Answer: "Keep what fits (Rec.)"
- q.legal-review-table-search-folder-is-watched: A SharePoint or Google Drive folder is named in words, at a table's start or in a table's chat, and only its files that match become rows. Is that folder then watched, as a picked folder is, and do new files in it count as N new even when they would not match? Options: [yes: the folder is watched as a picked folder is, and every new PDF, DOC or DOCX in it counts as new (recommended) | yes, but only new files that match the search count | no: a folder found by a search is not watched]. Answer: "So basically for Google Drive and Sharepoint, the only way to match user queries is via the name f the file and  folders, so agent should fetch via that only. Only in case of folders bought in, we should watch that folder for ny new updates / changes in the folder"
- The coordinator's reading of his answers, as he was told in chat: comment delete = deleting the first comment deletes the thread and all replies, as in Word and Google Docs; a reply can be edited or deleted on its own by its author
- The coordinator's reading of his answers, as he was told in chat: folder match = SharePoint/Drive matched by file and folder names only; a folder is watched only when the whole folder is brought in
- q.legal-review-table-start-stops-part-way: Clavia has made a new table but a later step fails (its rows, a template's columns or the first columns can't be added). What is left? Options: [the table stays with what was added, and Clavia says what failed and offers to try that step again (recommended) | the table is taken away and Clavia says it couldn't set it up | the table stays and nothing is said]. Answer: "Keep + Try again (Rec.)"
- q.legal-review-table-start-answer-lost: The answer to a start is lost (a timeout, a 502 or 504) while the table may still be made. What does the chat show, and how long does it look again? Options: [Clavia keeps working in Thoughts and looks again for up to 30 seconds; a table that lands shows its card, and only then does it say it couldn't set up the table, with Try again (recommended) | it says at once that it couldn't set up the table | it shows nothing until the person reloads]. Answer: "Your recommendation, and we should take inspiration from hiow big LLMs like Claude / GPT does it"
- q.legal-review-table-duplicate-keeps-templates-used: Duplicate copies a table's documents, columns and instructions. Does the copy also keep which templates its columns came from, so Add template shows them as Added? Options: [yes: the copy keeps the templates used, and each copied column keeps its template | no: the copy starts with no templates used, so the same template can be added again]. Answer: "Yes, remember (Rec.)"
- q.legal-review-view-on-duplicate: A table is duplicated. Does the person who duplicates it get their view of the original on the copy? Options: [no: the copy starts with the defaults for everyone | yes: the duplicator's own view is copied onto the copy, pointing at the copy's columns]. Answer: "No, defaults (Rec.)"
- q.legal-review-column-changed-while-read: A column is edited, renamed or moved while a reading of it still runs (it is being filled in, or a preview's 5 rows are read). What happens to that reading? Options: [it goes on to its end with the prompt it started with; the re-run of an edit then waits its turn and reads the column again; a rename or a move changes only the header (recommended) | the running reading stops at once and the re-run starts in its place]. Answer: "Finish, then re-run (Rec.)"
- q.legal-review-cell-status-of-a-reviewed-empty-answer: An empty answer (Not found or Not applicable) is reviewed like any other, so a person can verify or flag it. Its cell then has two statuses at once, for example Not found and Verified. Which does a Cell status filter match, and what does the export's Status column say for it? Options: [both: the filter matches it for Not found and for Verified, and the export's Status says Verified (or Flagged) once a person has reviewed it, Not found or Not applicable until then (recommended) | the empty kind wins: it is only Not found or Not applicable, for the filter and the export, whatever its review state | the review state wins: once verified or flagged it is only Verified or Flagged]. Answer: "Both (Rec.)"
- q.legal-review-view-a-removed-column: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? Options: [the column leaves every view: its width and hidden mark go, a sort on it is cleared back to the table's own order, and filter rules on it are dropped | the views keep the old settings, which do nothing]. Answer: "Clean it out (Rec.)"
- q.legal-review-instruction-who-reads-who-saved-it: Is who saved an instruction, and when, shown anywhere (the chat's list of instructions, a template's instructions)? And does a copy keep it? Options: [the chat's list says who saved each one and when; a copy in a duplicate or a template keeps them (recommended) | kept for the record only: the list shows the rules alone, and a copy names the person who made the copy]. Answer: asked "What is the chat's list here? Not able to understand"; explained (Clavia's reply listing a table's saved instructions when asked in the chat), asked again below
- q.legal-review-row-added-by-and-on: Nothing in the request shows who added a row or when. Keep these two fields, and who reads them (and does a duplicate's row name the original adder or the person who duplicated)? Options: [keep both for the record, shown nowhere in this version and giving no rights; a duplicate's rows name the person who duplicated, at that moment | drop both]. Answer: "In future we an have the activity at table level as well (for now if it added through chat, it remains in the chat, if added manually then we dont have it recorded)"
- q.legal-review-instruction-who-reads-who-saved-it: Is who saved an instruction, and when, shown anywhere (the chat's list of instructions, a template's instructions)? And does a copy keep it? Options: [the chat's list says who saved each one and when; a copy in a duplicate or a template keeps them (recommended) | kept for the record only: the list shows the rules alone, and a copy names the person who made the copy]. Answer: "Show who and when (Rec.)"
- q.legal-review-option-colour-the-turn: New options of a Pick list take the next colour in turn. The request lists the six colours as Grey, Blue, Green, Amber, Terracotta, Violet but does not say which colour the first option (Yes) takes, or what the seventh option takes. The prototype (prototype/review-tables/src/zzzzzzzzzzzzzzz-rerun.js, its TG_ORDER) gives Blue, Green, Amber, Violet, Terracotta, Grey and then starts again at Blue. Which turn is it, and so which colours do Yes and No start with? Options: [the prototype's turn: Blue, Green, Amber, Violet, Terracotta, Grey, then again from Blue, so Yes is Blue and No is Green (recommended) | the request's order: Grey, Blue, Green, Amber, Terracotta, Violet, then again from Grey | the next colour no other option of the column uses yet, in the request's order, and Grey when all six are used | Yes Green, No Terracotta, then the six in the request's order from Grey, starting again after Violet]. Answer: "A new prototype would be uploaded in some time, so it should clear your doubt then"
- q.legal-review-table-the-chat-is-deleted: A review table's chat is deleted from History while the table lives. What happens to the table? Options: [the table keeps working; Edit with Chat starts a new chat for it, which becomes its chat | the table is deleted with its chat | the chat cannot be deleted while it holds a table]. Answer: "Table keeps working (Rec.)"
- q.legal-review-table-two-saves-at-once: Two people rename a table, or press Done in Share, at the same moment. Which change stands? Options: [the later save wins, and the other person sees it live (recommended) | the second save is refused with "Someone changed this just now", and the box shows the new value]. Answer: "Later save wins (Rec.)"
- q.legal-review-watched-folder-on-duplicate: A table that watches folders is duplicated. Does the copy watch the same folders? Options: [yes: the copy watches the same folders, its rows keep their folder, and its marks start at zero | no: the copy's rows are plain rows and nothing is watched for it]. Answer: "Yes, watches too (Rec.)"
- q.legal-review-comment-empty-and-long: What may a comment, a reply or an edit hold? An empty one, one of only spaces, and a very long one. Options: [Send and Save stay off while it is empty or only spaces; spaces at either end are dropped and line breaks kept; no length limit beyond what Intake's comments take, as template comments (recommended) | the same, with a limit of 2,000 characters and a count shown near it]. Answer: "No limit (Rec.)"
- q.legal-review-answer-verify-all-message-words: What does the Verify all message say when it verifies one answer, and when two or more answers had two possible answers? Options: [1 answer verified. and N answers have two possible answers; pick one for each first. (recommended) | keep the request's words for every count]. Answer: "Singular + skip line (Rec.)"

## Group answers in chat, 2026-11-30 (Hitansh Chandra, for the PM team)

The open questions were grouped by theme (prd-work/review/review-tables-open-question-groups.md); for each group he was asked the group's question with its recommended principle, and answered for the whole group. Then the questions that fit no group were asked one by one. "(Rec.)" marks the recommended option. Where he asked what a question meant, the example he was given and his answer to it are both given.

- Group 1, Clavia's and the screen's words for a case the request gives no line (17 questions). Asked: Where the request has no message for a case (a refusal, a cancel, nothing found, an undo, an outcome), may the book write the words itself after the nearest line of the request, and must an act with no message in the request stay silent? Recommended: Yes: take the nearest line of the request and name the case in it (as Verify all's singular and skip line were settled); an act the request gives no message keeps none, and gets no Undo unless it can be put back. Answer: "Yes, model it (Rec.)"
- Group 2, Work in flight when its target changes or goes (14 questions). Asked: When a person's act, card, reading or add lands after the thing it acts on was changed, removed or lost by someone else (or by the provider), what happens? Recommended: Check again when it lands: act on what is still as the person saw it, leave out what is gone or changed and say how many, let the rest go on, and never write to something gone; an open card or edit closes live as its thing goes. Answer: "Re-check on landing (Rec.)"
- Group 3, Re-runs and readings: what they read, skip and show (14 questions). Asked: When a re-run or reading meets something it cannot or need not read (an Unreadable row, no affected column, nothing to read, a small table, another reading already waiting), and when its outcome lines show, what is the one rule? Recommended: A reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it. Answer: "Read only what's needed (Rec.)"
- Group 4, Dates, amounts and names: how values are compared (10 questions). Asked: Whose today counts in a date window, how amounts in other currencies compare, and when two names (columns, options, kinds) are the same? Recommended: The asker's own day in their time zone and calendar quarters; amounts are never converted, so other currencies are grouped or left out and said; names compare without capitals or extra spaces, an option or column is followed by its key, not its name, and an empty name keeps the old one. Answer: "Asker's day, no FX (Rec.)"
- Group 5, A person's own view of a table (9 questions). Asked: How do a person's own view controls behave: what is the plain view, does a new filter (a progress button, a chat ask) join or replace what they have, and does the view stay theirs on an archived table? Recommended: The plain view is the table as it is (no wrap, sort, filter or hidden column, standard widths); a new filter joins the person's rules as one more rule that can be taken off alone; Clear all only empties the builder until Apply; a view is the person's own on any table they can open, archived included, and counts only what it shows. Answer: "Did not understand"; explained with an example, asked again below
- Group 6, Errors and retries (9 questions). Asked: A step fails or its answer is lost (a start from the Create page, a duplicate, a template save, a cell read, Generate, a chat title, the Share save). Is the start-of-table answer the rule everywhere? Recommended: Yes, as the start's answer settled it: keep showing the work while it looks again briefly, keep what was made and offer Try again for the step that failed (or take away a half-made copy), end with one short error in place, keep the person's words, and never make a second copy on a retry. Answer: "Same everywhere (Rec.)"
- Group 7, Limits, sizes and how much is shown (8 questions). Asked: When a request or a list is bigger than a limit or a screenful (100 columns, 6 drafts, a long list in the chat, the template picker, an empty export), is the rule always to refuse the whole step with the limit's words, or to do part and say the rest? Recommended: Refuse the whole step with the limit's words when it would pass a hard limit (the person picks what to leave out); show the first part and say how many more when it is only a long list; turn a control off, with its reason on hover, when it has nothing to act on. Answer: "Do what fits" (do as much as fits within the limit and say what was left out)
- Group 8, Who may do what on someone else's work, and what a person takes with them (7 questions). Asked: When a person's role changes or they lose the table some way the request does not name, or they act on rows, readings or instructions that are not theirs, what follows? Recommended: A person keeps only what their new role allows: losing Review (or the table) unassigns their rows, as a removal does; Undo puts back exactly what the act did, role included; anyone who may run a thing may stop it; a Review person may read what everyone may read and change only their own rows, the rest refused with the role line. Answer: "Only what the role allows (Rec.)"
- Group 5, A person's own view of a table (9 questions). Asked: How do a person's own view controls behave: what is the plain view, does a new filter (a progress button, a chat ask) join or replace what they have, and does the view stay theirs on an archived table? Recommended: The plain view is the table as it is (no wrap, sort, filter or hidden column, standard widths); a new filter joins the person's rules as one more rule that can be taken off alone; Clear all only empties the builder until Apply; a view is the person's own on any table they can open, archived included, and counts only what it shows. Answer: "New one replaces" (a new filter from a progress-line button or the chat replaces the person's filters)
- Group 9, Watched folders: what counts, and what follows a file (6 questions). Asked: What does a watched folder count, and what does a table remember of each file in it (another type, a subfolder, picked twice, removed, back again, changed while paused, the folder gone)? Recommended: Count only what could become a row, the PDF, DOC and DOCX files directly in the folder, once each; the table remembers each file's row through removal, return and pauses, and catches up once on Restore; a gone folder changes nothing already in the table. Answer: "Count rows-to-be, remember (Rec.)"
- Group 10, What a copy or a template carries (5 questions). Asked: Now that a duplicate keeps the templates used, the watched folders and the instructions but no one's view, what of a preview column, a template's instructions and an archived table does a copy or a template carry? Recommended: A copy or a template carries the table's set-up as it is (a preview column becomes an ordinary column, a template's instructions join the table's) and nothing of anyone's review; Duplicate is offered wherever the table can be seen. Answer: "Template save only carries the question, duplicate carries the full review table"
- Group 11, Home: which path answers a message (5 questions). Asked: On Home, when words fit both a Home job and a review-table path, or Clavia has asked for documents, or a suggestion has nothing to point at, which way does Clavia go? Recommended: Home's own job wins where it fits (Home keeps its jobs, as the plan check said); a review-table path answers only a plain ask about many documents; after Clavia asks for documents the next documents sent carry on the ask; a suggestion with nothing real to name is left out. Answer: "It always depends on Clavia, it should always clarify when confused"
- Group 10, What a copy or a template carries (5 questions). Asked: Now that a duplicate keeps the templates used, the watched folders and the instructions but no one's view, what of a preview column, a template's instructions and an archived table does a copy or a template carry? Recommended: A copy or a template carries the table's set-up as it is (a preview column becomes an ordinary column, a template's instructions join the table's) and nothing of anyone's review; Duplicate is offered wherever the table can be seen. Answer: asked whether the copy now keeps answers and review; "Keep the old rule" (documents, columns and instructions, read fresh, nothing of the review). The template half of the group 10 answer stands: "Template save only carries the question"
- Group 12, A shared chat: whose table, whose suggestions (4 questions). Asked: Several people share one chat beside several tables. Is the open table, a reply's suggestions and the table a message acts on each person's own? Recommended: Each person's own: the table open for them when they sent the message, which reopens if they closed it; suggestions show only to the person who asked. Answer: "didnt understand"; explained with an example, asked again below
- Group 13, Two people act on the same thing at once (4 questions). Asked: Two people (or two presses) act on the same table, column or answer at the same moment. Is the rename and Share answer, the later save wins and is shown live, the rule everywhere? Recommended: Yes, as for rename and Share: the later save wins and both see it live; each act writes its own History line; two presses of the same thing do it once, except Duplicate, where each press makes its own numbered copy. Answer: "Yes, everywhere (Rec.)"
- Group 14, Files that cannot be rows (4 questions). Asked: When files that are not PDF, DOC or DOCX come in with others, or alone, through any way in (Home, a chat, Add files, a picked folder, a watched folder), what is the one rule? Recommended: As the plan check's rows-only answer and the N weren't added words settled for Home: the PDF, DOC and DOCX files are taken, the rest are left out and counted in those words; when none can be a row, nothing is made and Clavia asks for PDF, DOC or DOCX; other types never count as new in a folder. Answer: "Same as Home (Rec.)"
- Group 12, A shared chat: whose table, whose suggestions (4 questions). Asked: Several people share one chat beside several tables. Is the open table, a reply's suggestions and the table a message acts on each person's own? Recommended: Each person's own: the table open for them when they sent the message, which reopens if they closed it; suggestions show only to the person who asked. Answer: "If the agent is confused then it should ask, otherwise it should do it according to the latest message and context"
- q.legal-review-column-undo-and-the-mentions: "In case of quick undo yes, but deleted and then adding again the same column, it should stay plain"
- q.legal-review-column-which-suggestion-is-recommended: "The first one (Rec.)"
- q.legal-review-comment-cancel-the-share-ask: "In case non viewer then yes, but in case of someone with editor and above roles, we should ask to share with that legal or not." (coordinator's reading, told to him: owner, Edit and Legal Admins get the Share with <name>? ask, and Cancel there posts the comment with the mention as plain text; View and Review never get the ask)
- q.legal-review-comment-mention-yourself: "No (Rec.)"
- q.legal-review-comment-reply-to-a-resolved-thread: "Yes, reopens (Rec.)"
- q.legal-review-comment-which-count: "How does google docs or words solve it, replicate that" (coordinator's reading, told to him: as Google Docs, the count is the open threads only; resolved threads are seen under the Resolved filter)
- q.legal-review-instruction-numbers-after-a-remove: "Renumbered to 2 (Rec.)"
- q.legal-review-reading-how-long-kept: "Dev team to decide"
- q.legal-review-row-download-is-recorded: "our recommendation, but in case when activity at table level comes, we can show"
- q.legal-review-table-share-closed-without-done: "Nothing (Rec.)"

## Last answers in chat, 2026-11-30 (Hitansh Chandra, for the PM team)

The product questions the group answers left open, and the three parked ones shown again with a recommendation. "(Rec.)" marks the recommended option.

- q.legal-review-view-narrowest-and-widest: How narrow and how wide may a person drag a column, the Name column included? Options: [no narrower than its header's type icon and three letters of its name, and no wider than the grid's own width | no limits]. Answer: "Take suitable limits, that make sense" (coordinator's choice, told to him: no narrower than the header's type icon and three letters of its name, no wider than the grid)
- q.legal-review-view-show-hidden-columns-from-the-column-menu: A column's menu offers Show hidden columns (N). Does it show all N at once, or open the list of hidden columns to pick from? Options: [it shows all N at once | it opens the same list as the toolbar's N hidden columns]. Answer: "Opens the list"
- q.legal-review-column-how-many-templates-the-picker-lists: How many templates does the picker list before the person searches? Options: [all the person may see, newest first, loaded in pages of 50 as they scroll (recommended) | the first 50, with search to reach the rest]. Answer: "First 50 only"
- q.legal-review-column-do-preview-columns-count: Do columns still in preview count toward a table's 100 columns? Options: [yes: a preview column is a column of the table until it is discarded (recommended) | no: only columns run on every document count]. Answer: "Yes, they count (Rec.)"
- q.legal-review-column-a-draft-named-as-a-table-column: A Generate draft keeps the name of a column the table already has (Governing law), and the person presses Add N columns or Preview on 5 without renaming it. What happens? Options: [nothing is added; that row of the list shows the name-taken message until it is renamed or removed (recommended) | the draft is added with a number, Governing law (2)]. Answer: "Blocked until renamed (Rec.)"
- q.legal-review-table-duplicate-an-archived-table: Is Duplicate offered on an archived table's row menu (for its owner and Legal Admins, the only ones who see it)? Options: [yes: the copy is a new Active table and the archived one does not change | no: restore it first]. Answer: "No, restore first"
- q.legal-review-column-who-reads-made-by-and-from-template: Nothing on the table screen shows who made a column or which template it came from. Keep these two fields, and who reads them? Options: [keep both: made by for the record, from template so Add template does not add a template's column twice after it is renamed; neither is shown | keep from template only | drop both, and tell a template's column already in the table by its name]. Answer: "Keep both, hidden (Rec.)"
- q.legal-review-chat-after-no-documents-with-a-company: On Home a Legal person names a company with no documents in the Repository (B2.1 row 8), and Clavia says so and asks for the documents. Row 10 highlights the + until used and lets the next documents sent carry on with the request; row 8 says neither. Do both happen after row 8 too? Options: [yes: the + is highlighted until used, and the next documents sent carry on with the request, as after row 10 (recommended) | no: row 8 only says it; documents sent next start a table of their own, as any documents sent do]. Answer: "No"
- q.legal-review-chat-home-no-counterparty-to-suggest: The Home greeting suggests Summarise the <counterparty> agreement with a real counterparty the person can open. When they can open no Repository document, what is offered? Options: [leave that suggestion out; the greeting offers the other two (recommended) | offer Summarise an agreement with no name | offer another fixed suggestion in its place]. Answer: "Leave it out (Rec.)"
- q.legal-review-chat-which-3-documents-first: A counterparty has more than 3 documents. Which up to 3 does Clavia answer from on Home, and which is its main document in a comparison? Options: [the master or main agreement first, then the newest amendments and order forms by signed date (recommended) | the 3 newest by signed date | the 3 that answer the question best, by Clavia's reading]. Answer: "Best fit"
- q.legal-review-chat-whose-suggestions: In a shared table chat, Matt asks and gets 3 suggestions. Does Lena, reading the same chat, see Matt's suggestions, and may she press them? Options: [suggestions show only to the person who asked; others see the reply without them (recommended) | everyone in the chat sees them, and a press is answered with the presser's role]. Answer: "Everyone" (everyone in the chat sees them; a press is answered with the presser's role)
- q.legal-request-digest-what-the-review-table-section-shows:  Options: . Answer: shown the recommendation again; "Keep parked"
- q.legal-review-notices-and-the-switches:  Options: . Answer: shown the recommendation again; "Keep parked"
- q.legal-review-option-colour-the-turn: New options of a Pick list take the next colour in turn. The request lists the six colours as Grey, Blue, Green, Amber, Terracotta, Violet but does not say which colour the first option (Yes) takes, or what the seventh option takes. The prototype (prototype/review-tables/src/zzzzzzzzzzzzzzz-rerun.js, its TG_ORDER) gives Blue, Green, Amber, Violet, Terracotta, Grey and then starts again at Blue. Which turn is it, and so which colours do Yes and No start with? Options: [the prototype's turn: Blue, Green, Amber, Violet, Terracotta, Grey, then again from Blue, so Yes is Blue and No is Green (recommended) | the request's order: Grey, Blue, Green, Amber, Terracotta, Violet, then again from Grey | the next colour no other option of the column uses yet, in the request's order, and Grey when all six are used | Yes Green, No Terracotta, then the six in the request's order from Grey, starting again after Violet]. Answer: shown the recommendation again; "Keep parked"

## The tables above, one plain line per row (added 2026-11-30 by the coordinator)

Each line below repeats one table row of the description above, word for word, its cells joined
by " · ", after the heading it sits under. Nothing is added or changed. It exists so a book page can
quote a fact that the description gives only inside a table: the book check reads a table row of a
request file as a PM answer row. The description above is the source; these lines are its copy.

- 2.4 Answer types: Type · What an answer holds · Edited as
- 2.4 Answer types: **Free text** · A short answer in words · Text
- 2.4 Answer types: **Date** · One date, written "30 Jun 2027" · The native date picker, or typed text (17.4)
- 2.4 Answer types: **Number** · A number with its unit ("60 days", "3 years", "12") · Typed text (17.4)
- 2.4 Answer types: **Currency** · An amount and its currency ("USD 2,000,000"), or a rule in words when the document gives one ("12 months of fees") · Typed text (17.4)
- 2.4 Answer types: **Pick list (one)** · One of the column's options · A list of the options
- 2.4 Answer types: **Pick list (many)** · One or more of the column's options · A list of the options with ticks
- 2.4 Answer types: **Clause text** · The clause's own words, as written · Text
- 2.5 Answers and their review states: Review state · Means · Set by
- 2.5 Answers and their review states: **Not yet verified** · Clavia read it; no one has checked it · Clavia, after reading
- 2.5 Answers and their review states: **Not yet verified, Needs review** · As above, and Clavia's confidence is low, so a person should look first (17.3) · Clavia
- 2.5 Answers and their review states: **Verified** · A person has checked it against the document · A person (19.1), or saving an answer edit (19.4)
- 2.5 Answers and their review states: **Flagged** · A person thinks it is wrong or risky and wants it looked at. Flagging a verified answer removes its verification · A person (19.3)
- 2.6 Statuses of a table: Status · Means · Who sees it · Can it change
- 2.6 Statuses of a table: **Active** · In use · Everyone on the table · Yes, by each person's role
- 2.6 Statuses of a table: **Archived** · Kept for the record · Only the owner and Legal Admins · No — read only for them too
- 2.10 Limits: Limit · Value · When it's hit
- 2.10 Limits: Documents per table · 10,000 · "That would take the table over 10,000 documents."
- 2.10 Limits: Columns per table · 100 · "A table can have up to 100 columns. Remove one first."
- 2.10 Limits: Preview · the first 5 documents in the table's current order · —
- 2.10 Limits: Export sent by email · over 10,000 cells (rows × columns) · 26.4
- 3.2 Roles: Role on the table · Who has it · In short
- 3.2 Roles: **Owner** · The person who made the table. The owner never changes. · Everything
- 3.2 Roles: **Legal Admin** · Every Legal Admin, on every table, without being shared · Everything the owner can
- 3.2 Roles: **Edit** · Shared as Edit · Everything the owner can, except Archive, Restore and Delete
- 3.2 Roles: **Review** · Shared as Review, or given rows to review (24) · Review work on the rows assigned to them only
- 3.2 Roles: **View** · Shared as View, or through General access · Look at the table only
- 3.3 What each role can do: Action · Owner, Legal Admin · Edit · Review · View
- 3.3 What each role can do: See the table on the list and open it · Yes · Yes · Yes · Yes
- 3.3 What each role can do: Use the table's chat · Yes · Yes · Yes (acts on own rows) · No
- 3.3 What each role can do: Sort, filter, search, hide columns, wrap text (for themselves) · Yes · Yes · Yes · Yes
- 3.3 What each role can do: Open a cell's card · Yes · Yes · Yes (read only on other rows) · Yes (read only)
- 3.3 What each role can do: Hover or open a citation · Yes · Yes · Own rows · No
- 3.3 What each role can do: Open the document view, download a document · Yes · Yes · Own rows · No
- 3.3 What each role can do: Comment on any cell; reply · Yes · Yes · Yes · Yes
- 3.3 What each role can do: Verify, unverify, flag, edit, restore an answer; re-run one answer · Yes · Yes · Own rows · No
- 3.3 What each role can do: Review mode, Verify all · Yes · Yes · Own rows · No
- 3.3 What each role can do: Add, edit, re-run, reorder, remove columns; instructions · Yes · Yes · No · No
- 3.3 What each role can do: Add or remove documents; re-run a row · Yes · Yes · No · No
- 3.3 What each role can do: Assign rows · Yes · Yes · No · No
- 3.3 What each role can do: Rename, Duplicate, Save as template · Yes · Yes · No · No
- 3.3 What each role can do: Share · Yes · Yes · No · No
- 3.3 What each role can do: Export · Whole table · Whole table · Own rows · No
- 3.3 What each role can do: Archive, Restore, Delete · Yes · No · No · No
- 5. List page: header and New Review Table: Way · Line under it · What it does
- 5. List page: header and New Review Table: **Start in chat** · Add documents and say what you need. AI sets up the columns. · Opens the Create page empty (section 9)
- 5. List page: header and New Review Table: **Start from a template** · Use columns your team has already refined. · Opens the template picker (27.3), then the Create page with the chosen templates as chips
- 5. List page: header and New Review Table: **Start from the Repository** · Ask the same questions of documents in the Repository. · Opens the Repository picker (13.2), then the Create page with the documents as a chip ("N documents from the Repository")
- 7.1 Columns and cells: Column · Shows
- 7.1 Columns and cells: **Name** · A table icon and the name. For people who may add documents (owner, Edit, Legal Admin), the watched-folder marks beside it: **"3 new"** and **"1 changed"** (only the parts that are not zero; hover: "New files in the folders this table uses since it was last updated"; 13.5)
- 7.1 Columns and cells: **Status** · Active or Archived
- 7.1 Columns and cells: **Documents** · How many rows the table has
- 7.1 Columns and cells: **Owner** · Face and name
- 7.1 Columns and cells: **Last updated** · When anyone last changed anything in the table (documents, columns, answers, review states, comments): "Today, 14:05" / "24 Sep"
- 11. Table header: Element · Who · Behaviour
- 11. Table header: **Show chat** · Anyone with a chat · Shows or hides the chat
- 11. Table header: **Name** · Everyone (in full on hover) · —
- 11. Table header: **Rename** (pencil beside the name) · Owner, Edit, Legal Admin · 28.1
- 11. Table header: **Role note** · Edit, Review, View · "Shared by <owner> · you can edit" / "· you review the rows assigned to you" / "· view only"
- 11. Table header: **Archived note** · Owner, Legal Admin, on an archived table · "Archived · read only" with **Restore**
- 11. Table header: **Save** · Owner, Edit, Legal Admin · A menu: **Save as template** (27). (Save to Vault is not in this version, 31.)
- 11. Table header: **Share** · Everyone except View · Opens the Share and Export box (25, 26). Hover: "Share" for those who may share; "Export" for a Review person, who sees the Export tab only
- 11. Table header: **Full screen / Exit full screen** · Anyone with a chat · 10.3
- 11. Table header: **× Close table** · Everyone · 10.3. View, who has no chat, goes back to the list
- 12. Toolbar: Control · Who · Behaviour
- 12. Toolbar: **Add files** · Owner, Edit, Legal Admin · A menu of sources (13.1)
- 12. Toolbar: **Filter** / **Filter · N** · Everyone · Opens the filter builder (section 14). N counts the rules in use. Highlighted when N > 0
- 12. Toolbar: **N hidden column(s)** · Everyone, only when some columns are hidden for them · A menu with one row per hidden column; clicking one shows it; **Show all** when more than one
- 12. Toolbar: **Add columns** · Owner, Edit, Legal Admin · Opens the Add columns dialog (15.4)
- 12. Toolbar: **Add template** · Owner, Edit, Legal Admin · Opens the template picker in the table (27.3)
- 12. Toolbar: **Assign** · Owner, Edit, Legal Admin · Assigns the ticked rows, or with none ticked every row in view (section 24)
- 12. Toolbar: Boxes · As each says · "N columns in preview · Discard · Run all" (15.3); "Re-ran <X> · N changed · N to choose · Show changed · Dismiss" (15.6)
- 12. Toolbar: **Wrap text** · Everyone · On: answers show in full; off: an answer is cut at its last whole word with "…" and shows in full on hover. Kept per person per table
- 12. Toolbar: **Review mode** · Owner, Edit, Legal Admin; Review on own rows · Shown when the queue has answers. Hover: "Review N answers" (or "Review your N"). Opens review mode (section 22)
- 14.3 Fields and conditions: Field · Kind
- 14.3 Fields and conditions: **Document** (the document's name) · Text
- 14.3 Fields and conditions: Every column (also hidden ones) · By its type: Free text and Clause text → text; Date → date; Number and Currency → number; Pick list → pick
- 14.3 Fields and conditions: **Cell status** · State
- 14.3 Fields and conditions: **Assigned to** · Pick ("Me", "No one", then the people on the table)
- 14.3 Fields and conditions: Kind · Conditions · Value
- 14.3 Fields and conditions: Text · Contains · Does not contain · Is empty · Is not empty · Typed; upper and lower case the same
- 14.3 Fields and conditions: Pick · Is · Is not · Is empty · Is not empty · The column's options (for Pick list (many), "Is" matches when the answer includes the option)
- 14.3 Fields and conditions: Date · Is before · Is after · Is empty · Is not empty · The native date picker
- 14.3 Fields and conditions: Number · More than · Less than · Equals · Is empty · Is not empty · Typed. Periods compare in days (a week is 7 days, a month 30, a year 365)
- 14.3 Fields and conditions: Currency · More than · Less than · Equals · Is empty · Is not empty · Typed amount, compared in the same currency only; a rule in words ("12 months of fees") never matches a number
- 14.3 Fields and conditions: State · Is · Is not · Needs review · Flagged · Not yet verified · Verified · Not found · Not applicable · Unreadable
- 15.6 Re-run (column, row, answer): What the re-run found · The answer · Shown
- 15.6 Re-run (column, row, answer): The same answer · Unchanged, keeps its state · "Answer remains same"
- 15.6 Re-run (column, row, answer): A different answer, and the answer was **not verified and not edited by hand** · Takes the new reading; it is marked **Needs review** · "Answer updated" with **Undo** (puts the old answer back)
- 15.6 Re-run (column, row, answer): A different answer, and the answer was **verified or edited by hand** · **Stays as it is** until someone chooses · "Re-run found a different answer", the new reading under it ("Read more" when long), **Accept** ✓ and **Reject** ✕
- 17.1 What a cell shows: State · The cell shows
- 17.1 What a cell shows: Being read · That it is being read; a click says "Still reading this document."
- 17.1 What a cell shows: Preview, outside the first 5 · "···" (hover: "Not run yet")
- 17.1 What a cell shows: Not yet verified · The answer
- 17.1 What a cell shows: Needs review · The answer and a Needs review mark (hover: "Needs review")
- 17.1 What a cell shows: Verified · The answer and a Verified mark (hover: "Verified")
- 17.1 What a cell shows: Flagged · The answer and a Flagged mark (hover: "Flagged"), in place of the Needs review mark
- 17.1 What a cell shows: Not found · "Not found"
- 17.1 What a cell shows: Not applicable · "Not applicable"
- 17.1 What a cell shows: Unreadable · "Unreadable"
- 17.1 What a cell shows: Has open comments · A comment mark in its corner (hover: "N comments")
- 17.1 What a cell shows: Two possible answers · "<A> or <B>", with the Needs review mark
- 17.1 What a cell shows: Pick list answer · A tag in its option's colour (15.3)
- 17.1 What a cell shows: Re-run found a different answer, waiting · The answer as it was; the card shows the choice (15.6)
- 20.3 History: Event · Wording
- 20.3 History: Clavia read a value · "found <value> in <clause>"
- 20.3 History: Clavia found nothing · "found nothing in the document" (Not found)
- 20.3 History: Not applicable · "marked it Not applicable"
- 20.3 History: Could not read · "could not read the file"
- 20.3 History: Low confidence · "marked it Needs review"
- 20.3 History: A mentioned answer changed · "marked it Needs review: <column> changed"
- 20.3 History: Verify · "verified it" / "verified it and removed the flag"
- 20.3 History: Unverify · "removed the verification"
- 20.3 History: Edit · "Edited by <name> · Clavia read <value>"
- 20.3 History: Two answers · "chose <X> from <clause>, and verified it"
- 20.3 History: Flag · "flagged it" / "flagged it and removed the verification" / "removed the flag"
- 20.3 History: Comments · "commented" · "replied" · "resolved a comment" · "reopened a comment" · "deleted a comment"
- 20.3 History: Restore · "restored <value>"
- 20.3 History: Re-run · "re-ran it: now reads <value>" / "re-ran it: same answer"
- 20.3 History: Assignment (on every answer in the row) · "assigned the row to <name>" / "removed the assignment"
- 20.3 History: Re-run outcomes · "accepted the re-run <new> in place of <old>" · "kept <old> over the re-run <new>" · "undid the re-run and went back to <old>"
- 30. Messages: When · Message
- 30. Messages: Documents added · "Added N documents. I’m filling in every column for them now." → "N rows added and read."
- 30. Messages: Over the document limit · "That would take the table over 10,000 documents."
- 30. Messages: File type refused · "Only PDF, DOC and DOCX files can be added."
- 30. Messages: Better copy · "Reading <file>…" → "<name> read. Its answers are in the table."
- 30. Messages: Watched folders updated · "Updated N files · N changed · N to choose"
- 30. Messages: Column limit · "A table can have up to 100 columns. Remove one first."
- 30. Messages: Column name taken · "<name> is already a column in this table. Give this one another name."
- 30. Messages: Column added · "<name> is filled in for every document."
- 30. Messages: Columns generated · "N columns added to the list. Remove any you don’t want." · "Added “<name>” to the list"
- 30. Messages: Preview · "<name> previewed on 5 documents. Run it when you are happy." / "N columns previewed on 5 documents. Run them when you are happy." · "Discarded the preview" · "Removed the preview of <name>"
- 30. Messages: Templates · "Added “<name>”" / "Added N templates"
- 30. Messages: Column hidden · "Column hidden. Show it again from the toolbar." + Undo
- 30. Messages: Column removed · "<name> removed." + Undo
- 30. Messages: Column saved · "Column saved"
- 30. Messages: Re-run · (one answer) "Answer remains same" · "Answer updated" + Undo · "Re-run found a different answer" + Accept / Reject · (column, rows) "Re-ran <X> · N changed · N to choose" + Show changed / Dismiss
- 30. Messages: Mention loop · "A column can’t use itself, or a column that uses it."
- 30. Messages: Reading stopped · "Stopped. The answers read so far are kept."
- 30. Messages: Still reading · "Still reading this document."
- 30. Messages: Filters · "N of M documents match." / "Filters cleared."
- 30. Messages: Row removed · "Removed from the table." / "N documents removed." + Undo
- 30. Messages: Verify · "Verified" + Undo
- 30. Messages: Unverify · "Verification removed" + Undo
- 30. Messages: Verify all · "N answers verified." + Undo
- 30. Messages: Two answers · "Answer chosen and verified." + Undo
- 30. Messages: Edit · "Answer changed" + Undo
- 30. Messages: Invalid answer · "Enter a real date, for example 30 Jun 2027." / "Enter a number, for example 60 days." / "Add the currency, for example USD 250,000."
- 30. Messages: Restore · "Restored <value>. It needs verifying again." + Undo
- 30. Messages: Comments · "Comment added" / "Comment added. <names> is notified." · "Reply sent" · "Thread resolved" · "Thread reopened" (+ Undo) · "Comment deleted" + Undo
- 30. Messages: Non-legal mention · "<Name> isn't on the Legal team, so they can't be added."
- 30. Messages: Assign · "N rows assigned to <name>." / "…, who now has Review." · "Assignment removed." + Undo
- 30. Messages: Share · "Shared with N more people." / "Sharing updated."
- 30. Messages: Link · "Link copied. Every Legal person can open it." / "Link copied. Only people with access can open it."
- 30. Messages: Export · "Exported N rows to Excel, with a Status and Citation column after each answer." / "Exported N rows to a PDF report, with each answer's clause." (+ ". N answers aren’t verified yet.") / "Exporting N rows. We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working."
- 30. Messages: Template · "Saved template “<name>”" + Undo
- 30. Messages: Rename · "Renamed"
- 30. Messages: Duplicate · "Duplicated as “<name> (copy)”"
- 30. Messages: Archive / Restore · "<name> is archived." + Undo / "<name> is restored."
- 30. Messages: Delete · "<name> deleted."
- 30. Messages: Review mode · "<document> has nothing left to review. Moved on to <next>." / "Everything has been reviewed."
- 30. Messages: Someone else's edit · "<name> changed this answer just now."
- 30. Messages: Archived table (others) · "This review table is archived."
- 30. Messages: Deleted table · "This review table was deleted."
- 30. Messages: No access · "You don't have access to this review table. Ask its owner to share it."
- 30. Messages: Non-legal, in a shared chat · "A review table is here. Only the Legal team can open it."
- 30. Messages: Table not shared with you, in a chat · "A review table you don't have access to"
- B2.1 What Clavia does with a message on Home: # · The message · What Clavia does
- B2.1 What Clavia does with a message on Home: 1 · A greeting that asks nothing ("hi", "good morning") · "Hi <First name>. I can find documents in the Repository, answer questions about them, and draft from what they say." / "For work across many documents, I set up a review table: one row per document and one column per question, with every answer linked to the clause it comes from." / "Where would you like to start?" + suggestions: "Analyse my files in a review table" · "Which contracts renew in the next 90 days?" · "Summarise the <counterparty> agreement" (a real counterparty the person can open)
- B2.1 What Clavia does with a message on Home: 2 · An open ask ("what can you do", "help") · The same, without "Hi <name>."
- B2.1 What Clavia does with a message on Home: 3 · Thanks · "You’re welcome. Ask me anything else about your contracts."
- B2.1 What Clavia does with a message on Home: 4 · "ok", "sure", "got it" · "Okay. Ask me anything about your contracts when you’re ready."
- B2.1 What Clavia does with a message on Home: 5 · **A question about one document**, or one counterparty's documents ("When does the Kestrel agreement renew?", "What is the liability cap with Brightline?") · Answered straight in the chat from that document, citing the clause. No table (B2.5)
- B2.1 What Clavia does with a message on Home: 6 · **A summary, comparison or explanation** of one or a few named counterparties · Answered in the chat (B2.5)
- B2.1 What Clavia does with a message on Home: 7 · **A draft** to one counterparty ("Draft a non-renewal notice to Kestrel Freight") · Drafted from that document, with no table (B6.9)
- B2.1 What Clavia does with a message on Home: 8 · A named company that has no documents in the Repository · "I couldn’t find any documents with <name> in the Repository. Add the documents you want to review from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document."
- B2.1 What Clavia does with a message on Home: 9 · **A search across documents** (a type, counterparties, a date window, a clause topic, "all our contracts") · Searches the Repository (B2.2), says what it found and asks (B2.3)
- B2.1 What Clavia does with a message on Home: 10 · A request to review documents, with none attached and nothing to search for · "Which documents would you like to review? Add them from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document[, showing the <a>, <b> and <c> for each]." The + button is highlighted until used; the next documents sent carry on with this request
- B2.1 What Clavia does with a message on Home: 11 · Documents sent with or without words · B2.6
- B2.1 What Clavia does with a message on Home: 12 · Anything else · "I can’t help with that one, but I can find documents in the Repository, answer questions about them, and draft from what they say." + the other two paragraphs of 1 and the suggestions
- B3.3 Which columns a topic or question needs: The topic or question is about · Columns (name — answer type)
- B3.3 Which columns a topic or question needs: Renewal, notice, deadlines, expiry · Renewal date — Date · Notice period — Number · Notice deadline — Date, prompt "The last day we can give notice to stop it renewing: @Renewal date minus @Notice period"
- B3.3 Which columns a topic or question needs: Renewing automatically · Auto-renews — Pick list (one): Yes / No
- B3.3 Which columns a topic or question needs: End date, when the term ends · End date — Date
- B3.3 Which columns a topic or question needs: Liability, caps · Liability cap — Free text (and Cap amount — Currency when an amount is asked for)
- B3.3 Which columns a topic or question needs: Change of control, acquisition, merger · Change of control — Pick list (one): Consent needed / Notice only / Not addressed
- B3.3 Which columns a topic or question needs: Assignment, transferring the contract · Assignment — Free text
- B3.3 Which columns a topic or question needs: Ending early, termination, exit, walking away · Termination rights — Free text · Exit without cause — Pick list (one): Us only / Either party / Neither
- B3.3 Which columns a topic or question needs: Governing law, jurisdiction, "what law governs" · Governing law — Free text
- B3.3 Which columns a topic or question needs: Payment, invoices · Payment terms — Free text
- B3.3 Which columns a topic or question needs: Fees, value, spend · Annual value — Currency
- B3.3 Which columns a topic or question needs: Insurance · audit · service levels · Insurance · Audit rights · Service levels — Free text
- B3.3 Which columns a topic or question needs: The counterparty, the parties · Counterparty · Parties — Free text
- B3.3 Which columns a topic or question needs: Our side (buyer or seller) · Our side — Pick list (one): Buyer / Seller
- B3.3 Which columns a topic or question needs: Start date, initial term · Start date — Date · Initial term — Number
- B3.3 Which columns a topic or question needs: Signed by both · Signed by both — Pick list (one): Yes / No
- B3.3 Which columns a topic or question needs: Sub-processors · breach notice · data location · deletion on exit · international transfers · One Free text column each
- B3.3 Which columns a topic or question needs: A summary of each document · Summary — Free text (one line, short or full, from the words)
- B3.3 Which columns a topic or question needs: Anything else · **One** new Free text column: a short name from the question (up to three words, question words left out), and the question as its prompt. The offer card shows both, and they can be changed (B6.11)
- B4. The question card: Question · When · Options · Kind
- B4. The question card: "Put these documents in a review table?" · A search found documents (B2.3) · Use these documents (Recommended) · Choose other documents · Needed · fixed
- B4. The question card: "What should I look for in these documents?" · First columns, request unclear (B3.2) · 1–3 suggestions · Something else · Skip · Can skip
- B4. The question card: "Add these to <table>, or start a new table?" · Documents or a new review request in a chat that has a table (B5.3) · Add to <table> (Recommended) · Start a new table · Needed · fixed
- B4. The question card: "Add a <name> column?" (the offer card) · A typed question needs a column the table doesn't have (B6.11) · Add column (Recommended) · Not now; the column's **name and prompt** are shown and can be changed · Needed · fixed
- B4. The question card: "List them here, or filter the table?" · A "which ones" answer has more than 5 (B7.2) · List them · Filter the table (Recommended) · Needed · fixed
- B4. The question card: "Which documents should I change <column> for?" · A bulk edit names no documents (B6.4) · All N · The ones I name (Something else) · Needed
- B4. The question card: "Change N answers in <column>?" (the confirm card) · Before a bulk edit, a removal, an assignment, or a re-run (B12) · Change N answers / Remove / Assign / Re-run (Recommended) · Cancel; the changes are listed (8 shown, "and N more") · Needed · fixed
- B4. The question card: "Re-run the columns this affects?" · After an instruction is saved or changed (B9.2) · Re-run N columns (Recommended) · Not now · Needed · fixed
- B4. The question card: "Which table do you mean?" · A message names a table the chat doesn't have open and the name fits several · One row per table · Something else · Needed
- B4. The question card: "What should I compare them on?" · A compare with no topic (B2.5) · Liability cap · Renewal and notice · Termination · Something else · Needed
- B6. What Clavia does with each kind of message beside a table: # · The message · Section
- B6. What Clavia does with each kind of message beside a table: 1 · Small talk: greeting, open ask, thanks, ok · B6.1
- B6. What Clavia does with each kind of message beside a table: 2 · A view change: sort, filter, show only, show all, hide or show a column · B6.2
- B6. What Clavia does with each kind of message beside a table: 3 · Adding documents by naming them or their source · B6.3
- B6. What Clavia does with each kind of message beside a table: 4 · Changing answers: "set / change / make <column> to <value> for …" · B6.4
- B6. What Clavia does with each kind of message beside a table: 5 · Assigning rows · B6.5
- B6. What Clavia does with each kind of message beside a table: 6 · Column changes: add, rename, remove, move, re-run · B6.6
- B6. What Clavia does with each kind of message beside a table: 7 · Instructions: "from now on…", list, change, remove · B9.2
- B6. What Clavia does with each kind of message beside a table: 8 · Review questions: needs review, flagged, verified, assigned to me, who verified, what changed, unreadable rows · B6.7
- B6. What Clavia does with each kind of message beside a table: 9 · Actions Clavia doesn't do: verify, flag, share, export, save as template, archive, delete · B6.8
- B6. What Clavia does with each kind of message beside a table: 10 · A draft · B6.9
- B6. What Clavia does with each kind of message beside a table: 11 · Summaries and comparisons · B6.10
- B6. What Clavia does with each kind of message beside a table: 12 · A question: answered from the table (B7), or from one document, or needing a new column (offer card) · B6.11
- B6. What Clavia does with each kind of message beside a table: 13 · Off-topic · B6.1
- B8.2 The answer: Type · How Clavia writes it
- B8.2 The answer: Free text · One or two plain sentences that answer the prompt, with the key figure first ("Capped at the fees paid in the 12 months before the claim, about $627,000 at current fees. Death, personal injury and fraud are outside the cap.")
- B8.2 The answer: Date · One date, "30 Jun 2027". When the document gives a rule, the date it works out to, with the rule in the reasoning
- B8.2 The answer: Number · The number and its unit as the document puts it ("90 days", "3 years")
- B8.2 The answer: Currency · The amount with its currency ("USD 627,000"); a rule in words when the document gives no figure ("12 months of fees")
- B8.2 The answer: Pick list · Exactly one option (one), or every option that applies (many); never a value outside the options. When none fits: Not applicable, with why
- B8.2 The answer: Clause text · The clause's words exactly as written, with its number
- B12. Confirm first, or Undo after: Kind · Examples · How
- B12. Confirm first, or Undo after: Changes the asker's view only · Sort, filter, show only, show all, hide, show · At once, with **Undo**
- B12. Confirm first, or Undo after: Adds · A column asked for by name, a suggestion clicked, the first request's columns · At once, with Undo, which removes it with its answers
- B12. Confirm first, or Undo after: Adds, from a typed question · A column the table lacks · Offer card first (B6.11)
- B12. Confirm first, or Undo after: Changes answers · Bulk edit, re-run, re-run after an instruction, changing a column's prompt or type · **Confirm card first**, then Undo where it can be undone (bulk edit)
- B12. Confirm first, or Undo after: Removes · A column, rows · **Confirm card first**, then Undo
- B12. Confirm first, or Undo after: Gives work or access · Assign rows (and the Review it may give) · **Confirm card first**, then Undo
- B12. Confirm first, or Undo after: Adds documents by name · "Add the MSAs from the Repository" · **Confirm card first**
- B12. Confirm first, or Undo after: Instructions · Save, change, remove · At once; the re-run they cause asks first
- B14. Messages: When · Message
- B14. Messages: Not allowed by role · "Only people who can edit this table can <add columns / add documents / change its columns / change its instructions>. <Owner> or someone with Edit can."
- B14. Messages: Review beyond own rows · "You review the rows assigned to you, so I can change only those. <Owner> or someone with Edit can change the rest."
- B14. Messages: Archived · "This table is archived. Restore it to change it."
- B14. Messages: Another table, no access · "You don't have access to <that table>. Ask its owner to share it."
- B14. Messages: Non-legal asks for a table · "Review tables are for the Legal team. I can answer here from the documents you added."
- B14. Messages: Found · "I found 59 signed master agreements." / "I found the folder. Its N documents will be checked, and only those that match will be kept."
- B14. Messages: Not found · "I couldn’t find any <…> in the Repository."
- B14. Messages: Too many found · "I found 12,400 documents, more than a table can hold (10,000). Narrow it by type, counterparty or dates."
- B14. Messages: Asking for documents · "Which documents would you like to review? Add them from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document."
- B14. Messages: First columns added · "Adding the <A>, <B> and <C> columns for what you asked." → "I’ve added the <A>, <B> and <C> columns for what you asked, and read all N documents. You can edit or remove them from each column’s menu."
- B14. Messages: First columns asked · "Your review table is ready, with one row per document. What should I look for first?"
- B14. Messages: Skipped · "No columns yet. Ask a question, or use + Add column or Add columns in the table."
- B14. Messages: Offer · "Add a <Name> column?" — "The table doesn’t have this yet. I’ll fill it in for all N documents, then answer your question." · "No column added."
- B14. Messages: Column added by chat · "Adding the <A> column." → "Added the <A> column to the table." + Undo · "<A> is already in the table."
- B14. Messages: Column limit · "This table already has 100 columns, the most it can have. Remove one first, then ask again."
- B14. Messages: Rename / remove / move · "Renamed <A> to <B>." · "Removed <A> and its N answers." + Undo → "<A> is back in the table, with its N answers." · "Moved <A> after <B>."
- B14. Messages: Unknown column · "I can’t find a column called “<words>”."
- B14. Messages: Sort · "Sorted by <Column>, soonest first." + Undo → "Undone." · "This table has no <words> column to sort by."
- B14. Messages: Filter · "Filtered the table to the 7. Show all 27" · "Cleared the filters. All N rows are back."
- B14. Messages: Hide · "Hid <Column>. Its answers are kept; show it again from N hidden columns in the toolbar." + Undo · "<Column> is showing again."
- B14. Messages: Bulk edit · "Change N answers in <Column>?" · "Changed <Column> to 90 days for <names / N documents>." + Undo → "Undone; the old answers are back." · "Cancelled. Nothing was changed." · "<Column> is already 90 days for them."
- B14. Messages: Re-run · "Re-run <Column>?" — "N answers will be read again. Verified and edited answers that read differently will wait for you to accept or reject." · "Re-ran <Column> · 3 changed · 1 to choose." · "N verified answers will be replaced and need verifying again." · "Open the answer and use Accept or Reject under it."
- B14. Messages: Instructions · "Saved as an instruction for this table: <rule>. New columns, and columns read again, will follow it." · "Changed instruction 2 to <rule>." · "Removed the instruction <rule>. Answers already in the table don’t change." · "This table has no instructions yet. Tell me “from now on…” and every column added afterwards will follow it." · "I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered."
- B14. Messages: Reading · "Reading N of M" · "Waiting for the current reading to finish" · "Stopped. The answers read so far are kept." · "Stopped after N of M" · "<table> is ready."
- B14. Messages: Unverified note · "9 of these 14 aren’t verified yet."
- B14. Messages: After reading · "From my readings, … None of these answers is verified yet, and N need review."
- B14. Messages: Not in the table · "There’s no <name> in this table." · "The Repository has 3 documents with <name>. Add them to the table?"
- B14. Messages: Verify asked · "Verifying is for you to do, so I don’t verify answers. Open an answer and use Verify, or Verify all in the document view."
- B14. Messages: Other controls · "Use Share at the top of the table to add <name>." · "Use Share › Export at the top of the table, or tick rows and use Export." · "Use Save › Save as template at the top of the table."
- B14. Messages: Can't send · "I can’t add reminders or send anything. I can list the dates, or draft the email for you to send."
- B14. Messages: Draft · "Here is a notice of non-renewal to <counterparty>, under clause <n>. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it." · "Here is a draft to <counterparty>. Edit it before you send it." · "Which contract is this about? Name the counterparty, for example “Draft an email to Kestrel Freight about the liability cap”, and I’ll write it from that contract."
- B14. Messages: Off-topic · "I can only help with this table and its documents. Ask about a clause or a term, and I’ll add it as a column if the table doesn’t have it yet."
- B14. Messages: Small talk · "Hi <First>. Ask me anything about the N documents in this table." · "You’re welcome." · "Okay. Ask me anything else about this table when you’re ready."
