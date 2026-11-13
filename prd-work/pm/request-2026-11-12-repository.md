---
who: Hitansh Chandra
date: 2026-11-12
---

This is my description for the repository - using this write prd for vault. If you have any doubts, ask questions

# Clavia CLM — Repository feature: full description


---

## Contents

1. What the Repository is
2. Core concepts and rules
3. Where the Repository sits in the app
4. List page: layout
5. List page: header and Upload menu
6. List page: toolbar (All, filters, Group, search)
7. List page: the table
8. List page: grouped view
9. List page: behaviour shared with Intake
10. Adding documents
11. Details page
12. Download, Delete, messages
13. Planned for later

---

## 1. What the Repository is

- The Repository is where a company keeps its **signed** contracts and other signed documents. It is the record of what was actually agreed.
- **Only fully signed documents may be stored.** Drafts, documents in negotiation and documents still waiting for a signature never enter the Repository. Every way in checks this.
- It has two screens:
  1. **The list** — every signed document, with filters, one level of grouping, sorting, search and upload.
  2. **The details page** — one document: its fields on the left (some editable) and the document itself on the right.
- Documents arrive in four ways:
  1. **Uploaded from a computer** — one file or many at once (bulk upload).
  2. **Added from SharePoint** — through the company's SharePoint connection.
  3. **Added from Google Drive** — through the company's Google Drive connection.
  4. **Signed in Clavia** — a document that went out for signature from a request in Intake, through DocuSign. It lands in the Repository automatically, and only once **every signer** has signed in DocuSign.
- **Files are PDF, DOC or DOCX.** Upload accepts these three, and download gives back the same format. Image scans (JPG, PNG, TIFF) are not accepted in this version.
- Files added from SharePoint or Google Drive are **brought into Clavia** (the actual file is copied in), not linked or only indexed. There is no ongoing sync in this version.
- **Only Legal roles can use the Repository** (section 3).
- The list's look and behaviour follow the Intake list, so the two pages feel like one app.

---

## 2. Core concepts and rules

### 2.1 A document
One row in the list is one signed document. Every document has:

| Field | What it is | In the list | On the details page | Where the value comes from |
|---|---|---|---|---|
| Name | The document's title | Yes (first column) | Page title | The file name, or the title read from the document |
| Counterparty | The legal entity that signed with the company | Yes | Editable | Read from the document |
| Type | The kind of document | Yes | Editable | Matched to the company's templates (2.2) |
| Status | Active, Expired or Terminated | Yes | Any Legal role can set Terminated | Worked out by the system, except Terminated (2.3) |
| End date | When the document ends | Yes | Editable | Read from the document |
| Last renewal | When it last renewed, and how | No | Read-only | Worked out by the system (2.6) |
| Renewal | Auto, Manual or None | No | Editable | Read from the document |
| Signed date | When it was signed | No | Read-only | Read from the document, or from DocuSign |
| Last updated | When the record last changed | No | Read-only | System |
| Created on | When it entered the Repository | No (default sort) | No | System |
| Source | How it arrived | Yes | Read-only, last of the Document Fields | System |
| Custom fields | Other important values found in the document | No | Values editable | Extracted by AI (11.5) |

**Reading values from the document.** Counterparty, Type, End date, Renewal, Signed date and the custom fields are filled by OCR and an extraction automation when the document arrives. **If a value is not found in the document, the field stays blank.** The system never guesses or fills a value the document does not support.

### 2.2 Type
- The types are the document types the company has **templates** for in Clavia (for example MSA, One-way NDA, Mutual NDA, DPA, Order Form). The list is not fixed: it grows as templates are added.
- When a document arrives, an AI automation matches it to the **closest** type in that list and gives a confidence score.
- **Confidence 50% or more:** the closest type is set.
- **Confidence below 50%:** Type stays blank and the document shows **"No document type found"**. A Legal user can pick the type by hand on the details page.
- Documents are matched once, when they arrive. Adding a template later does **not** re-match older documents.

### 2.3 Status
Three statuses:

1. **Terminated** — the document was ended early. **Any Legal role can set this**, from the Status field on the details page. (A row-menu action may come later, not now.)
2. **Expired** — the End date has passed **and** Renewal is not Auto.
3. **Active** — everything else.

- A document with no End date of its own (for example a notice, or a DPA that follows its main agreement) follows the agreement it belongs to.
- Changing Renewal or End date can change the status, because Expired depends on both.
- **A cancelled auto-renewal** usually comes as a separate document (a notice of non-renewal). The Repository cannot link that notice to its agreement in this version, so it cannot change the agreement by itself. A Legal user can set the agreement's Renewal to None by hand; it then becomes Expired when its End date passes. Detecting this automatically is planned for later (13).
- **An auto-renewed document keeps its original End date.** The End date is never moved forward. The **Last renewal** field shows that it has renewed (2.6).

### 2.4 Source
- **Device upload** — uploaded from a computer.
- **SharePoint** — added through the SharePoint connection.
- **Google Drive** — added through the Google Drive connection.
- **Clavia** — signed through Intake and DocuSign.

### 2.5 Counterparty
- The legal entity on the other side of the document (for example "TechNova UK Ltd.").
- Each counterparty stands alone: filtering, grouping and the details-page dropdown all use the legal entity. There is no parent group or company hierarchy in this version.

### 2.6 Renewal
- **Auto** — renews by itself unless notice is given.
- **Manual** — renews only if both sides agree.
- **None** — ends on its End date.
- A document with no End date of its own shows "Follows the main agreement" for End date and Renewal.

**Last renewal** (a Document Field) shows whether and when the document last renewed:
- **"Auto-renewed on <date>"** — Renewal is Auto, the End date has passed and the document is not terminated. The date is the day the term rolled over (the End date of the term that ended). The End date itself is not changed, and Status stays Active.
- **"Manually renewed on <date>"** — the document was renewed by agreement. How this date is captured is planned for later (13); until then only auto-renewals show.
- **Blank** — it has not renewed.

### 2.7 Dates
- All dates read "D Mon YYYY". A missing date shows "—" in the list and a blank on the details page.

---

## 3. Where the Repository sits in the app

- The app frame (navigation, signed-in user, account menu) stays exactly as it is in the current app.
- **Repository** is added to the navigation as a new top-level item. Choosing it opens the list page.

### 3.1 Who can use it
Access follows the app's roles, defined in the roles section of the PRD:
- **Legal Admin, Legal Senior, Legal Junior** — see the Repository and can do everything in it.
- **Non-legal Admin, Senior, Junior** — do not see the Repository at all.

---

## 4. List page: layout

Top to bottom:

1. **Header row** — the page title "Repository" on the left, the "Upload" button on the right.
2. **Toolbar row** — on the left "All N", the five filter chips and, when any filter is on, "Clear filters". On the right "Group", the collapse/expand-all button (only when grouped) and the search box.
3. **Table** — a heading row, then one row per document (or group headers with their documents).

Messages and upload progress appear the same way as they do in the Intake section of the app (12.4).

---

## 5. List page: header and Upload menu

- **Title:** "Repository".
- **Upload** — the page's only primary button. It opens a menu:
  1. **"Upload Files"** — opens the computer's own file chooser (10.1).
  2. A section label **"Add from"**, then one item per connected source:
     - **"SharePoint"** (10.2)
     - **"Google Drive"** (10.2)
- SharePoint and Google Drive use the platform's **connections**. If a source is not connected yet, choosing it first asks the person to connect (10.2).

---

## 6. List page: toolbar

### 6.1 "All N"
- "All" followed by the number of documents the person can see.
- Clicking it clears all filters. It does not clear the search, the grouping or the sort.

### 6.2 Filter chips — how they work
Five chips, in this order: **Counterparty, Type, Status, End date, Source**.

The chips work the same way as the filters on the Intake list:

- Clicking a chip opens its menu under it.
- A menu closes when the person **clicks outside it**, presses **Escape**, clicks the chip again, or opens another chip.
- Each menu lists **only the values that exist in the Repository's documents**, each with the number of documents that have it. A value no document has is not offered.
- Ticking an option applies it at once; there is no Apply button. Unticking removes it.
- **Every chip is multi-select**, End date included. Several ticks in one chip mean OR; different chips, and the search, combine with AND.
- Once something is ticked the chip shows the chip name, a colon and the first value, plus " +N" for more: "Status: Active", "Type: MSA +1".
- **"Clear filters"** appears once anything is ticked and empties all five chips.
- The menus have no search box.

### 6.3 Counterparty
Every counterparty that appears on at least one document, A–Z, each with its count.

### 6.4 Type
Every type that appears on at least one document, A–Z, each with its count. Documents with no type found show under **"No document type found"**.

### 6.5 Status
The statuses that appear on at least one document (Active, Expired, Terminated), each with its icon and count.

### 6.6 End date
Fixed windows, each with its count, then a custom range. Today is the day the list is opened.

| Option | Meaning |
|---|---|
| In the next 90 days | From today up to and including 90 days from today |
| Later | More than 90 days from today |
| Already passed | Before today |
| No end date of its own | The document has no End date |
| Custom range… | Opens a calendar (6.7) |

Several windows can be ticked together, and together with a custom range.

### 6.7 End date — custom range
- "Custom range…" swaps the option list for a calendar inside the same menu.
- Previous month / Next month arrows and the month title; weekdays start on Monday; today is marked.
- First click picks the start, second click the end (if the second is earlier, they swap); a third click starts over. The days between are shaded.
- A line under the calendar reads "Pick a start date", then "<start> – pick an end", then "<start> – <end>".
- **Back** returns to the option list and drops the picks. **Apply** is off until both days are picked.
- Apply adds the range as a filter (replacing an earlier range). Both end days are included.
- The chip then reads, for example, "End date: 1 Dec 2026 – 31 Jan 2027". The "Custom range…" row shows the chosen range, and reopening it starts from that range.

### 6.8 Source
The sources that appear on at least one document (Clavia, Device upload, Google Drive, SharePoint), each with its icon and count.

### 6.9 Group
- A button on the right of the toolbar. It reads "Group" when off, "Group: Counterparty" or "Group: Type" when on.
- It opens a menu with **Counterparty** and **Type**. Picking one groups the table (section 8).
- The current choice has a **×** ("Remove grouping") that turns grouping off.
- One level of grouping only. Default: no grouping.

### 6.10 Collapse all / Expand all
- An icon button shown next to Group only while the table is grouped.
- If every group is open it collapses them all ("Collapse all"); if any group is collapsed it opens them all ("Expand all").

### 6.11 Search
- A box at the right of the toolbar with the placeholder "Search documents".
- It matches text in the **document name, counterparty or type**. Upper and lower case are treated the same.
- It runs the same way as the Intake search (section 9).
- **Escape** clears the text.
- Search combines with the filters (AND). "All N" and "Clear filters" do not clear it.

---

## 7. List page: the table

### 7.1 Columns
Left to right: **Name · Counterparty · Type · Status · End date · Source**, then a "⋯" actions button on each row.

### 7.2 Sorting
- Every column heading sorts. First click ascending, second descending, and back again. A sort cannot be switched off, only moved to another column.
- The sorted column shows an arrow for its direction.
- **Default order: newest first by Created on** (when the document entered the Repository). Created on is not a visible column.
- Empty values stay at the bottom both ways.

### 7.3 Row content

| Cell | What it shows |
|---|---|
| Name | A document icon, then the document's name |
| Counterparty | The legal entity's name, or blank |
| Type | The document type, or "No document type found" |
| Status | Status icon and word |
| End date | "D Mon YYYY", or "—" |
| Source | Source icon and name |
| ⋯ | Row actions |

- Text that does not fit is cut with "…" and the full text shows on hover.
- Nothing is edited in the list.

### 7.4 Opening a document
- Clicking anywhere on a row (except the ⋯ button) opens its details page. Enter on a focused row does the same.

### 7.5 Row actions (⋯)
1. **View details** — opens the details page.
2. **Download** — downloads the file (12.1).
3. (divider)
4. **Delete** — asks for confirmation first (12.2).

### 7.6 Documents still being processed
While a newly added document is still being read (checks, OCR, type matching, extraction):

- Its row sits at the top of the list.
- Its name is followed by an **"In process"** marker; the other cells stay blank.
- It cannot be opened yet: clicking it shows "<name> is still being imported. Details open when the import finishes."
- Download shows "<name> is still being imported."
- It is left out of the filter counts and of a group's ZIP download.

---

## 8. List page: grouped view

### 8.1 What changes
- The table shows **group header rows**, each followed by its documents, indented under it.
- The column being grouped by is hidden (grouped by Type → no Type column).
- Groups are ordered A–Z. Inside a group, rows follow the current sort.
- Groups with no matching documents are not shown.
- Filters, search and sorting keep working.
- Documents with no counterparty, or no type found, fall into a group of their own ("No counterparty" / "No document type found").

### 8.2 Group header row
- Shows a chevron, the group name, the number of documents in it, and a ⋯ button on the right.
- Screen readers hear the name and count, for example "Birch Labs, 1 document" or "Alpen Bank AG, 2 documents".
- **Clicking the header** collapses or opens the group. On the keyboard: Enter or Space toggles, ← collapses, → opens.
- **⋯ on a group** → **"Download ZIP"**: downloads every document in that group as one .zip file (12.1).

---

## 9. List page: behaviour shared with Intake

The list behaves the same as the Intake list in the app: how it loads and scrolls, how sorting refreshes the rows, what the page address keeps, when search runs, the loading and error states, and keyboard use. The Intake PRD is the reference.

Wording specific to the Repository:

- **Filters on, nothing matches:** "No documents match these filters" — "Take a filter off, or clear them all to see every document in this view." — with a "Clear filters" button.
- **Search, nothing matches:** "Nothing matches “<text>”" — "Try another word, or clear the search."

---

## 10. Adding documents

### 10.1 Upload Files (from this computer)
- "Upload Files" opens the computer's own file chooser straight away.
- **Accepted file types: PDF, DOC and DOCX.** Other types cannot be picked.
- One file or many at once (**bulk upload**). There is no limit on the number of files or the total size.
- Once files are chosen:
  1. A message confirms the upload has started: "Uploading N files. They show as In process until done."
  2. Upload progress shows (10.5).
  3. Each file gets an "In process" row at the top of the list (7.6).
  4. Each file goes through the checks in 10.4. Only files that pass are added.

### 10.2 Add from SharePoint or Google Drive
1. **Not connected yet:** choosing "SharePoint" or "Google Drive" first shows a short dialog asking the person to connect, using the platform's connection for that source (sign in with Microsoft / Google). Once connected, the connection is remembered.
2. **Pick files:** Clavia opens the source's **own native file picker** (Microsoft's picker for SharePoint, Google's picker for Google Drive). The person browses and selects there, the way that picker normally works.
3. **Folders and projects:** if the person selects a folder, every file inside it is considered, but **only fully signed, individual PDF, DOC or DOCX files are added**. Folders themselves, unsigned files and other file types are not.
4. **Confirm:** confirming in the picker starts the transfer. Cancelling closes the picker and adds nothing.
5. **The actual files are brought into Clavia.** Clavia copies each file in and stores it; it does not just link to it or index it. Later changes in SharePoint or Google Drive do not reach the Repository.
6. From here it works exactly like an upload: message, progress, "In process" rows and the checks in 10.4. Source is set to SharePoint or Google Drive.

### 10.3 Signed in Clavia
- When every signer has signed a document sent out from an Intake request through DocuSign, the signed document is added to the Repository automatically, with Source "Clavia".
- **Each signed DocuSign envelope is added exactly once.** If the completion event arrives twice, or is retried, no second copy is made.
- It goes through the same extraction as any other document.
- A document still waiting for signatures never appears.

### 10.4 Checks on every incoming file
Every file from an upload, SharePoint or Google Drive goes through these checks before it is added. A file that fails is **not added**, and the person sees why.

**1. Signed by all necessary parties**
- The system confirms the document is signed by **every party that needs to sign it**, using whatever works best: e-signature evidence (for example a DocuSign or Adobe Sign certificate, digital signatures in a PDF), OCR, and AI that reads text and images (LLM / VLM) to find filled signature blocks for each party.
- Any anomaly (a party's signature missing, an empty signature block, an unsigned draft) → the file is **not added**. Message: "<file name> was not added: it is not signed by all parties."

**2. Duplicates are allowed, and named apart**
- A file counts as a duplicate when its **name, counterparty and type are all the same** as a document already in the Repository.
- A duplicate is **still added**. Its name gets a number, the way a computer names repeated downloads: "Name", "Name (1)", "Name (2)", and so on.
- If any of the three differs, it is simply added under its own name.

**3. A readable PDF, DOC or DOCX**
- A file that cannot be opened or read is not added. Message: "<file name> could not be read."

### 10.5 Upload progress
- Shown the same way as progress is shown in the Intake section of the app (see the Intake PRD).
- **Title:** "Uploading N files".
- An overall progress bar, then a line per file with its state: In process → Added, or Not added with the reason ("Not signed by all parties", "Could not be read").
- The steps it moves through: "Reading files", "Recognising text in scans", "Checking signatures", "Checking for duplicates", "Matching type and counterparty", "Extracting fields".
- When everything is done the progress shows the result ("12 added · 2 not added") and a message reads "Upload finished. Documents are ready in the repository." 

---

## 11. Details page

### 11.1 Opening and closing
- Opens from a row click, Enter on a row, or ⋯ → View details.
- It replaces the list in the main area; the navigation stays.
- Back to the list: **"← Repository"** at the top left, **×** ("Close document") at the top right of the document pane, or the **Escape** key. The list comes back exactly as it was (filters, search, grouping, sort).
- If a menu, an editor, a calendar or a dialog is open, Escape closes that first; the next Escape goes back to the list.

### 11.2 Layout
Two panes side by side:
- **Left — details:** the document's fields.
- **Right — document:** the document itself (11.8).
- A divider between them can be **dragged** to give either side more room (the details pane stays between 25% and 75% of the width). **Double-clicking** it resets the split. With the keyboard: ← / → move it, Home and End go to the limits. It has no tooltip.

### 11.3 Left pane, top to bottom
1. **"← Repository"** — back to the list.
2. **Title** — the document's name.
3. **Subtitle** — "<Counterparty> · <Status>".
4. **"Document Fields"** — the fixed fields (11.4).
5. **"Custom Fields"** — the values extracted from this document (11.5).

Each field is one line: label on the left, value on the right.

### 11.4 Document Fields — always these nine, in this order

| # | Field | Who can edit (Legal roles) | How it shows and edits |
|---|---|---|---|
| 1 | Counterparty | All | Dropdown of the company-wide list of counterparties, not only those found in documents. Blank if none was found. |
| 2 | Type | All | Dropdown of the types the company has templates for. Shows "No document type found" if none matched. |
| 3 | Status | All | A dropdown with two choices: the status the system works out (Active or Expired) and **Terminated**. Picking Terminated ends the document today; picking the other choice undoes it. Expired and Active stay worked out by the system. A terminated document shows "Terminated · <date>". |
| 4 | End date | All | A calendar to set or change it. Blank if not found in the document. Never moved forward automatically. |
| 5 | Renewal | All | Dropdown: Auto, Manual, None. Blank if not found. "Follows the main agreement" when the document has no End date of its own. |
| 6 | Signed date | Nobody | Read-only. Blank if not found. |
| 7 | Last renewal | Nobody | Read-only: "Auto-renewed on <date>", "Manually renewed on <date>", or blank (2.6). |
| 8 | Last updated | Nobody | Read-only. Moves to today whenever any field on the document changes. |
| 9 | Source | Nobody | Read-only: SharePoint, Google Drive, Clavia or Device upload. |

**How a dropdown works:** the value is a button with a chevron. Clicking opens a list under it with the current value ticked. Picking another value closes the list, saves at once and shows "<Field> set to <value> by <person>." Picking the current value just closes it. Escape or a click outside closes it without a change.

**How the End date calendar works:** same as the date editor in 11.6. Picking a day saves at once and shows "End date set to <date> by <person>."

### 11.5 Custom Fields
- There is **no fixed list** of custom fields. When a document arrives, an **AI automation** reads it with legal knowledge and decides which key-value pairs are important, pulls them out, and decides each value's kind (text or date). Examples of what it may find: term, notice period, contract value, payment terms, liability cap, governing law. What it finds depends on the document.
- **Only pairs with a value are shown.** Nothing is shown blank.
- Each key appears **once**, and never repeats a Document Field (no second "Counterparty" or "End date" under Custom Fields).
- They are ordered the way they appear in the document.
- Values can be edited (11.6). In this version people cannot add or remove custom fields.
- Later, a settings screen will decide which custom fields (and maybe which document fields) apply to each type of document, so only the relevant ones show.

### 11.6 Editing a custom field value
- **Text value:** the value is shown as a small button. Clicking opens a box under it with the current value in a text input, a "Cancel" link and a "Save" button. Save is off until the text has changed and is not empty. Enter or Save keeps it and shows "<Field> updated."; Escape, Cancel or a click outside drops the change.
- **Date value:** clicking opens a small calendar on the month of the current date, with Previous month / Next month, weekdays Monday first, the current date marked, and a "Today" link. Picking a day saves at once and shows "<Field> set to <date>." Escape closes it without a change.
- Only one editor is open at a time.
- Every save moves Last updated to today.

### 11.7 Where a value comes from (highlight)
- Clicking a custom field highlights, in the document on the right, the passage the value was read from, and scrolls it into view.
- The highlight stays until another custom field is clicked or the page is left.
- Document Fields do not highlight anything.
- There is no hint line under the document.

### 11.8 Right pane: the document
**Header**
- **The document's name with a chevron** — opens a switcher with a "Search documents" box and a scrolling list of **every** document in the Repository (name, then "<Counterparty> · <Type>"); the search narrows it. Picking one opens that document's details page in place. "No documents match." when the search finds nothing.
- **Download** — downloads the file (12.1).
- **×** — back to the list.

**Body**
- Shows the **actual signed file exactly as it is**: every page, font, size, alignment, signature and stamp as in the original. Scanned files show as the scanned images.
- It is **read-only**: nothing in it can be edited.
- It scrolls vertically.

---

## 12. Download, Delete, messages

### 12.1 Download
- **One document** (row ⋯ → Download, or Download on the details page): downloads the file **in the format it was stored in: PDF, DOC or DOCX**. Message: "Downloading <name>.pdf" (or .doc / .docx).
- **A whole group** (group ⋯ → Download ZIP): downloads every document in that group as one .zip file. The group is the group header's value, so the message names it: "Downloading 2 documents from Alpen Bank AG as one .zip file" or "Downloading 10 documents from MSA as one .zip file".
- If every document in a group is still "In process", there is nothing ready to download yet and the message is "Nothing to download yet."

### 12.2 Delete
- From the row ⋯ menu only.
- A confirmation dialog:
  - **Title:** "Delete “<document name>”?"
  - **Text:** "It is removed from the repository for everyone."
  - **Buttons:** "Cancel" and "Delete" (shown as a dangerous action).
- **Delete** removes the row and shows "<name> deleted." with **Undo**. Undo, while the message is on screen, puts the document back.
- **Cancel** closes the dialog and changes nothing.
- Any Legal role can delete (3.1).

### 12.3 Last updated
- Every edit on the details page moves **Last updated** to today.
- A history of changes is planned for later (13).

### 12.4 Messages
- After an action a short message confirms what happened. Messages and progress appear **the same way as they do in the Intake section of the app**: same component, position and timing (see the Intake PRD).
- Only Delete offers **Undo**.

| When | Message |
|---|---|
| Download one document | "Downloading <name>.pdf" (or .doc / .docx) |
| Download a group | "Downloading N documents from <group> as one .zip file" |
| Group has nothing ready | "Nothing to download yet." |
| Upload starts | "Uploading N files. They show as In process until done." |
| Upload finishes | "Upload finished. Documents are ready in the repository." |
| File not signed by all parties | "<file name> was not added: it is not signed by all parties." |
| Unreadable file | "<file name> could not be read." |
| Open a document still in process | "<name> is still being imported. Details open when the import finishes." |
| Download a document still in process | "<name> is still being imported." |
| Document field changed | "<Field> set to <value> by <person>." |
| Custom text value saved | "<Field> updated." |
| Custom date value changed | "<Field> set to <date>." |
| Document deleted | "<name> deleted." + Undo |

---

## 13. Planned for later

Not in this version, but expected:

- **Change history** on each document: who changed what, from what, to what, when.
- **Related documents:** linking amendments, order forms and notices to their main agreement.
- **Cancelled auto-renewals detected automatically**, once a notice can be linked to its agreement.
- **Terminate from the row ⋯ menu.**
- **A settings screen** that decides which custom fields (and maybe document fields) apply to each document type.
- **Ongoing sync** from SharePoint or Google Drive.
- **Manual renewals** recorded on the agreement ("Manually renewed on <date>"), and correcting an assumed auto-renewal that was in fact cancelled.
- **Image scans** (JPG, PNG, TIFF) as accepted upload types.
- **Counterparty grouping in settings:** a settings screen where related legal entities can be grouped under one parent (for example a company and its subsidiaries), so filtering and grouping by counterparty can roll them up.

---

## Answers in chat, 2026-11-12 (Hitansh Chandra, for the PM team)

Each answer is the person's choice or words, as given.

- Today's Vault and the Repository: "Replace Vault with Repository"
- Who confirms the rules this description states: "Me, for the PM team"
- Should Repository be in the menu now (LB-573 hid Vault for this phase): "Yes, add it now"
- A document with no End date of its own, while linking to a main agreement is planned for later: "If not found - the end date and renewal would appear blank, they would never appear as 'Follows the main agreement'. A person can still set Terminated or an End date by hand."

## More answers in chat, 2026-11-12 (Hitansh Chandra, for the PM team)

Each answer is the person's words, as given, under the question it answers.

- Is a deleted document gone for good once the Undo message disappears? "Yes"
- How does a computer upload with no e-signature evidence pass the signature check, and who can override a wrong "not signed"? "It wont pass and wont get uploaded, without e-signatures or signatures we wont allow the to sit in Repository, and so no override option appears"
- What is kept of a file that wasn't added? "Nothing, we just show in eveidence, that x,y,z files were not uploaeded veciase not signed etc"
- Can "Terminated" be undone, and what does that do to Last updated? "Yes, it should update to the latest timestamp"
- Where are the files stored, and for how long? "Where - ask dev team, lets keep it 7 years long after expiry for now (might change later or can be configurable)"

## Plan check in chat, 2026-11-12 (Hitansh Chandra, for the PM team)

- Are the things and actions complete (the 7-year rule needs something that erases a document): "Yes, plus a retention erase"
- Depth of the four Repository features (list, adding documents, details page, download and delete): "Full for all four"
- The Atlas Area for this part: "Rename to 'Repository'"
- Does this part own the company-wide counterparty list: "No, leave it unwritten"
- What the company-wide counterparty list is (the details page's Counterparty dropdown): "For now make the list with the Counterparty names present across documents in Repository, playbook and Intake section documents, requests etc"
- Counterparty names that nearly match an existing one: "First try to match, if you find an approximate match then don't create a new one"
- A person typing a counterparty name that is not in the list: "Also if user edits and writes a new name then add that in the list"

## Question cards in chat, 2026-11-12 (Hitansh Chandra, for the PM team)

Each line is the question, then the answer exactly as the card sent it.

- When do the 7 years start for a document that never expires (auto-renewing, no End date, or Terminated)? "Terminated: 7 years from termination; auto or no End date: kept while Active, 7 years start once it expires or is terminated"
- What counts as an approximate counterparty match (ignore case, punctuation, spaces and endings like Ltd/Inc; or also small spelling differences)? "Both"
- A counterparty name used only by deleted or erased records: does it drop out of the list? "No, it stays"
- Does the counterparty list show names from Intake requests the person cannot open? "Yes, names only, never which request uses one"
- Does the details-page document switcher list In process documents? "No, only added documents"
- A document's Name: the file name or the title read from the document? "File name without its extension; a Clavia document takes its request document's name"
- Upload progress shape: "One working card for the batch with six steps and a line per file; Close hides it, imports go on; In process rows stay"
- In process rows: who sees them, and where do they sit while a filter, search or grouping is on? "Only the uploader sees them, always at the top"
- Two duplicates in one batch: which gets "(1)"? "The one that finishes first is 'Name', the next 'Name (1)'"
- "Auto-renewed on <date>" after several roll-overs: which date? "The latest anniversary of the End date before today"
- Is the type matcher's confidence score stored? "No"
- Group Download ZIP: what is included? "The group's documents shown now (filters and search on), without In process ones"
- The switcher lists every document: how much does it load? "25 at a time as it scrolls, search on the server"
- Route, old Vault links and the menu position: "/repository; /vault and /vault/:id open the Repository list; the item sits after Intake, where Vault was"
- Vault had Ask Clavia on a vault and a file. Does it go? "It goes with the Vault"
- Two Legal users change one document at the same time: "Second save is refused and the page reloads the document, as elsewhere in the app"
- When the 7-year retention erase removes a document, what record says it happened? "Nothing shows the record ever existed, note it we can solve it later"
- What is a document's Type? "For Template we would have seven hard coded for now, Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal. (NDA: Non-Disclosure Agreement, MSA: Master Services Agreement, DPA: Data Processing Agreement, SOW: Statement of Work). So while extracting or trying to figure out the document type the agent should act as a legal mind and try to identify if documents is one of these, otherwise just mention 'Other'. Later we will handle this via settings."
- Whose SharePoint or Google Drive connection is used when someone adds files? "One company connection"
- When a DocuSign envelope is fully signed, what lands in the Repository? "One per document, unlinked"
- A document the agent cannot place with confidence, now that Type is the seven types plus Other: "It becomes 'Other'"
- With one company connection to SharePoint and Google Drive, who connects it the first time, and whose files can people pick from? "This would be handled by us from the platform"
- A counterparty name stays in the list after its last document is deleted, so the list must be stored: "Store names only"
- Where the stored counterparty list shows: "This list wont appear anywhere, it would just be in the dropdown of fields"
- Should Intake's own Counterparty field offer the stored list too? "No"

## Question cards in chat, round 2, 2026-11-12 (Hitansh Chandra, for the PM team)

Each line is the question, then the answer exactly as the card sent it.

- How small a spelling difference still counts as the same counterparty (up to 2 letters for names of 8 or more letters, most used wins; or up to 1 letter at any length), and which wins when two match? "Both options along with fuzzy match"
- Someone empties the Counterparty field and confirms: "Not allowed: Save stays off until a name is entered"
- On the End date itself (Renewal not Auto), is the document still Active? "Yes: Expired from the day after"
- When a document turns Expired or auto-renews just because a date passed, does Last updated move? "No: only a person's edit moves Last updated"
- "Today" for the End date filter and calendars, whose date? "The person's own date in their browser"

## Question cards in chat, round 3, 2026-11-13 (Hitansh Chandra, for the PM team)

Each line is the question, then the answer exactly as the card sent it.

- A counterparty can be a person (a sole trader); their name stays in the list for good, with no way to remove it. OK? "Yes, keep it like any other name, as Intake already does"
- The checks send signed contracts to OCR and AI services. Which service, and may it keep anything? "Ask the dev team, how this should be solved"
- A DocuSign-signed document: is the signing certificate kept with the file? "Without the certificate: DocuSign's signed copy only"
- The spelling rule (up to 1 letter apart at any length, up to 2 letters for names of 8 or more letters, plus fuzzy matching; most used wins): "Yes, that is the rule"
- A counterparty name with spaces at its start or end, or only spaces: "Trim both ends before matching; only spaces counts as blank and adds nothing"
- A counterparty on an Intake draft that is never submitted: does it join the list? "Only once the request is submitted"
- A numbered duplicate: if a copy is later edited or deleted, do names change, and what number does the next copy get? "No name ever changes after the add; a new copy takes the lowest free number"
- The deleted message (with Undo) is still showing and the person leaves the page, opens a document, or closes the browser: "The document is deleted and that message also disappears"
- Someone has a document open while another person deletes it (or the erase removes it), then saves, downloads or deletes: "Refused with 'This document was deleted.'; the page shows it as deleted with the way back"
- Delete on an In process row: "Refused with '<name> is still being imported.', as Download is"
- Keep "Nothing to download yet." for a group emptied by deletes while the list was open? "Yes: it shows when none of the group's documents is left when the .zip is built"
- Download ZIP names: "<group>.zip; each file named after its document; a second file of one name gets (1) before the extension"
- A custom text value with spaces at its ends, or only spaces: "Trim both ends first; only spaces counts as empty and Save stays off"
- Saving a custom field after someone else deleted the document: "The save is refused, nothing is written, and the page shows the document as deleted"
- A picked SharePoint or Drive file cannot be copied in: "Not added, Could not be read; the other files go on"
- Someone leaves or reloads the page while their files are still being sent: "The browser warns first; files already sent go on; files not yet sent are dropped"
- How long do short messages stay on screen, including deleted with Undo? "5-7 seconds"
- An edit that makes a document past its 7 years, so the nightly erase removes it that night (for example a mistyped End date): "Warn before saving"
- Someone uploads an old agreement that ended more than 7 years ago, so the nightly erase would remove it that same night: "Warn and if user still does it, delete it the next day (basically 24 hours, show the warnong accordingly)"
- Terminating a document that is already past its 7 years would start its 7 years again from today. Is that OK? "No, keep the original clock"

## Question cards in chat, round 4, 2026-11-13 (Hitansh Chandra, for the PM team)

Each line is the question, then the answer exactly as the card sent it.

- The End date filter's first window is 'In the next 90 days'. Is 90 days right? "Yes, 90 days"
- When an edit makes a document due for erasing and the person confirms the warning, when is it erased? "24 hours, like uploads"
- An uploaded file is already past its 7 years. When does the warning show? "After adding"
- Uploading a single file: what does the start message say? "'Uploading 1 file…'"
- A file the person uploaded is added but no longer matches the filter their list shows. What happens to its row? "Disappears at once"
- Someone types a counterparty name that nearly matches an existing one. What happens? "When user is typing the relevant search option from the list dropdown appear, then user can click if they find the relevant OR press enter / click outside the box to save the value (if exact match in this cas then dont create new duplicate, if approx match then create a new)"
- Can a Legal user clear an End date they set by mistake? "Yes, a Clear link"
- Using the keyboard: when someone opens a menu or calendar with the keyboard, how do they move and choose? "Standard keys"
- Messages stay 5-7 seconds: Repository only, or the whole app? "Copy the same behaviour as intake"
- Terminating does not restart the clock: when does that apply (an MSA ends 1 Jan 2026, not renewed, marked Terminated on 1 Mar 2026)? "Any expired document"
- An auto-renewing agreement (End date 2016) is switched to Renewal None today. When do its 7 years start? "From today"
- Fuzzy counterparty matching: how close is fuzzy, and what does most used count? "Dev team decides the score"
- After someone edits a custom field's value, what does clicking that field highlight in the document? "If the value does not change by much then we can show in the highlighted passage, basically more or less the same, but if it changes a lot then don't highlight. We would be tracking these field edits using the activity feature being built later"
- The Today link under a date field's calendar: is today's date saved at once? "Clicking 'Today' only scrolls the calendar to this month. They still click a day to save., but make sure this calendar picker and all is same as it is for the intake fields"
- Someone clicks the date a field already holds: is that an edit? "No, nothing happens"
- A DocuSign document arrives by itself: who sees its In process row? "No one"
- A picked SharePoint or Google Drive folder: what does the progress card show for sub-folders and files that are not PDF, DOC or DOCX? "Just say uploading x files (and show warning remaining files skipped as they were not pdf, doc, docx) (x are the relevant files)"
- Someone starts a second upload while their first is still being checked: "Its own card"
- A DocuSign-signed document was deleted from the Repository, then DocuSign reports it signed again. Is it added again? "I leave this for the devs to solve. In intake what we do is basically, continuously fetch the status of the documents / envelope sent for signature and if it says signed then we update in the intake, here in repository we need to do the same, but ensure that on mutliple fetching we dont upload duplicated and also solve this delete use case where once deleted we should not again fetch it again"
- An Intake request (or its document) is deleted after it went out for signature, then everyone signs. Does it still land? "Please redirect this to the dev team, it should not be fetched ideally"
- A DocuSign-signed document: does it still go through the signature check? "No need as we are fetching the status and then uploading"
- Expected load and cost for the Repository list, adding files, the details page, and download and delete: "Dev team"
- Switching Renewal from Auto to Manual: does that also start the 7 years that day, as Auto to None does? "Yes, same as None"
- Intake's date picker saves today when Today is clicked, while the earlier answer said Today only scrolls. Which wins? "Match Intake exactly"
- A typed counterparty adds nothing only on an exact match. Does exact ignore capitals and extra spaces? "Ignore case and spaces"
- Playbooks and Intake documents have no Counterparty field yet, so for now the counterparty list reads Repository documents and Intake requests only. Is that OK? "Yes, for now"
- A typed name is an exact match of a stored name once case and spaces are ignored: what does the document's Counterparty show? "The stored 'Acme Corp'"
- An auto-renewing NDA switched to Renewal None in 2026, then given an End date in 2030: when do its 7 years start? "From the new expiry"
- Does each Repository document have its own web address that can be shared and opened later? "Dev Team"
- When someone presses Delete and the deleted message with Undo shows, when is the document actually removed? "Dev Team"

## Answers in chat, 2026-11-13 (Hitansh Chandra, for the PM team)

- The Counterparty dropdown lists the stored names A to Z, as the Counterparty chip does: "This is correct"
- Custom fields: one row each, or a list inside the document? "As per the design prototype"
- Which design prototype? "That prototype is yet to be pushed, you can have a look at it once pushed"
- The Repository design prototype is pushed (prototype/src/repository-data.js, PR #553): "Its pushed, checked once"
