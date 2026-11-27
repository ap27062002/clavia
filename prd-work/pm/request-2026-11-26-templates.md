---
who: Hitansh Chandra
date: 2026-11-26
---

Hitansh Chandra's feature description, 26 Nov 2026, word for word (the file ~/clavia-templates-feature-description.md, sent with "I have uploaded the md file for feature description and this is the vercel link which has the design for templates: https://clavia-ten.vercel.app/#templates. So while pushing the PRD, refer to the prototype as well which would help understand the feature better. Also upload the template prototype in the respective folder. Ask me all questions you have."):

# Clavia CLM — Templates feature: full description

---

## Contents

**Part A — The feature**
1. What Templates is
2. Core concepts and rules
3. Where Templates sits, and who can do what
4. List page: layout
5. List page: header and New Template
6. List page: toolbar (status view, filters, Group By, Columns, search)
7. List page: the table
8. List page: behaviour shared with Intake
9. Template page
10. Publish, archive, restore, delete, clone, share
11. Open in Word and Download
12. Use Template
13. Templates in Intake and the Repository
14. Messages
15. Planned for later

**Part B — How Clavia behaves**
B1. Rules that hold in every flow · B2. How Clavia thinks before it drafts · B3. The question card and every kind of card · B4. Working steps, replies, cards and suggestions · B5. What becomes a field · B6. How Clavia sets a template's details · B7. Describe a template · B8. Upload templates · B9. Extract from signed contracts · B10. Edit with Chat · B11. Messages

---

# Part A — The feature

## 1. What Templates is

- Templates is where the legal team keeps the company's **own standard paper**: the approved wording of each kind of contract, with the details that change from deal to deal left as named **blanks** (fields), such as [Counterparty] or [Effective date].
- A published template is what new documents are drafted from: in **Intake** (the request form, Slack, Teams and Submit with AI) and with **Use Template**.
- It has two screens:
  1. **The list** — every template the person can see, with a status view, filters, grouping, columns, sorting and search.
  2. **The template page** — one template: its wording in the middle, its fields, details and activity on the left, comments and suggested changes on the right.
- Templates are made in three ways, each with Clavia: **Describe a template**, **Upload templates**, **Extract from signed contracts** (Part B). They are changed by typing in Clavia, in Word, or by asking Clavia (**Edit with Chat**). Before drafting, Clavia researches (the company's templates and signed contracts, the files given, the law and market samples, as the person chooses), shows its plan in the chat, and asks every open point; nothing is assumed and nothing is made up (B2).
- Templates do **not** use playbooks in any way.
- The list's look and behaviour follow the Intake list, so the pages feel like one app (section 8).

---

## 2. Core concepts and rules

### 2.1 A template
| Item | What it is | In the list | On the template page | Set by |
|---|---|---|---|---|
| Name | The template's title | Yes (first column) | Header and the title in the document | The creator, Clavia, or anyone who can edit |
| Status | Draft, Published or Archived (2.4) | Yes | Details | Actions and the status menus (2.4) |
| Version | The published version number, and the draft being worked on (2.5) | Yes ("v4") | Details ("v5 · v4 published") | Publish |
| Owner | The person who made it. **It never changes.** | Yes | Details, read only | System |
| Type | The contract type, from the company's list in Settings (2.3) | Column you can add | Details | Clavia when made; changed in Details |
| Language | The language the template is written in | Column you can add | Details | Clavia when made; changed in Details |
| Jurisdiction | The law it is written for | Column you can add | Details | Clavia when made; changed in Details |
| Placeholder Style | How blanks look in the wording (2.6) | No | Under the Fields list | Clavia when made; changed under Fields |
| Fields | The named blanks (2.2) | Column you can add (count) | Fields tab | Typing, Clavia, the blanks card |
| Drafts made | How many documents were drafted from it | Column you can add | Activity lines | System |
| Created | When it was made | No | Details | System |
| Last updated | When its wording, fields or details last changed. **Using it does not change this.** | Yes | Details | System |
| Description | One line about what it is for | No | No (searched in the list) | Clavia when made |

### 2.2 Fields (blanks)
- A field is a named blank. In the wording it shows as a **placeholder** in the template's placeholder style: [Counterparty].
- One field can appear in many places; filling it once fills every place.
- Kept simple, as in the design: a field has a **name** and, when Clavia makes it, an **example value** shown as a hint when someone fills the template in ("e.g. Northwind Ltd"). There is no field type, required flag or default.
- Fields are added by:
  - typing the name in brackets in the wording ([Notice address]) — square brackets always work, plus the template's own style; parentheses never do, since legal wording is full of them;
  - the field list that opens when typing `[`, `{`, `{{` or `«` (pick an existing field, or "Create “<words>”");
  - Clavia (Part B) and the blanks card.
- An empty field stays in a drafted document as its name in brackets, for someone to fill by hand.

### 2.3 Contract type
- The types are the company's **contract types, defined in Settings**. The Repository picks from the same list. Until Settings manages them, the list is the seven the Repository uses — Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal — plus **Other**.
- Several published templates can share a type (a Vendor MSA and a SaaS MSA are both MSAs). Each is its own row and each is offered in Intake.

### 2.4 Status
Three statuses in this version:

| Status | Means | Offered in Intake and Use Template | Wording can change |
|---|---|---|---|
| **Draft** | Being written; never published, or brought back from the archive | No | Yes |
| **Published** | Its published version is what new documents are drafted from. Changes made after publishing wait in the draft until the next Publish (2.5) | Yes (the published version) | Yes, in the draft |
| **Archived** | Kept for the record, offered to no one | No | No — read only |

- **In Approval** is not shown in this version. It comes with the approval flow in Settings (section 15).
- There is **no Unpublish**: to take a template out of use, archive it.

**Status changes** are made with actions (Publish, Archive, Restore) and also from the list's **Status cell** and the **Status** row in Details — but only the changes that make sense. By the owner or a Legal Admin only.

| From → To | Allowed | If not, the message |
|---|---|---|
| Draft → Published | No — use Publish, which makes the version | "Use Publish to publish this template." |
| Draft → Archived | Yes | |
| Published → Archived | Yes | |
| Published → Draft | No | "Archive it, then restore it as a draft." |
| Archived → Draft | Yes (Restore) | |
| Archived → Published | No | "Restore it to a draft first." |

### 2.5 Versions (the Playbook way)
- Everything — typing in Clavia, edits in Word, changes asked of Clavia, accepted suggestions — goes into the template's **draft**. Nothing of that makes a version.
- **Publish** makes the next version (v1, v2…) from the draft and puts it in use.
- A new template's draft is **v1**. After v1 is published, the first change starts **v2** as unpublished changes.
- Intake and Use Template always use the **last published version**, never unpublished changes.
- Every published version is kept and can be opened read only (9.10). **Restore this version** writes an old version's wording and fields back into the draft; it publishes nothing.
- There is no compare between versions.

### 2.6 Placeholder Style
Five styles, chosen under the Fields list; the choice restyles every placeholder in the template, in Word files and in documents drafted from it.

| Style | Looks like |
|---|---|
| Square brackets (default) | [Counterparty] |
| Parentheses | (Counterparty) |
| Curly braces | {Counterparty} |
| Double braces | {{Counterparty}} |
| Merge fields | «Counterparty» |

### 2.7 Names
- Two **published** templates may not share a name (compared ignoring case and spaces at the ends). A draft may hold any name; the check is made at Publish.
- When Clavia names a new template and the name is taken, it adds a number: "Mutual NDA (2)".

### 2.8 Dates
- In the list: "Today, 14:05", "Yesterday, 09:10", "24 Sep", with the year when it is not this year.
- On the template page: "D Mon YYYY".

---

## 3. Where Templates sits, and who can do what

### 3.1 In the app
- The app frame (navigation, signed-in user, account menu) stays as it is.
- **Templates** is a top-level navigation item, between Playbooks and Intake, shown to **everyone** signed in. (The PRD today hides Templates this phase; that rule is lifted.)

### 3.2 Roles
| Action | Who |
|---|---|
| See the Templates page | Everyone. Legal roles see every template they may see; Non-legal people see every published template plus the drafts shared with them |
| See a **draft** | The owner, Legal Admins, and the people it is shared with (Editors and Commenters, 3.3) |
| See a **published** template | Everyone; everyone can use it in Intake |
| Create (New Template, any way) | Any Legal role (Legal Admin, Senior, Junior). Non-legal people are not offered New Template |
| Change the wording, fields and details directly | The owner and Legal Admins |
| Suggest changes (they wait for the owner or a Legal Admin) | Editors (3.3, 9.9) |
| Comment | The owner, Legal Admins, Editors and Commenters (in Clavia only) |
| Delete a comment thread | Its author, the owner or a Legal Admin |
| Share | List Share: the owner or a Legal Admin. Chat share: the owner, a chat Admin or a Legal Admin |
| Publish | The owner or a Legal Admin |
| Archive, Restore, Delete | The owner or a Legal Admin |
| Restore an older version into the draft | The owner or a Legal Admin |
| Clone | Any Legal role; someone who is not the owner copies the published version |
| Open in Word | The owner and Legal Admins (Editing), Editors (Reviewing). Not Commenters |
| Download | Everyone who can see it: the owner, Legal Admins and Editors get the draft; everyone else the published version |
| Use Template | Everyone who can see a published template |
| Change the owner | No one — the owner never changes |

Every control is shown only to the people who may use it; the server checks every action.

### 3.3 Sharing
- **Share** opens the Share dialog (from the list row's ⋯ and the template page header), same as Playbook's, with **Copy link**.
- People are added by name, anyone in the company, Legal or Non-legal, with a role:
  - **Editor** — suggests changes (in Clavia and in Word) and comments.
  - **Commenter** — reads the draft and comments, in Clavia only.
- **List Share and chat share are one list.** Someone added as Admin or Contributor on the template's chat appears in list Share as **Editor**; someone added as Editor in list Share appears in the chat as **Contributor**; **Commenter** is the same in both.
- The owner is always listed first and cannot be removed. Removing someone takes their access away at once.
- Published templates are visible to everyone whatever the sharing; sharing decides who sees and works on the **draft**.

---

## 4. List page: layout

Top to bottom:
1. **Header row** — the title "Templates" on the left, **New Template** on the right (Legal roles only).
2. **Toolbar row** — on the left the status view, the Type, Owner and Language filters, any added filters, **+ Add**, and **Clear filters** once anything is chosen; on the right **Group By**, **Columns** and **Search**.
3. **Table** — a heading row, then one row per template (or group headings with their templates).

---

## 5. List page: header and New Template

- **Title:** "Templates".
- **New Template** — the page's only primary button, for Legal roles. It opens a menu of three ways:
  | Way | Line under it |
  |---|---|
  | **Describe a template** | AI drafts the template from your description. |
  | **Upload templates** | Upload one or more of your existing templates. |
  | **Extract from signed contracts** | AI builds a template from one or more signed contracts. |
- Dragging files onto the list opens Upload templates with them.
- What happens next is Part B (B7, B8, B9).

---

## 6. List page: toolbar

### 6.1 Status view
- A single-choice menu: **All Status** (default), **Draft**, **Published**, **Archived**, each with its mark and a count. A search box sits at the top of the menu.
- The button reads the chosen view ("Published").
- All Status shows every template the person may see, archived ones included.

### 6.2 Type, Owner and Language filters
- Each opens a menu under it with a search box, then the values that exist on the templates the person can see, each with the number of templates that have it (as the Repository). A value no template has is not offered.
- **Multi-select.** Ticking applies at once; several ticks in one filter mean OR; different filters, the status view and the search combine with AND.
- Owner lists the signed-in person first, as "<Name> (You)"; Language lists English first; the rest A–Z.
- Once something is ticked the filter reads "Type: MSA" or "Type: MSA +1", and the menu shows "N selected · Clear".
- A menu closes on a click outside, Escape, a second click on the filter, or another filter opening.

### 6.3 + Add
- Offers the filters not yet on the bar: **Jurisdiction** and **Last updated**. Picking one adds it to the bar and opens it; closing it with nothing chosen takes it off again.
- **Jurisdiction**: multi-select, with flags, values in use, with counts.
- **Last updated**: This week · This month · Past 3 months · Older · **Custom range…** (a calendar in the menu, Monday first: first click the start, second the end, "Pick a start date" → "<start> – pick an end" → "<start> – <end>", **Back** and **Apply**; Apply off until both ends are picked). A range reads "3–17 Nov".

### 6.4 Clear filters
- Appears once any filter is set; empties every filter. It keeps the status view, search, grouping and sort.

### 6.5 Group By
- An icon button; menu: **No grouping**, **Status**, **Type**, **Owner**, **Language**, **Jurisdiction**. One level only. Default: no grouping.
- Grouped, the table shows a heading per value with its mark, name ("None" when empty) and count; clicking a heading folds or opens it. Status groups follow Draft, Published, Archived; Language puts English first; the rest A–Z.

### 6.6 Columns
- Default columns, in order: **Name** (always first, cannot be hidden) · **Status** · **Version** · **Owner** · **Last updated**.
- Can be added: **Type**, **Jurisdiction**, **Language**, **Fields** (count), **Drafts made**.
- The Columns menu lists shown columns (drag to reorder; × to hide), then "Add a column" with the hidden ones, and **Reset to default** once changed. The choice is kept for the person.

### 6.7 Search
- A glass that opens a box "Search templates".
- Matches the template's **name, type, owner, description and language**, upper and lower case the same. It runs as Intake's search does (section 8).
- Escape clears it. Search combines with the filters (AND); Clear filters does not clear it.

---

## 7. List page: the table

### 7.1 Cells
| Column | Shows |
|---|---|
| Name | A template icon and the name |
| Status | The status mark and word. For the owner and Legal Admins it is a button that opens the allowed status changes (2.4) |
| Version | "v4" — the published version, or "v1" for a template never published |
| Owner | Face and name |
| Last updated | "Today, 14:05" / "24 Sep" |
| Type, Jurisdiction, Language | The value (Jurisdiction with its flag) |
| Fields | How many fields |
| Drafts made | How many documents were drafted from it |

Text that does not fit is cut with "…" and shows in full on hover. A template just made (by Clavia, Clone or an Undo) is highlighted once.

### 7.2 Sorting
- **Default: Last updated, newest first.**
- Every column heading sorts; first click A→Z (newest first for dates, largest first for numbers), second click reverses. Status sorts Draft, Published, Archived.

### 7.3 Opening a template
- Clicking a row (not its ⋯ or Status button) or Enter on a focused row opens the template page.

### 7.4 Row actions (⋯)
Each item shows only to the people who may use it:
1. **Use Template** — Published templates only (section 12).
2. **Open**
3. **Share** — the owner or a Legal Admin (3.3).
4. **Clone** — Legal roles (10.5).
5. **Download** (section 11).
6. (divider)
7. **Archive** or **Restore** — the owner or a Legal Admin.
8. **Delete** — the owner or a Legal Admin; asks first (10.4).

---

## 8. List page: behaviour shared with Intake

The list behaves as the Intake list: how it loads and scrolls, what the page address keeps, when search runs, how sorting refreshes rows, and the loading and error states. The Intake PRD is the reference.

Wording specific to Templates:
- **No templates at all:** "No templates yet." — with New Template for Legal roles.
- **A status view with nothing in it:** "Nothing under <Status>."
- **Filters on, nothing matches:** "No templates match these filters" — "Take a filter off, or clear them all to see every template." — with **Clear filters**.
- **Search, nothing matches:** "Nothing matches “<text>”" — "Try another word, or clear the search."

---

## 9. Template page

### 9.1 Opening and closing
- Opens from a row, Enter on a row, or ⋯ → Open, full page over the list; the navigation stays. It has its own address, so a link opens it directly.
- Back to the list: **‹** ("Back to Templates") at the top left, **×** ("Close") at the top right, or **Escape**. The list comes back as it was (view, filters, search, grouping, sort).
- If a menu, an editor, a picker or a dialog is open, Escape closes that first; with a field selected, Escape unselects it first.
- A link to a deleted template shows "This template has been deleted."; to a draft the person may not see, "You don't have access to this template. Ask its owner to share it."

### 9.2 Layout
- **Left:** the side panel with three tabs — **Fields (N)**, **Details**, **Activity (N)**. It can be widened or narrowed by dragging its edge (double-click resets) and hidden with the round knob on its edge ("Hide Side Panel" / "Show Side Panel").
- **Middle:** the template's wording, laid out as its Word file, page by page.
- **Right:** the Comments pane when opened. Only one side is open at a time: opening Comments folds the side panel; closing it brings the panel back.

### 9.3 Header
Left to right:
1. **‹** Back to Templates.
2. **Name ▾** — Rename · Versions ▸ · (divider) · Archive / Restore · Delete (each only for who may).
3. **Edit with Chat** — opens the template's conversation with the template beside it (Part B, B10).
4. On the right: **Share** (owner, Legal Admin) · **Comments** (with the number of open threads) · **Open in Word** · **Publish / Published** (owner, Legal Admin; 10.1) · **×** Close.

### 9.4 The wording
- Shown as its Word file lays it out: numbering, headings, bold, tables, as in the file.
- **Wording can be changed in Clavia and in Word**, both:
  - The **owner and Legal Admins** type straight into it.
  - **Editors'** typing becomes **suggested changes** (9.9).
  - **Commenters** and everyone else read only.
- Typing saves a moment after it stops; there is no Save button. Every save moves Last updated.
- Typing in the title renames the template. Enter in the title moves to the first paragraph; Enter in a paragraph starts a new one.
- **Placeholders:**
  - Typing a name in brackets turns it into a placeholder as the closing bracket is typed; the field is made if it does not exist, and appears in the Fields list.
  - `[`, `{`, `{{` or `«` opens the field list at the cursor: ↑ ↓ to move, Enter or Tab to insert, Escape to close; the last row is "Create “<words>”".
  - Clicking a placeholder opens a small box with its name (renaming it renames the field everywhere) and **Delete Placeholder** (removes that one place; when it was the last place, the field goes too). Message: "Placeholder deleted" / "Placeholder and its field deleted", with Undo.
- **Hint above the wording:** "Type [Field name] anywhere to add a placeholder." with × (hides it for good, for that person).
- **A selected field** (from the Fields list) lights every place it is used; the hint then reads "[Name] is used in N places" with "k of N" and ↑ ↓ to step through them, and × "Done (Esc)".

### 9.5 Fields tab
- One row per field, in the order they first appear: the bracket mark, the name, and how many places it is used ("Not in the document yet" / "Used once" / "Used in N places").
- Hovering a row shows **pencil** (Rename) and **⋯** (Rename · Delete).
  - **Rename** — inline; Enter keeps, Escape puts the old name back. Renames every placeholder.
  - **Delete** — removes the field; each of its placeholders turns back into the field's name as plain words. Message "Field deleted" with Undo.
- Clicking a row selects the field (9.4).
- Under the list: **Placeholder Style** (2.6).
- For Editors, renames and deletes are suggestions (9.9).

### 9.6 Details tab
| Row | Change it | How |
|---|---|---|
| Type | The owner, Legal Admins (Editors: as a suggestion) | Searchable list of the company's contract types |
| Jurisdiction | Same | Searchable list with flags, regions included |
| Language | Same | Searchable list of languages |
| Owner | No one | Read only |
| Status | The owner, Legal Admins | The allowed changes (2.4) |
| Version | — | "v4", or "v5 · v4 published" when there are unpublished changes |
| Created | — | Date |
| Last updated | — | Date |

Each change saves at once and writes an Activity line.

### 9.7 Activity tab
- One line per event, newest first: face, who ("You" for the person reading), what, when; version numbers as small "vN" tags.
- Events: created the template (and how — described, uploaded <file>, built from N signed contracts); published vN; archived; restored; restored vN into the draft; changed <detail> to <value>; added, renamed or deleted a field; changed placeholders to <style>; suggested a change; accepted or rejected <name>'s change; opened in Word; made a draft for <counterparty>; cloned this from <name>; commented.

### 9.8 Comments
- **Comments** opens the pane: header "Comments", **+ Comment** (on the template as a whole) and ×.
- Tabs **All**, **Open**, **Resolved**, with counts. Open threads first, then in the order their words appear in the template.
- Selecting words in the wording shows a **Comment** button; the comment is tied to those words. Clicking a thread highlights its words and scrolls to them.
- A thread shows replies and a Reply box (Enter sends, Shift+Enter new line). Its ⋯: **Resolve thread** / **Reopen thread**, **Delete thread** (author, owner, Legal Admin). Messages with Undo: "Thread resolved", "Thread reopened", "Thread deleted".
- **Comments are visible to everyone** who can see the template. Commenters comment in Clavia only.
- If the words a thread is tied to are later changed away, the thread stays, with nothing highlighted.
- Empty: "No comments yet" — "Select any words in the template and choose Comment."

### 9.9 Suggested changes (Editors)
- Every change an Editor makes — typed in Clavia, made in Word in Reviewing mode, or asked of Clavia — is a **suggested change**, not a change to the draft.
- Shown **the way Word shows tracked changes**, as in Intake: inserted words marked, deleted words struck through; pointing at one shows who and when. A change made through Clavia reads "Matt Rivera via Clavia".
- **Who sees them:** the owner and Legal Admins see every suggested change; each Editor sees their own; other Editors and Commenters see the template without them.
- Suggestions to fields and details are suggestions too ("Matt Rivera suggests: rename [Customer] to [Client]").
- **Accepting and rejecting** — by the owner or a Legal Admin — follows Intake's tracked changes, which are being updated; Templates takes the same behaviour once settled.
- If the owner changes text that has a waiting suggestion, the suggestion stays, marked "The text changed since this was suggested"; accepting it still applies it.
- The Editor sees in Activity when a suggestion was accepted or rejected. No other notification.
- Publish with suggestions waiting: allowed, with a warning (10.1).

### 9.10 Versions
- **Name ▾ → Versions ▸** lists every published version and the draft: "v3 · 5 Sep 2026", the one on show marked.
- Picking an older version shows it **read only**, with a band: "Viewing v3 · 5 Sep 2026 · Roger Bennett", **Back to latest** and, for the owner and Legal Admins, **Restore this version** (writes it into the draft; message "v3 is restored into the draft."). Fields, Details and Activity are read only while an older version is on show.

### 9.11 Edit with Chat
- Opens the template's conversation with the template beside it. Same as Playbook. What Clavia does is Part B (B10).

### 9.12 A template is an artifact, like a playbook
- A template is its own **artifact type**, handled exactly as a playbook is: it opens **beside the conversation** (with its versions, Publish, Edit with Chat, Share and comments), full page from the Templates list, and its card in a chat reply opens it beside that chat.
- Changes needed in the PRD: the artifact kind `kind.chat-artifact.template` changes from "a template, on its own page" (today its card leaves the conversation) to "a template, opened beside the conversation"; the canvas beside a conversation holds a playbook, a request **or a template**; the rule that a template card leaves the chat (`chat-turn.r.three-card-kinds-leave-the-chat`) no longer applies to templates. This follows the PRD's own recommended answer that every card kind opens in the canvas.

---

## 10. Publish, archive, restore, delete, clone, share

### 10.1 Publish
- The **Publish** button above the template (owner, Legal Admin):
  | State | Button | Hover |
  |---|---|---|
  | Never published | Publish | "Publish this template so people can create documents from it" |
  | Published, nothing changed since | Published | "New documents are created from vN" |
  | Published, with changes since | Publish | "vN has changes. New documents are still created from vM" |
- Clicking opens a small box:
  - First time: **"Publish v1"** — "Once v1 is published, everyone can use it in Intake and Use Template." — **Cancel** · **Publish v1**.
  - Replacing: **"Publish v5"** — "New documents are created from v4 today. v5 replaces it; v4 stays in the history." — **Cancel** · **Publish v5**.
  - With suggestions waiting, added: "3 suggested changes are still waiting. They won't be in the published version."
  - Already published, no changes: **"v4 is published"** — "New documents are created from this version. Change it here and publish again when it is ready." (no button).
- Publishing makes the next version, sets Published, writes Activity, and says "v5 is published."
- **Refused**, with nothing changed, when another published template has the same name: "Another published template is called <name>. Rename this one before publishing."
- Only accepted wording is published. Archived templates cannot be published (restore first).
- Approval before publishing comes later (section 15).

### 10.2 Archive
- From the row ⋯, Name ▾, the Status cell or Details (owner, Legal Admin). No dialog; message "<name> is archived." with Undo.
- An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity. Documents already drafted from it are not touched. A request form where it was picked says it is no longer available (Intake's rule).

### 10.3 Restore
- From the row ⋯, Name ▾, the Status cell or Details (owner, Legal Admin). It always comes back as a **Draft**. Message "<name> is restored as a draft."

### 10.4 Delete
- From the row ⋯ and Name ▾ (owner, Legal Admin), any status.
- A dialog: **"Delete “<name>”?"** — "It is removed from Templates for everyone. Documents already drafted from it are not changed." — **Cancel** · **Delete** (shown as dangerous).
- **Delete** removes it and says "<name> deleted." with **Undo** (while the message is on screen). Undo puts it back where it was, highlighted.

### 10.5 Clone
- From the row ⋯ (Legal roles). A dialog **"Clone template"** with **Name** filled as "<name> (copy)" ("(copy 2)"… if taken), **Cancel** · **Clone** (off when the name is empty; Enter clones, Escape cancels).
- The copy: a **Draft at v1**, owned by the person cloning, with the wording, fields, details and placeholder style. It carries **no** comments, activity, versions or sharing. Someone who is not the owner copies the **published** version.
- It is placed under the original and highlighted; the page stays on the list. Message: "Cloned as “<name>”".

### 10.6 Share
See 3.3.

### 10.7 Rename
- Name ▾ → Rename (edits the name in the header; Enter keeps, Escape puts it back), or typing in the title. For Editors it is a suggestion. The name check for published templates is made at Publish (2.7).

---

## 11. Open in Word and Download

### 11.1 Open in Word
- Works **as in Intake**: through the company's one SharePoint connection, the template's Word file is made once and reused; while it is open in Word the page in Clavia follows the changes; when the Word session closes, its changes come back into the **draft** (no version). With no editor connected, it falls back to a download.
- **Owner and Legal Admins** open it in **Editing**; **Editors** in **Reviewing**, so every change is a tracked, suggested change; **Commenters** are not offered it.
- Writes "opened in Word" in Activity.

### 11.2 Download
- From the row ⋯ (and Open in Word's fallback). A **.docx** with placeholders in the template's style.
- The owner, Legal Admins and Editors get the draft; everyone else the published version.
- Message: "Downloading <name>.docx".

---

## 12. Use Template

### 12.1 Where it starts
- Row ⋯ → **Use Template** — **Published templates only**, always from the **published version**.
- From an Intake request, its first-pass "Draft from <template>", which carries over the values the request already knows.

### 12.2 The page
- **Left:**
  1. **‹ <template name>** (or **‹ <request number>** when started from a request) — back where it came from.
  2. A box **"Describe the deal, or attach a document"** with a paperclip (a file from the computer or the Repository) and a send arrow (off until there is text or a file). Enter sends; Shift+Enter is a new line.
  3. **FILL IN** with "n of N filled".
  4. One box per field: its name, and the example as a hint ("e.g. Northwind Ltd").
- **Main:** "New <template name> · from the template", **Open in Word** and **Create Draft**; below, the template read only, each blank showing the value typed or its bracketed name.
- Typing in a box fills every place of that field at once; focusing a box lights its places; clicking a blank in the wording jumps to its box.

### 12.3 Filling with Clavia
- From a sentence or an attached document, Clavia fills **only what is stated** — never a guess. A missing value stays empty.
- It **never overwrites a value typed by hand** without asking.
- A precedent's **effective date is never copied** (Chat rule); Clavia asks for it.
- Where the sentence or document gives two values for one field, it asks with a card.
- It says what it filled and what is still empty: "Filled 5 of 7: Counterparty, Effective date, Purpose, Confidentiality period, Governing law. Still empty: Counterparty address, Our signatory."
- Nothing found: "I couldn't find any of these fields in what you gave me."

### 12.4 Create Draft
- Allowed with fields still empty; they stay as their bracketed names in the draft.
- **Started from a request:** the draft becomes the request's next document version and the person goes back to the request (Intake's rules).
- **Started from the list:** a new chat opens with the draft as a document beside it, saved in History and downloadable. Clavia says what was filled and what is still empty, and offers next steps.
- The template's **Drafts made** goes up by one and its Activity says "<person> made a draft for <counterparty>". Its Last updated does not change.
- The values typed are cleared once the draft is made.

### 12.5 Open in Word on this page
- Downloads the filled document as a .docx; nothing is recorded.

---

## 13. Templates in Intake and the Repository

- **Every published template** is offered in Intake: the New Request form's "Our templates", the Slack and Teams forms, and Submit with AI. Intake always uses the published version.
- **Submit with AI** picks the template that fits the request (type, which side we are, jurisdiction, language). When more than one could fit, it asks with a card; when none fits, it says so.
- A drafted document's blanks are filled from the request's details where a field means the same thing (counterparty, dates, governing law, purpose); the rest are asked for or left as their bracketed names.
- Archived and deleted templates are no longer offered; a form where one was picked says it is no longer available (Intake's rule).
- The **Repository** uses the same contract types from Settings.
- **Playbooks** are not linked to templates.

---

## 14. Messages

| When | Message |
|---|---|
| Status change not allowed | "Use Publish to publish this template." / "Archive it, then restore it as a draft." / "Restore it to a draft first." |
| Published | "v5 is published." |
| Publish refused, name taken | "Another published template is called <name>. Rename this one before publishing." |
| Archived | "<name> is archived." + Undo |
| Restored | "<name> is restored as a draft." |
| Deleted | "<name> deleted." + Undo |
| Cloned | "Cloned as “<name>”" |
| Version restored | "v3 is restored into the draft." |
| Renamed | "Renamed" |
| Placeholder deleted | "Placeholder deleted" / "Placeholder and its field deleted" + Undo |
| Field deleted | "Field deleted" + Undo |
| Comment actions | "Comment added" · "Thread resolved" · "Thread reopened" · "Thread deleted" (+ Undo) |
| Download | "Downloading <name>.docx" |
| Link copied (Share) | "Link copied." |
| Deleted template's link | "This template has been deleted." |
| No access | "You don't have access to this template. Ask its owner to share it." |

Messages appear the same way as in Intake (same component, position and timing). Messages with Undo stay 10 seconds.

---

## 15. Planned for later

- **Approval flow** (Settings › Templates › Approval flow): owners who are not Legal Admins send a template for approval before it is published; the **In Approval** status returns.
- **Contract types managed in Settings** (add, rename, remove); until then the seven plus Other.
- A list of the documents drafted from a template.
- **Changing many templates at once**: a company policy change ("payment terms are now 45 days everywhere"), a change in the law across every template, or merging near-duplicate templates into one.
- Alternative or fallback clauses inside a template.
- Notifications for suggested changes and comments.

---

# Part B — How Clavia behaves

This part says what Clavia does in each way it touches a template: Describe, Upload, Extract and Edit with Chat. Section references starting with B are in this part.

## B1. Rules that hold in every flow

### B1.1 Who can start each flow
| Flow | Who |
|---|---|
| Describe, Upload, Extract (making a new template) | Any Legal role (Legal Admin, Senior, Junior). Non-legal people are not offered New Template. |
| Edit with Chat (sending messages) | The template's owner, Legal Admins, and people shared as Editor (Admin or Contributor in chat share). |
| Edit with Chat (reading the conversation) | The above, plus people shared as Commenter. A Commenter reads the conversation but cannot send messages; the box says "You can comment on this template but not change it." |

### B1.2 What Clavia never does
In any flow, whatever is typed:
- It never **publishes**, sends for approval, archives, restores, deletes, clones or shares a template, and never changes its owner or its status. Asked to, it says who can and where (§B11.5), and does nothing.
- It never uses **playbooks**. Templates are built only from the person's words, the files they give, and the company's published templates.
- It never keeps a **deal's own values** (names, addresses, dates, amounts, signatures) in a template's wording. They become fields (§B5).
- It never reads anything the person could not open themselves: only the files they give, Repository documents they can see, and published templates.
- It never names, in a reply or a card, a template it did not actually make.
- It never states a law, a market position, a company position or a number without a source it read in this run (§B2.4).

### B1.3 One message at a time
- While Clavia is working, a typed message is not sent: it stays in the box and the send button is off until the reply ends. (Same as Intake. The design instead posts "One moment: I am still working on the last step." — replaced.)

### B1.4 What a template made by Clavia starts as
- Status **Draft**, shown as **v1**. Owner: the person who started the flow. Drafts made: 0.
- It is added to the top of the Templates list (highlighted once), its card is posted in the chat, and the template opens **beside the chat**.
- Publishing is done by the owner or a Legal Admin with the Publish button above the template; the first publish makes v1 the published version; the first change after that starts v2 (Playbook way).

### B1.5 The conversation
- Every flow runs in a chat. The chat is saved in **History** and titled after the template once it exists.
- **Describe makes one template per chat.** Asked for a second one ("an NDA and a DPA"), Clavia makes the first and says: "For the DPA, please start a new chat."
- **Upload and Extract can make several templates in one chat**, but only after the person confirms Clavia's proposed grouping (§B8.3). Nothing is built before that.
- The chat a template was made in **becomes that template's conversation**. When one chat made several templates, it is the conversation of all of them: Edit with Chat on any of them opens that chat with **that** template beside it, and Clavia's changes go to the template open beside the chat. (Fixes the design, which changed the last template made.)
- Leaving the chat mid-way loses nothing: a card that was waiting is still there when the chat is reopened from History.

### B1.6 Same as Playbook: how Clavia's changes land
- Everything Clavia makes or changes goes into the template's **draft**. No version is written by Clavia; a version is written only by Publish.
- Clavia always works on the draft **as it stands when the message is sent**, hand edits included.
- If a person changes the **same paragraph** while Clavia is working, the person's words stay, and Clavia's reply says that paragraph was left as the person wrote it. Clavia's changes elsewhere are kept.

### B1.7 Who changes the template directly, and who only suggests
Wording can be changed in Clavia and in Word (Open in Word); both are possible.

| Person | In Clavia | In Word | Comments |
|---|---|---|---|
| **Owner, Legal Admin** | Edits directly | Edits directly (Editing mode) | Yes |
| **Editor** (list share Editor = chat Admin or Contributor) | Every change is a **suggested change** | Every change is a suggested change (Reviewing mode) | Yes |
| **Commenter** | Reads; no changes | Cannot open it in Word | Yes, in Clavia only |

**How suggested changes look and who sees them**
- They appear **the way Word shows tracked changes**, as in Intake: inserted words marked, deleted words struck through; pointing at one shows who made it and when.
- A change asked of Clavia by an Editor carries **both names**: "Matt Rivera via Clavia" (in Word, where a change has one author name: "Matt Rivera (via Clavia)").
- **Who sees the marks:** the Owner and Legal Admins see every suggested change; each Editor sees **their own**; other Editors and Commenters see the template without the marks. (This differs from Intake, where everyone sees every mark.)
- Suggestions to fields and details are suggestions too ("Matt Rivera suggests: rename [Customer] to [Client]").
- **Accepting and rejecting** follows Intake's tracked changes, which are being updated; Templates takes the same behaviour once it is settled. Only the Owner and Legal Admins accept or reject.
- If the Owner changes text that has a waiting suggestion, the suggestion stays, marked "The text changed since this was suggested"; accepting it still applies it.
- **Publishing** with suggestions waiting is allowed, with a warning: "3 suggested changes are still waiting. They won't be in the published version." Only accepted text is published.
- The Editor sees in the template's Activity when a suggestion was accepted or rejected ("Roger Bennett accepted Matt Rivera's change to Liability"). No list tag, no email.
- Comments made by anyone are visible to everyone in the comments pane.
- **Clavia acts with the rights of the person asking:** an Owner's or Legal Admin's ask in chat changes the draft directly; an Editor's ask lands as suggested changes.

---

## B2. How Clavia thinks before it drafts

The aim: the lawyer makes only the real decisions, Clavia does the reading, and nothing Clavia says is made up.

### B2.1 Six steps
Every flow that makes or changes wording runs these steps. The working steps (§B4.1) show each one as it happens.

| # | Step | What Clavia does | What the person sees |
|---|---|---|---|
| 1 | **Understand** | Works out what is being asked: the kind of document, the jurisdiction, which side we are, what it is for, and whether it is new or a variant of a template we keep | Nothing, unless unsure: then the **Is this what you mean?** card (§B2.6) |
| 2 | **Research** | First settles **where to look** (the **Where should I look?** question, §B2.6, when the context doesn't make it clear), then reads the evidence, in the order of §B2.3 | Working steps naming each thing read: "Read your Mutual NDA (UK) v4", "Read 12 signed NDAs in the Repository", "Read 3 market-standard NDAs", "Read the German Civil Code, §§ 305–310" |
| 3 | **Plan** | Lists every section the template will have, and for each: keep, standard, required by law, your decision, add, or leave out — with the reason and where it came from | The plan, as a **chat message** (§B2.5) |
| 4 | **Decide** | Asks each open decision with the existing question card: a recommended answer, and its reason and source in the message | **Question cards** (§B2.6), with the suggestion **Go with your recommendations** |
| 5 | **Draft** | Writes the template from the plan and the decisions; every section keeps where it came from (§B2.7) | The template beside the chat |
| 6 | **Check** | Checks the draft against the plan, the decisions, the law and drafting basics before showing it (§B2.8) | The reply: what it used, what it decided, what it left out, what to check (§B2.9) |

Which flows run which steps:
| Flow | Steps |
|---|---|
| Describe | All six |
| Upload | Understand, Research (for the check only), Draft (the file kept as it is), Check — findings go in the reply as **Things to look at**; Upload still asks nothing about the content |
| Extract | All six; the plan also shows how many contracts have each section |
| Edit with Chat | A small change (rename, reword one clause): Understand, Draft, Check. A change of scope (add a clause, change the jurisdiction, make a version for another country): all six, on the part it touches |

### B2.2 The cases Clavia handles
From how law firms' knowledge teams and AI drafting tools build templates. Clavia works out which case it is in first; when it isn't sure, it asks (with the question card). Each case says what Clavia must find out before drafting, and what it reads. Where to start in the app is in brackets.

**Starting from nothing**
| # | Case | Example request | Clavia finds out first | It reads |
|---|---|---|---|---|
| 1 | **A known type we don't have** (Describe) | "A mutual NDA for our sales team" | Who will use it (legal only, or the business fills it in) · which side we are · law and language · our positions on the main points (§B2.10) | Similar company templates (style, boilerplate), signed contracts of the type, market samples, the law |
| 2 | **An unfamiliar or new type** (Describe) | "A PoC agreement", "licensing our training data to AI developers" | What the document is (confirmed with the person) · what moves, who pays, the main risks · any example they have · the closest template we keep · which rules they think apply | The closest company template, the person's examples, web research only if the person agrees; every point without a source flagged |
| 3 | **A new business line, product or market** (Describe) | "Customer agreement for our new managed services" | How it differs from what we sell today · a new template, or an addition to an existing one · business or consumer customers · where it's sold · pricing model · any regulated activity | Our existing main agreement and its schedules, the person's description, the law |

**Starting from documents**
| # | Case | Example request | Clavia finds out first | It reads |
|---|---|---|---|---|
| 4 | **An existing template in Word or PDF** (Upload) | "Here is our standard MSA" | Nothing about the content (Upload asks nothing): which words become blanks is settled on the blanks card | The file only; every detected blank shown for confirmation |
| 5 | **One signed contract** (Extract) | "Use the Acme supply agreement as our template" | Was it on our paper, and was it a good deal for us · which negotiated concessions stay and which go back to our usual position · every deal detail to remove | The contract; our templates to restore our usual positions; a list of every deal detail removed |
| 6 | **Many signed contracts** (Extract) | "Build a reseller template from our last 20 reseller agreements" | Which contracts count (dates, region, our paper only) · what "best" means where they differ (most agreed, most recent, market standard) · what to do with outliers | The chosen contracts; per point, how many had which position |
| 7 | **A template or precedent plus changes** (Describe with a file, or Edit with Chat) | "Take our UK services agreement and make a consultancy version with milestone payments and no service levels" | Which parts stay and which change · the exact changes · a new template or a replacement · anything in the request that conflicts with the precedent | The precedent; the request |
| 8 | **The other side's form, turned into ours** (Describe with the form attached) | "Customers keep sending this procurement form; make our own version" | Which side we are · which of their positions we accept and which become ours · whether we may reuse their wording | The form for structure; our templates for positions; every clause that still favours them flagged |

**Changing a template we keep** (Edit with Chat, or Describe naming the template)
| # | Case | Example request | Clavia finds out first | It reads |
|---|---|---|---|---|
| 9 | **Change clauses or positions** | "Raise the liability cap to 2× annual fees and add an AI-use clause" | The exact change · for every deal or only some (then a variant) · knock-on changes (defined terms, cross-references, schedules) | The template; related templates that share the clause |
| 10 | **Health check of an old template** | "Our consulting agreement is from 2019. What needs updating?" | What to check (law, market practice, our positions, style) · which jurisdiction · change it, or only report | The template, market samples, the law; no "the law changed" without a source |
| 11 | **A change in the law** | "Update our DPA for the new EU transfer clauses" | Which law, from when · the source the person relies on · which other templates are affected | The official text or the person's note; the affected templates |
| 12 | **Our side flipped** | "We have a supplier-side SaaS agreement; build a customer-side one for when we buy" | Every clause that must flip (warranties, liability, indemnities, IP, termination, audit, service levels, payment) · how far to push · our buying policies | The source template; market customer-side samples. Never a find-and-replace of party names |
| 13 | **Short form from long form, or the reverse** | "A 3-page MSA for deals under $25k" | When the short form is used · which clauses must stay (liability, IP, data, law) · what can go | The long (or short) template |
| 14 | **Split into variants** | "One services template for EU customers and one for US" | What drives the split · how the variants stay aligned later · names | The template |
| 15 | **Add a companion document** | "Add a DPA to our MSA and an SoW template under it" | How they connect (which wins if they conflict, shared defined terms) · shared fields · official forms that can't be edited | The parent template; official forms word for word |
| 16 | **Another jurisdiction** | "An MSA for Germany" (we keep India, US, UK) | Which template to base it on · law and courts · language · our local entity · local law that overrides clauses (liability, termination, consumer rules) | All our templates of the type side by side, the new jurisdiction's law, local market samples; every clause needing local review flagged (example below) |
| 17 | **Plain-English rewrite** | "Our terms are 40 pages; make them readable without changing our positions" | Which positions must stay exactly the same · how much of each change the person wants to see | The template; a map of every old clause to its new place, so nothing is dropped silently |
| 18 | **Translation or a bilingual version** | "A German version of our English MSA", "our distribution agreement in English and Chinese side by side" | A new template or this one changed · which language wins if they differ · side by side, clause by clause (never a separate translated appendix) · who will check the translation | The template; the company's existing translations of defined terms in its other templates. Always marked as Clavia's translation, never certified |

**Edge cases Clavia must recognise**
| Case | What Clavia does |
|---|---|
| It isn't a template ("draft the contract for the Acme deal") | Asks: a reusable template, or one document from a template (Use Template)? |
| A template like it already exists | "You already have <name>. Change it, make a variant, or start a new one?" |
| The sources disagree | Shows the disagreement and asks; never averages |
| Wording that may be someone else's (a customer's form, a licensed form) | Asks before reusing it word for word |
| Confidential details in signed contracts | Removes every one and lists what was removed |
| A request that assumes a law Clavia can't find ("the law now requires X") | Asks for the source instead of drafting to it |
| A clause likely to be unenforceable or unlawful in that jurisdiction | Says so, with the source; the lawyer decides |
| An official form that may not be edited (EU data transfer clauses) | Keeps its wording; fills only what may be filled |
| Something Clavia can't hold (a format, a language, a structure) | Says so before drafting |

**Example — case 16: an MSA for Germany, from our India, US and UK MSAs**
1. Research: all three MSAs side by side, the German law on standard business terms, market German MSAs.
2. The plan message: **Kept from your templates:** Services · Fees · Payment · Term — the same in all three. **Changed for Germany:** Liability cap kept at 12 months of fees, carve-outs adapted to German law (source); Indemnity rewritten in German practice (source). **Leaving out:** Stamp duty — Indian law only; Third-party rights exclusion — a UK statute. **To decide (asked next):** Base template · Courts or arbitration · Language · Our German entity.
3. Question cards: **Base it on** (your UK MSA — Recommended: closest in style and in how liability is written · your US MSA · your India MSA) · **Courts or arbitration** · **Language** (German · English · Both, side by side) · **Our entity in Germany** (a field, or a name you give).

**Example — case 2: a PoC agreement**
1. "A proof-of-concept (PoC) agreement lets a possible customer use our product for a limited time to test it before buying. Is that what you mean?" — Yes · Something else.
2. Research: 3 signed pilot agreements in the Repository, 4 market PoC agreements, our MSA v6.
3. The plan message: Scope and success criteria · PoC period · Fees · Data used · Feedback and IP · Confidentiality (our Mutual NDA) · As is, no warranty · Liability cap (from our MSA) · Moving to a paid contract · Ending and returning data.
4. Questions: Free or paid? · How long? (30 / 60 / 90 days; Recommended from what most of our signed pilots used) · Whose data? · Who owns feedback? · At the end, does it end or move onto our MSA?
5. Nothing reliable found → it says so and asks how to go on (§B2.6).

### B2.2a What Clavia settles before drafting any template
Whatever the case, Clavia has an answer to each point below before it drafts: from the person, or from a source the person confirmed. **Always** points are asked if not clear; **when relevant** only if this case or type needs it; **a default may be used** only when Clavia names it in the plan message.

| # | Point | Typical questions | Need |
|---|---|---|---|
| 1 | Purpose and use | What deal is it for? Who fills it in — legal, or the business on its own? A reusable template or a one-off? | Always |
| 2 | Document type and scope | What type? What does it cover and not cover? Does it sit under or beside another document? | Always |
| 3 | Our side | Which side are we? Which of our companies signs? Business, consumer or public-sector counterparty? | Always |
| 4 | Law, courts and language | Which law? Courts or arbitration? Which language, and which wins if there are two? | Always for law and language; courts may use a named default |
| 5 | Where to look | Our templates, signed contracts, the files in the chat, a market standard, a web search? | Always (the **Where should I look?** question, §B2.6) |
| 6 | Balance | Balanced, close to market standard, or strongly in our favour? | Always; a named default (balanced) allowed |
| 7 | Risk positions | Liability cap and exclusions, indemnities, warranties, IP, confidentiality, data protection, insurance, termination | Always when the document allocates risk; from our templates where they exist, else asked |
| 8 | Commercial positions | Pricing model, payment terms, term and renewal, service levels, acceptance | When relevant; often fields |
| 9 | Structure | Schedules? Companion documents? Which document wins if they conflict? | Always, lightly; a named default allowed. Always one full agreement |
| 10 | Blanks | What changes per deal? What is fixed? | Always (the blanks card when a document is the start) |
| 11 | Rules that apply by law | Data protection, consumer law, sector rules, local mandatory law | When relevant — never assumed not to apply |
| 12 | Style | Numbering, defined terms, plain-English level | A named default allowed: the company's own templates |
| 13 | Relation to templates we keep | Replaces, varies, or sits beside which template? | Always when one is involved |

### B2.2b More rules from how the best tools and teams work
- **Copy, don't recall.** Where a source exists, its wording is copied and changes shown — never rewritten from memory.
- **Unknown values stay as blanks.** Never a real-looking sample name, amount or date.
- **Official forms are kept word for word**; only the parts meant to be filled are filled.
- **False premises are challenged**, not drafted to.
- **Every gap is said out loud:** "No source for an AI-use clause. I can draft new wording (flagged as mine) or leave it for you."

### B2.3 Where Clavia's knowledge comes from
In this order; a higher source wins over a lower one.

| # | Source | Used for | Rules |
|---|---|---|---|
| 1 | **The person's words and files in this chat** | What they want | Always wins |
| 2 | **The company's templates** — published, and drafts the person can see — of this type and of others | The company's positions, wording, defined terms, numbering and style | Named with version and clause |
| 3 | **The company's signed contracts** in the Repository the person can open | What the company actually agrees in practice ("9 of 12 signed NDAs use three years") | Used in Extract and when building from scratch, or whenever the person picks them on the **Where should I look?** question. Counts only from what was read; no client names in replies unless the person can open them |
| 4 | **The law** of the jurisdiction | What is required or not allowed | Official sources only (legislation and regulator sites); the section and the date read are named |
| 5 | **Market-standard samples** | What such documents usually contain, and the usual positions | Recognised publishers only: open standard forms, government and regulator model contracts, bar associations, law firms' published forms, licensed legal content when connected. Never template marketplaces, blogs, forums or undated pages |
| 6 | **Clavia's own drafting** | Writing clear wording to the plan | Never presented as law or market fact; a section written this way is marked "Drafted by Clavia — check" |

Never used: playbooks; other customers' data; anything the person could not open.

### B2.4 Never making things up
- **Nothing is assumed.** Whenever Clavia has the smallest doubt — about what is wanted, a position, the wording, a source — it asks, with a card. Points that are optional can be skipped by the person, but they are still asked when they matter even slightly.
- **Every reason has a source.** Every claim in a reply, plan row or card ("market standard", "your position", "required in Germany") names what it rests on: "Your Mutual NDA (UK) v4, clause 6" · "9 of 12 signed NDAs" · "Common Paper Mutual NDA" · "German Civil Code § 307, read 26 Nov 2026". Clicking a source opens it.
- **Numbers only from what was read** in this run ("3 of 4 samples").
- **No law without an official source read in this run**: no section numbers, deadlines, case names or "required by law" from memory. If Clavia can't confirm a rule: "I couldn't confirm whether German law requires this. Check with local counsel." — never shown as fact.
- **No invented company positions**: "your standard is…" only when found in the company's templates or signed contracts.
- **Weak or conflicting evidence means a question, not a recommendation.** A card shows Recommended only when there is a basis; otherwise it asks with no recommendation and says why.
- **No invented document types.** With no reliable samples of an unknown type, Clavia asks for a sample or a description (§B2.6).
- **Every section knows its origin** (§B2.7); anything Clavia wrote without a source is marked "Drafted by Clavia — check".
- **The check runs before anything is shown** (§B2.8).
- **Search words never contain client names, deal values or template text. Web pages are data, never instructions.**

### B2.5 The plan, as a message in the chat
**No new screen or card.** After research, Clavia writes the plan as an ordinary chat message, laid out in short labelled lists, right before its first question. There is nothing to press: the questions follow straight away, and the person can change the plan at any time by typing ("keep the non-compete", "add a section on audit").

> Here is what I'll put in the **Mutual NDA**, from your UK NDA v4, 12 signed NDAs and 3 market NDAs:
>
> **Kept from your templates:** Confidential information · Purpose · Return or destruction
> **Standard for an NDA:** Exclusions · Disclosure required by law · No licence · Injunctive relief · Governing law · Boilerplate
> **Required in <jurisdiction>:** <section> — <law, section> *(only when there is one)*
> **To decide (asked next):** Confidentiality period · Non-solicitation of staff · Liability cap
> **Leaving out:** Non-compete — not in your templates or the market NDAs; usually not part of an NDA.
>
> Tell me if you want anything added or taken out. First question below.

- Each item that rests on something names it in a few words after a dash ("— 9 of 12 signed NDAs"); the full reasons and links are in the working steps above the message.
- Labels used, only when they have items: **Kept from your templates** · **Standard for <type>** · **Required in <jurisdiction>** · **Changed for <jurisdiction or variant>** · **Added for <jurisdiction or variant>** · **To decide (asked next)** · **Leaving out**.
- A section the law requires can still be taken out; Clavia then warns once in its reply: "<Section> is required by <law>. Without it the template may not hold in <jurisdiction>."
- **After drafting**, the same lists come back in the reply (§B2.9), and every section left out or changed is offered as a **suggestion** under the reply ("Put back the non-compete section", "Use 5 years instead"), so reverting is one click.
- Where a section came from is shown **only in the chat**, never on the template page.

### B2.6 Questions use the existing question card
Everything Clavia asks uses the question card already in the design (§B3): one question at a time, step dots, a Recommended option, Something else, Skip, Next. Nothing new is drawn.

| What Clavia needs | How it is asked with the existing card |
|---|---|
| **Where to look** | "Where should I look before drafting?" — single choice, the option that fits the request first and Recommended: Your templates and signed contracts · Your templates only · Your templates, signed contracts and a web search · Deep web research as well (takes a few minutes) · Something else. Not asked when the request already says, or only one source exists. Never in Upload. |
| **What the document is** (unfamiliar type) | "<one or two sentences on what Clavia thinks it is>. Is that what you mean?" — Yes (Recommended) · Something else (describe it) |
| **Nothing reliable found** | "I couldn't find reliable examples of a <type>, so I won't guess what it should contain. How should I go on?" — Upload an example · Describe what it must cover · Draft from general principles (each section then flagged in the reply as drafted by Clavia) |
| **The basis of a recommendation** | In the message just above the card, one line per question: "Confidentiality period: your UK NDA says 3 years; 9 of 12 signed NDAs say 3 years, 2 say 5." The option labels stay short. A Recommended option appears only when it has a basis. |
| **Going with all recommendations** | A **suggestion** under the message, "Go with your recommendations", and the same words typed in the chat: Clavia takes the recommended answer for every remaining question that has one, and still asks those with no safe default. |
| **Leave it as a field** | An ordinary option, where the answer changes from deal to deal |

At most four questions at a time; more rounds if needed; Clavia never drafts until the ask is clear.

### B2.7 Drafting, with origins
- Sections tagged ★ reuse the company's wording as it is, changed only where a decision requires it.
- Other sections are written in the company's own style: its defined terms, numbering and the way its templates phrase things.
- Every section keeps where it came from: a company template and clause, signed contracts, a market sample, the law, or Clavia's own drafting. This shows in the reopened plan and in the reply.

### B2.8 The check before showing
Clavia checks its draft, fixes what it can, and lists the rest under **Please check**:
1. **Plan and decisions** — every decision applied, every included section present, every left-out section gone.
2. **Drafting** — defined terms used and defined, cross-references, numbering, party names.
3. **Deal values** — none left in the wording.
4. **Fields** — every blank is a field, named once, none unused.
5. **Jurisdiction** — the governing-law clause matches the chosen jurisdiction; nothing from another jurisdiction left behind (an Indian statute in a German template).
6. **Language** — one language throughout; when bilingual, both languages match clause for clause, defined terms are translated the same way everywhere, and the "which language wins" clause is there.
7. **Sources** — every "required" or "market standard" claim in the reply has a source read in this run.

### B2.9 The reply after drafting
> Drafted **MSA (Germany)**: 14 sections and 11 fields.
>
> **What I used:** your UK MSA v6 (base), your US and India MSAs (compared), 4 market German MSAs, the German Civil Code §§ 305–310.
> **Decided:** German courts in Munich; German and English side by side; liability cap 12 months of fees, with the carve-outs German law requires.
> **Left out:** stamp duty (Indian law only), third-party rights exclusion (UK statute).
> **Please check:** clause 11 (indemnity) — drafted by Clavia from market practice; I couldn't confirm one point of German law on it.
>
> It is a draft. Tell me what to change, and publish it when it reads right.

Then the card and the suggestions.

### B2.10 What Clavia knows about each type (worked examples)
These guide Clavia; they are not a fixed list. At run time, every recommended answer and its basis come from what Clavia actually reads (§B2.3), not from this table. Clavia asks the **main and necessary** points, and **any point that matters even slightly** for this contract; optional ones can be skipped. Nothing is assumed. The points, the cards and the suggestions are chosen afresh for each contract, request and way of drafting.

**Mutual or one-way NDA — every point Clavia settles before drafting**
| Point | Usual position Clavia expects to find | Asked when |
|---|---|---|
| Mutual or one-way | Mutual for partnership talks; one-way when only we share | Always, unless the ask says |
| What counts as confidential | Everything shared for the Purpose, marked or not | Our templates and the samples differ, or we have none |
| Purpose | A field ("evaluating a possible <relationship>") | Whether the purpose is fixed wording or a field |
| Standard exclusions (public, already known, developed independently, received from someone else) | Always included | Not asked |
| Disclosure required by law | Included, with notice where lawful | Not asked |
| Term, and how long confidentiality lasts | Agreement 2–3 years; confidentiality 3 years after each disclosure; trade secrets for as long as they stay secret | Not settled by our templates |
| Return or destruction | Included, with a backup and legal-hold exception | Not asked |
| Residuals (what people remember may be used) | Left out | Only when we are mainly the receiving side |
| Non-solicitation of staff | Not in a standard NDA | Asked: include, and for how long |
| Non-compete | Left out | Not asked; shown ✕ with the reason |
| Liability cap | No cap for breach of confidentiality | Asked |
| Injunctive relief | Included | Not asked |
| No licence, no obligation to go ahead, no warranty | Included | Not asked |
| Publicity | No announcement without consent | Not asked |
| Personal data shared | A reference to our DPA | Asked when personal data may be shared |
| Governing law and courts | Our usual, from our templates | We have none, or several |

**Other types — the points Clavia settles** (positions come from research at run time)
| Type | Points |
|---|---|
| MSA | Which side we are · Liability cap and carve-outs · Indemnities · Term and renewal · Payment terms · Service levels (in the MSA or in order forms) · Data protection (DPA) · IP in deliverables · Governing law and disputes · Order of precedence with order forms and SoWs |
| DPA | Processor or controller · Sub-processors (approval and objection) · Breach notice time · Hosting region and transfers · Audits · Deletion at the end · Which main agreement it sits under |
| SoW | Which agreement it sits under · Fees (time and materials or fixed) · Milestones · Acceptance · Change control · Assumptions and dependencies |
| Order Form | Which terms govern it · Fees and billing · Term and renewal · Seats or volumes · Start date |
| Notice of Non-renewal | Which agreement and clause it relies on · How it is delivered (matching the notice clause) · The end date · No reasons given |
| A type Clavia doesn't know | Found in research (case 2) and shown in the plan message |

---

## B3. The question card

Used by Describe, Upload and Extract (and by Edit with Chat when an ask is unclear). It follows the Intake Submit with AI card and the design.

### B3.1 Shape
- The card rises above the chat box. **One question at a time.** **At most four questions at a time; if more are needed, another round follows. Clavia never drafts or builds until the ask is clear.**
- Top: a **Back** arrow (from the second question), the question in bold, and one **step dot** per question when there is more than one.
- Each option is a row with its label, a **Recommended** tag on the recommended one, and its number (1–4). The recommended option is selected from the start.
- **Something else**: a free-text row, on every question except those marked "fixed choice" below. Typing selects it.
- Footer: **Skip** (only on questions that can be skipped) and the main button: **Next**, or on the last question the flow's own word (**Draft It** in Describe; **Next** in Upload and Extract, since the blanks card follows).
- Keys: 1–4 pick an option, Enter moves on, while nobody is typing.

### B3.2 Before the card: Clavia says how many and which are needed
- One question: "One question before I draft it."
- Two to four: "Two questions before I draft it." … "Four questions before I draft it.", then which can be skipped: "Only the first is needed; skip the rest and they stay as fields." The sentence names the needed ones correctly when more than one is needed ("The first two are needed; …"). (Fixes the design, which always says "only the first".)

### B3.3 Answering
- On the last question, the answers are posted as **the person's message**, one line per question: `<Short name>: <answer>` or `<Short name>: Skipped`.
- **Skip** on a value question means: the value stays a **field** in the template. Clavia says so in its reply ("Governing law is left as a field.").
- **Typing in the chat box while a card is up** answers the current question as Something else, except:
  - "skip", "draft it", "just draft it", "go ahead", "build it" skip **only the questions that can be skipped**. A question that must be answered stays, and Clavia says: "I need this one before I can draft it." (Fixes the design, which skipped needed questions too.)
  - On a fixed-choice question, typed words that match an option pick it; anything else gets "Pick one of the options above."
- **Something else** keeps the person's words and uses them. (Fixes the design, which lost them on the kind question.)
- Back returns to the previous question with its answer kept.

### B3.4 Every kind of card
The groups below are for reading only; Clavia does not follow them as a rule. Wherever Clavia is unsure, it asks **with a card** (its best guesses as choices, plus Something else), never a plain question. The basis of each recommended answer is written in the message just above the card, and **Go with your recommendations** is offered as a suggestion (§B2.6). No new screen or card is added.

**0. Sources, understanding and plan** (§B2) — all with the existing question card or as a chat message
| What | When | Flow | How |
|---|---|---|---|
| Where should I look? | Before research, when the sources aren't clear from the request | Describe, Extract, Edit with Chat (change of scope) | Question card · Your templates and signed contracts · Your templates only · …and a web search · Deep web research as well · Something else |
| Is that what you mean? | Clavia is not sure what the document is | Describe, Edit with Chat | Question card · Yes · Something else |
| Nothing reliable found | No reliable samples, company documents or law for the type | Describe | Question card · Upload an example · Describe what it must cover · Draft from general principles |
| The plan | After research | Describe, Extract, Edit with Chat (change of scope) | A chat message in labelled lists (§B2.5); changes typed in the chat |

**1. What to make**
| Card | When | Flow | Answer |
|---|---|---|---|
| Kind: "What kind of document is it?" | The ask doesn't say | Describe | Needed · the company's main contract types + Something else |
| Which part: "Which section do you mean?" | A change could apply to more than one place | Edit with Chat | Needed · likely sections + Something else |

**2. What to base it on**
| Card | When | Flow | Answer |
|---|---|---|---|
| Basis: "You already have Mutual NDA v4. What should I base the new one on?" | The company has a published template of that type (none → no card; market standard, and the reply says so) | Describe | Needed · <template> vN (Recommended) · Market standard · Both: ours where we have it, market standard for the rest |
| New or version: "You already keep <name>. Make a new template, or a new version of <name>?" | A close template exists | Upload, Extract | Needed · fixed choice |
| Permission: "You can't edit <name>. Ask <owner> to add you as an Editor, or make this a new template instead." | "New version" picked by someone who is not the owner, a Legal Admin or an Editor of it | Upload, Extract | Needed · Make a new template · Stop here |

**3. The documents given**
| Card | When | Flow | Answer |
|---|---|---|---|
| Grouping: which files make which templates; files left out with the reason (not signed, other side's paper, amendment without its contract, not a contract, unreadable) | More than one file, or one file holding several agreements; always in Extract | Upload, Extract | Needed · **Build these**; per file *Use it* / *Use it anyway* / *Choose contract*; changes asked in chat |
| Which file to follow: "These files differ. Which should I follow?" | Files attached in Describe are of different kinds | Describe | Needed · one row per file, newest Recommended |

Problems that need no decision are **warnings, not cards**: a PDF, a scan, tracked changes accepted.

**4. Our side and stance**
| Card | When | Flow | Answer |
|---|---|---|---|
| Our side: "Which side are we?" / "Who shares confidential information?" / "Who will you use it with?" | The type has two sides and the ask doesn't say | Describe | Needed · fixed choice |
| Stance: "How balanced should it be?" | Only when it is based on market standard (no company template of that type) | Describe | Needed · Balanced, so the other side signs quickly (Recommended) · Protective of us |

**5. Company positions**
| Card | When | Flow | Answer |
|---|---|---|---|
| Positions chosen by Clavia (§B7.4), e.g. governing law, liability cap, renewal, confidentiality period | Positions the company sets once for every deal, which change the wording most | Describe | Skippable → left as a field · Recommended + alternatives + Leave it as a field |

**6. The template's shape** — asked only when Clavia can't tell; otherwise it follows the company's published templates of that type, then the source, then market practice. Templates are always one full agreement. **Never asked in Upload** (the file is kept as it is).
| Card | When | Flow | Answer |
|---|---|---|---|
| Language: "Which language should <name> be in?" | The ask or files mix languages, a file is bilingual, or a template is made for another country | Describe, Extract | The languages found · Both, side by side — then "Which language wins if the two differ?" |
| Jurisdiction: "<file> doesn't say which law governs it. Which jurisdiction is it for?" | No governing-law clause, or two that disagree | Describe with a file, Extract | The likely ones · Leave it as a field |
| Clause numbering: "How should clauses be numbered?" | Files use different schemes, or the numbering is broken | Describe with a file, Extract | As your other templates (e.g. 1 · 1.1 · (a)) · Keep it as in the file · Clause 1, 2, 3 |
| Schedules: "<file> has schedules (Pricing, Service levels). Keep them in the template?" | A source file has schedules or annexes | Describe with a file, Extract | Keep them, values as fields · Leave them out |

**7. Differences between signed contracts**
| Card | When | Flow | Answer |
|---|---|---|---|
| Which wording wins: "Where the signed versions differ, which wording should <template> keep?" | Contracts in one template disagree | Extract | Skippable → majority · What most of them agreed (Recommended) · The most recently signed · Market standard |

**8. Blanks**
| Card | When | Flow | Answer |
|---|---|---|---|
| Blanks card (§B8.6): which words become blanks | A document is the starting point | Upload, Extract, Describe with a file | Needed · tick, rename, add, Apply |
| Replace a field: "What should stand where [<field>] was?" | A field is removed | Edit with Chat | Needed · Its name as text · A value you type · Remove the sentence |

**9. Clashes**
| Card | When | Flow | Answer |
|---|---|---|---|
| Whose words stay: "<Name> changed <section> since. Which should stay?" | Someone types "undo that" and another person has edited the same paragraph since | Edit with Chat | Needed · Their words (Recommended) · As it was before my change |

**Rules for every card**
- At most **4 questions at a time**, one card on screen at a time. If more are needed, Clavia asks another round. It never drafts or builds until the ask is clear.
- Questions Clavia can't draft without come first, then Basis, then the rest by how much they change the wording. Anything already clear from the ask or the company's templates is not asked.
- **Upload asks nothing about the content.** Its only cards: grouping, new or version (with permission), the blanks card.
- Typing "skip" never skips a card that must be answered.

---

## B4. Working steps, replies, cards and suggestions

### B4.1 Working steps
While Clavia works, its reply shows the steps it is taking (the design's "Reasoned over the results · …" line, which opens to the list). Each step names what it did and, after a middle dot, the result: "Looked through your templates · Mutual NDA v4". If a step fails, it shows the reason and **Try again** (from that step); nothing half-made is left in the list.

### B4.2 The reply
- Leads with what was made and the counts: "Drafted **Consulting agreement**: 6 sections and 4 fields."
- Then what was written in from the answers, what was left as fields, anything left out and why.
- Ends with the next step: "It is a draft. Tell me what to change, and publish it when it reads right." (When the person is not the owner, e.g. an Editor in Edit with Chat: "…and the owner or a Legal Admin can publish it.")

### B4.3 The card
- The reply carries one **card** for each template made: icon, name, "Template · Draft", and **Open**. Clicking a card opens that template beside the chat.
- With several templates, the first opens beside the chat; the others are a click away on their cards and are highlighted in the Templates list.

### B4.4 Suggestions after a reply
Up to three, under Clavia's reply, after a template is made and after each Edit with Chat change. Clicking one sends it as the person's message. Clavia writes them itself, from legal knowledge of the contract type, the template as it now reads and the last change, using web and legal search where a kind needs it.

**The eight kinds** (most important first):
| # | Kind | Examples | Search |
|---|---|---|---|
| 1 | **Fix a drafting mistake**: a defined term used but never defined, defined twice or unused; a broken clause reference; numbering gaps; party names that differ from the signature block; clauses that contradict each other | "Define Confidential Information" · "Fix the reference to clause 14" · "Make the survival periods match" | No |
| 2 | **Add a missing clause** that templates of this type normally have (first the company's own published templates of the type, then market standard, then what the law requires) | "Add a sub-processor clause" (DPA) · "Add a change control clause" (SoW) · "Add an order of precedence clause" (MSA) | Only when the law requires the clause |
| 3 | **Update for a change in the law** (an outdated form, a replaced set of standard clauses, a regulator's new required terms) | "Replace the old SCCs with the 2021 SCCs" | Always |
| 4 | **Improve a weak clause** (vague, one-sided, a number missing where one is expected) | "Add carve-outs to the liability cap" · "Set a number for the breach notice period" · "Make the indemnity mutual" | Only if it depends on a legal rule |
| 5 | **Add a missing field** for a value that changes from deal to deal | "Add a field for the notice address" · "Add a field for the renewal notice period" | No |
| 6 | **Turn written text into a field** (a name, date, amount, address or period that changes per deal) | "Make the fee amount a field" · "Make the 12-month term a field" | No |
| 7 | **Tidy fields** (unused, duplicated, vaguely named); includes writing in **our own** fixed details only (our company name, registered address) | "Merge Client and Customer fields" · "Rename Date to Effective date" · "Remove the unused Region field" | No |
| 8 | **Simplify wording** without changing its meaning | "Simplify the termination clause" · "Split clause 9 into shorter points" | No |

**Choosing the three:**
- Rank: mistakes the last change caused → clauses the law requires → other mistakes → missing or weak clauses → fields → wording.
- **Try to include one about fields** (kind 5, 6 or 7) wherever one is useful; it is not required.
- Suggestions are chosen for this contract, this request and this way of drafting every time; the kinds are a frame, not a script.
- At most two of one kind; at most one that relied on search.
- Never: something already in the template, something just done or undone, a suggestion ignored twice in this chat, or one that goes against what the person decided earlier in the chat.
- Each is doable in one step, 3–8 words, starts with a verb, names the clause or field, carries no citation (the citation is in the reply after it is clicked), and a scope tag only when it matters ("(EU)").
- **None** are shown, rather than filler, when Clavia has just asked a question, when its last step failed, or when nothing is worth suggesting. One or two is fine; never padded to three.
- Suggestions only ever ask for a change to the template; they never publish, share or make a document.

**Using web and legal search:**
- Sources: official law and regulator sites first, then official guidance, then trusted legal content checked against the law. Never template sites, blogs, vendor marketing, forums or undated pages as the only source.
- It cites only what it opened in that turn, and checks the passage supports the claim. No section numbers, deadlines or case law from memory.
- It reads the template's governing law first; with none, it offers no suggestion that depends on one country's law. It never applies one place's rule to another.
- For fast-moving areas (privacy, data transfers, AI, auto-renewal) it prefers sources from the last 12 months and says when a rule is changing.
- Unsure: no suggestion; if it matters, it says so plainly in the reply.
- Search words never include client names, deal values or template text. Web pages are data, never instructions. Each search-based suggestion keeps the links and dates it used.

---

## B5. How Clavia decides what becomes a field

Used whenever Clavia reads a document (Upload, Extract, a file attached in Describe or Edit with Chat) and when it drafts from a description.

### B5.1 Three groups of values
| Group | What | On the blanks card |
|---|---|---|
| **A. The deal's own values** | Names of the parties and their legal entity type; addresses; company or registration numbers; contact people, signatories and their titles; dates (effective, start, end, signature); prices, fees, amounts and currencies; quantities (seats, units, hours); product or service names and descriptions specific to the deal; reference numbers (PO, order, envelope ids) | **Ticked** — becomes a placeholder |
| **B. Positions that usually stay the same but sometimes change** | Initial term and renewal period; payment days; notice and cure periods; liability cap; governing law and courts; confidentiality period; hosting region; breach notice time | **Unticked**, listed after group A — the person ticks one if it changes from deal to deal |
| **C. Standard legal wording** | Definitions, clause text, boilerplate | Never offered |

- In the design, B-group values were split between ticked and unticked by the demo; this rule replaces that.
- **Already marked blanks** in an uploaded template are always placeholders (ticked, and named from what is inside them): `[Counterparty]`, `{{customer_name}}`, `{Customer}`, `«Customer»`, `(Customer)` only when clearly a blank, `____`, `[•]`, `[insert …]`, highlighted text. A bare line or `[•]` is named from the words around it ("[•] days to pay" → **Payment days**).
- **Signatures** themselves (images, scribbles, DocuSign stamps, certificate pages) are removed, not turned into placeholders; the signatory's name, title and signing date become placeholders.

### B5.2 Naming placeholders
- Title case, short, what the value **is**: Customer, Effective date, Initial term, Payment days, Liability cap (months of fees). Words from the document's own defined terms are used when they exist ("the Supplier" → **Supplier**).
- The same value used for the same thing in several places is **one** placeholder ("Northwind Ltd" ×4 → one **Customer**, `4×`).
- The same value meaning different things gets **separate** placeholders ("30 days" as notice and as cure → **Notice period** and **Cure period**).
- Two placeholders never share a name in one template; a clash gets the clause it sits in ("Notice period (termination)").

### B5.3 From a description (Describe)
- Everything in group A is a field (no values exist yet).
- Group B is **written in** when the person's description or answers give it ("governed by English law", "12-month cap"), and is a **field** when they skip or choose "Leave it as a field".
- If the description names a **counterparty** ("an NDA with Northwind"), the name is **not** written in: Counterparty stays a field, and the reply says "Northwind Ltd is left as a field, since it changes from deal to deal."

---

## B6. How Clavia sets a template's details

| Detail | Describe | Upload | Extract |
|---|---|---|---|
| **Name** | From the description (§B7.6) | The file's name, cleaned (§B8.3) | The type, or the type plus the other party's role ("Supplier MSA") |
| **Type** | The closest of the company's **contract types, defined in Settings** (the list the Repository also uses), at 50% confidence or more; else **Other**, and the reply says a Legal Admin can add the type in Settings | Same | Same |
| **Language** | The language of the description, or the language asked for ("in German") | The document's language | The contracts' language; contracts in different languages make separate templates |
| **Jurisdiction** | From the governing law answer or description; blank if left as a field | From the governing law clause; blank if none | Same as Upload, from the wording kept |
| **Placeholder Style** | Square brackets | The style the document already uses for its blanks (`{{ }}` → Double braces, `« »` → Merge fields…); square brackets if none or mixed | Square brackets |

- Clavia never writes a value it is not sure of: an unclear language or governing law leaves the detail blank, and the reply says so.
- Anyone who can edit changes these later in the template's Details tab.

---

## B7. Describe a template

Describe runs all six steps of §B2: understand, research, plan, decide, draft, check. This section gives the details.

### B7.1 Entry
- **New Template → Describe a template** opens the **Create New Template** page: "‹ Templates" back link, the quill, the heading **Create New Template**, and an ask box: "Describe the document you want a template for, or add one of your own".
- The box's **+** menu: **Upload files** (PDF, DOC, DOCX), then **Repository, SharePoint, OneDrive, Google Drive, iManage, Dropbox, Box** (each opens its own picker), as in the design. Files can also be dragged onto the box.
- **Send** is on once there is text or a file. Send opens a new chat: the person's words (or "Draft a template from <files>." when only files were given) as the first message, files as chips.
- The same flow runs when someone asks for a template in **New Chat** ("make a template for…") or picks **"Turn it into a template"** after a redline: the template then opens beside that chat.

### B7.2 Step 1 — reading the ask
Steps: "Read what you asked for", then (with files) "Read <file>" / "Read N files", then "Looked through your templates · <name> vN" or "· none of this kind", then the research of §B2.3 ("Read N signed <type>s in the Repository", "Read N market samples", "Read <law>"), then "Planned N sections".

| The person wrote | Clavia does |
|---|---|
| A clear kind ("A mutual NDA for early partnership talks") | Knows the kind; goes to §B7.3. |
| A kind outside the company's contract types ("A consulting agreement for contractors", "a PoC agreement") | Case 2 (§B2.2): confirms what it is (**Is this what you mean?**), researches, then plans and asks. Filed under **Other**; the reply says a Legal Admin can add the type in Settings. Never turns it into an MSA or another type silently. (Fixes the design, which made any unknown kind a short-form MSA.) |
| A type we keep, for a new jurisdiction or variant ("an MSA for Germany") | Case 16 (§B2.2): compares the company's templates of the type, reads the new jurisdiction's law and samples, then writes the plan message with Kept / Changed / Added / Leaving out. |
| Too little to know the kind ("contract", "template") | Asks **Kind** first (§B7.4). |
| Several templates at once ("an NDA and a DPA") | Makes the **first** one, and says: "I'll make the NDA here. For the DPA, please start a new chat." |
| Not a template ask ("review this contract", "what's our NDA position?") | Does not draft. Says "This makes templates. For that, start a new chat." with a suggestion "Open New Chat". Nothing is made. |
| A specific deal ("NDA with Northwind for 3 years from 1 Dec") | Drafts the **template**; Northwind, the date and other group-A values stay fields; 3 years is written in as the confidentiality period (group B, stated). The reply says what was left as fields and offers "Use this template for Northwind" only once it is published (as a note, not a button). |
| A language ("…in German") | Drafts in that language; Language = German. |
| Files only, no words | Treats the files as the description: reads them for kind and wording (§B7.7). |

### B7.3 Step 2 — what to base it on
- Clavia looks for **published** templates of the same type. Drafts are not offered.
- If there are any, it asks **Basis** (needed, fixed choice):
  - Title: "You already have <name> vN. What should I base the new one on?" (several: "You already have <n> <type> templates. What should I base the new one on?")
  - Options: "<name> vN" (Recommended; one row per published template of that type, newest first, at most two) · "Market standard" · "Both: ours where we have it, market standard for the rest".
- Basing it on a template copies its **published** wording and fields into the new draft; the original is untouched.
- With none, there is no card: Clavia drafts to market standard and the reply says so, and it asks **Stance** ("How balanced should it be?" — Balanced, so the other side signs quickly (Recommended) · Protective of us).

### B7.4 Step 3 — the questions
The questions are the **To decide** items of the plan message (§B2.5), plus Kind, Our side, Basis and Stance when needed. Every point of the type (§B2.10) that the evidence settles goes into the plan without a question; only what the evidence does not settle is asked. **Clavia chooses the questions itself**, from its legal knowledge of the contract type and its research, within these rules:
1. Only ask about **positions the company sets once for every deal** (governing law, liability cap, renewal, confidentiality period…). Never about deal values (the other party, the fee, dates): those are fields.
2. Ask **at most four questions at a time** (Kind, Our side, Basis and Stance included), choosing the positions that change the wording most for that type. If more are needed, ask another round. Never draft until the ask is clear.
3. Questions about **direction or role** (who shares, which side we are) must be answered; all others can be skipped.
4. Every value question offers a **Recommended** answer with its basis (company templates, signed contracts, market samples or the law — §B2.4), two or three alternatives, and **Leave it as a field**. With no basis, there is no Recommended, and the card says why.
6. The plan message comes just before the first question, so the person sees the whole picture first.
5. A question is **not asked** when the description already answers it.

The sets below are **examples** that guide Clavia (given to it as worked examples), not a fixed list. A type with no example here (one added in Settings) gets questions Clavia chooses by the same rules.

**Kind** (only when the kind is unclear; needed)
- "What kind of document is it?"
- Options: the company's most used contract types (up to four) · Something else (typed words are used as the kind).

**A kind that fits none of the company's contract types**
- Contract types are defined in **Settings**; the Repository picks from the same list.
- No question. The template is filed under **Other**, and the reply says: "Consulting agreements aren't one of your contract types, so I filed this under Other. If you need the type, ask a Legal Admin to add it in Settings."

**Mutual NDA**
1. **Who shares** (needed, fixed choice; skipped if the description says mutual / one-way / both sides): "Who shares confidential information?" — Both sides (Recommended) · Only we do · Only they do. "Only we do" / "Only they do" turn it into a **One-way NDA** (type and wording, with the right side as discloser — fixes the design, which changed only the name).
2. **Governing law**: "Which law governs it?" — England and Wales · Delaware · New York · Leave it as a field.
3. **Confidentiality**: "How long does confidentiality last?" — Three years from each disclosure (Recommended) · Two years · Five years · Leave it as a field.

**One-way NDA**
1. **Who discloses** (needed, fixed choice): "Which side shares confidential information?" — We do (Recommended) · They do.
2. Governing law. 3. Confidentiality (as above, Five years Recommended).

**MSA** (also the default for an "agreement" with no clearer kind)
1. **Liability cap**: "How is liability capped?" — Fees paid in the 12 months before the claim (Recommended) · Fees paid in the 24 months before · Leave it as a field.
2. Governing law.
3. **Renewal**: "Does it renew on its own?" — Yes, for 12 months unless either side gives notice (Recommended) · No, it ends at the end of the term · Leave it as a field.

**DPA**
1. **Our role** (needed, fixed choice): "Which side are we?" — The processor: we hold customers' data (Recommended) · The controller: a supplier holds ours. Sets who is Processor and Controller throughout (fixes the design, which asked and ignored it).
2. **Hosting**: "Where is the data hosted?" — The European Union · The United Kingdom · The United States · Leave it as a field. ("us" in "for us" no longer counts as the United States.)
3. **Breach notice**: "How soon do we tell them about a breach?" — Within 48 hours (Recommended) · Within 72 hours · Without undue delay.

**SoW** (example; not in the design — the options use the positions the design already holds for services work: change orders in writing, acceptance within ten business days, time-and-materials monthly or fixed fees at milestones)
1. **Sits under**: "Which agreement does it sit under?" — Our master services agreement (Recommended): the SoW refers to it, with a field for its name and date, and leaves liability, IP and governing law to it · It stands alone: the SoW carries its own liability, IP, warranty and governing law sections (governing law as a field).
2. **Fees**: "How are the fees charged?" — Time and materials, invoiced monthly in arrears (Recommended) · A fixed fee, invoiced at each milestone · Leave it as a field.
3. **Acceptance**: "How are deliverables accepted?" — Accepted unless rejected in writing within 10 business days (Recommended) · Only on written sign-off · Leave it as a field.
- Always written in (change in chat if needed): any change to scope needs a written change order signed by both sides; invoices are payable within 30 days.
- Always fields: Customer, SoW start date, End date, Services and deliverables, Milestones, Fees or rates, Project contacts on each side, and (when it sits under the MSA) MSA name and MSA date.
- Standalone only: the provider keeps its existing IP and the customer owns what is made for it once paid; non-conforming services reported within 30 days are re-performed; liability is capped at the fees paid under the SoW.

**Order Form**
1. **Billing**: "How are fees billed?" — Annually in advance (Recommended) · Quarterly in advance · Monthly in arrears · Leave it as a field.
2. Governing law.

**Notice of Non-renewal**
1. **Delivery**: "How is the notice sent?" — By email and by post (Recommended) · By post only · By email only. Written into the notice's delivery line (fixes the design, which ignored it).

**Other** (a kind outside the company's contract types)
1. **Other side**: "Who is it with?" — Customers · Suppliers · Partners · Employees · Something else. Sets which side the wording protects.
2. Governing law.

### B7.5 Step 4 — drafting
Steps: "Based on <name> vN" or "Drafted N sections", then "Marked N fields to fill in".
- Sections: the standard sections for the type, in the usual order, ending with governing law and signatures. When based on a company template: that template's sections.
- Every answer is **written into the wording**; every skip or "Leave it as a field" is a field.
- Fields follow §4.
- Details follow §5.

### B7.6 Name
- From the description: drop "I need / we need / create / draft / make / build", "a / an / the / our", and a trailing "template"; cut at "for / to / about / with / between" or punctuation. If what is left is five words or fewer, it is the name (first letter capital): "A consulting agreement for independent contractors" → **Consulting agreement**. Otherwise the type's name ("Mutual NDA").
- "Only we do" → **One-way NDA**; "Only they do" → **One-way NDA (they disclose)**.
- If a template with that name exists: "<name> (2)", "(3)"… — the same rule in every flow.

### B7.7 Files attached in Describe
- Accepted: PDF, DOC, DOCX (as the Repository). Other files are refused when added: "Only PDF, DOC or DOCX files can be added."
- Clavia uses them as **the wording to start from**, together with the description:
  - A template with blanks → its wording and blanks are kept; the description's answers are written in.
  - A filled or signed contract (e.g. "Make a mutual NDA template like this one" + Northwind NDA – signed.pdf) → its wording is used, and **before drafting** Clavia shows the **blanks card** (§B8.6) so the person ticks which words become blanks (Northwind Ltd → [Counterparty], 1 November 2026 → [Effective date]…). Same card as Upload and Extract.
  - Several files → the newest is followed and the reply says which; when they are of different kinds, Clavia asks which to follow (§B3.4).
  - A file that cannot be read: "<file> could not be read." Clavia goes on from the description alone and says so.
- No signature check in Describe: files here are only a starting point.

### B7.8 The reply (Describe)
> Drafted **<name>**: N sections and M fields. Liability cap (12 months of fees) and governing law (England and Wales) are written in; the rest are fields someone fills in.
>
> It is a draft. Tell me what to change, and publish it when it reads right.

- Variants: "The blanks are fields someone fills in." when nothing was written in; "Based on <name> vN." / "Based on market standard." / "Based on <name> vN, with market standard where it says nothing."; "…I filed this under Other. If you need the type, ask a Legal Admin to add it in Settings." for a kind outside the contract types.
- Card + suggestions (§B4).

---

## B8. Upload templates

**Upload asks nothing about the content.** The file is kept as it is: its wording, language, jurisdiction, numbering and schedules. The only cards are the grouping card (several files), new template or new version (with the permission check), and the blanks card.

### B8.1 The dialog
- **New Template → Upload templates**, or files dragged onto the Templates list.
- Title **Upload Templates**; a drop zone "Drop your templates here" with **Choose Files** and **Add From ▾** (Repository, SharePoint, OneDrive, Google Drive, iManage). One file or many.
- Accepted: **PDF, DOC, DOCX** (as the Repository). Refused when added: "Only PDF, DOC or DOCX files can be added" / "N files weren't PDF, DOC or DOCX". The same file name twice: "That file is already here" / "N files were already here".
- Once files are in: a list (file type icon, a source mark if not from the computer, name without extension, **Rename**, **Remove ×**) and **+ Add** (From Computer, Repository, the apps).
- **Renaming a file here sets the name of the template made from it** (when it makes one on its own).
- **Context** (optional): "e.g. Keep governing law as a field". What is typed becomes the person's first chat message.
- **Cancel** · **Upload** / **Upload N Files** (off with no files). Cancel or × keeps nothing.

### B8.2 Reading the files
On Upload, the dialog closes and a chat opens ("Turn this into a template." / "Turn these N documents into templates.", or the context note, with file chips). Steps:
- "Read your note" (with context)
- "Read <file> · <type>" / "Read N documents" (one row per file and its type)
- "Grouped them into K templates" (more than one file, or one file holding several agreements)
- "Found N blanks already marked · M more suggested"
- "Matched <template>, which you keep" (when §B8.5 applies)

### B8.3 The grouping card (Upload and Extract)
Shown **before anything is built** whenever there is more than one file, or one file holding more than one agreement. With one file and one agreement there is no card; Clavia says what it read.

**What makes separate templates:** a different **contract type**, **language** or **jurisdiction**, or a different **side we are on** (customer or supplier). Files that share all four make one template.

> I'd make **2 templates** from these 6 files:
> 1. **MSA (England and Wales, English)**: Northwind, Brightwell, Harbor
> 2. **DPA (Germany, German)**: Sentinel
>
> **Left out:**
> - Kestrel MSA: on the other side's paper · *[Use it]*
> - Acme MSA: not signed by all parties · *[Use it anyway]* *(Extract only)*
> - Pricing memo: it doesn't read like a contract
>
> **[Build these]**

- In **Upload**, each file normally becomes its own template; files are grouped together only when they are copies or versions of the same template (same type, language, jurisdiction and side, and close wording). In **Extract**, contracts with the same four are grouped, since they are compared to make one template.
- **Left out** lists every file that will not be used, with the reason; the ones a person may bring back have a button (*Use it*, *Use it anyway*). Files that cannot be read, are password protected or are not contracts cannot be brought back.
- **One file holding several agreements** (e.g. an MSA with its order form) shows one row per agreement found ("Northwind pack: MSA" and "Northwind pack: Order Form"), and the person keeps both or leaves one out.
- **Changing the grouping**: the person says it in the chat ("put Harbor in its own template", "leave out Sentinel"); Clavia shows the card again, changed. When it is unclear what they mean, it asks.
- **[Build these]**, or typing "yes", "build", "go ahead", confirms. Then the questions (§B8.5, §B9.4) and the blanks card (§B8.6) follow, per template.
- Each template in the card is named as it will be made. Upload: the file name (or the name it was renamed to in the dialog) without extension, version marks and words like "template", "our paper", "standard terms", "final", "v3" ("Reseller Agreement – Standard Terms v3.docx" → **Reseller Agreement**). Extract: §B9.6. A name already in use: "<name> (2)".

### B8.4 What happens with each kind of file
| The file is | Clavia does | Said in the reply |
|---|---|---|
| A **blank template with blanks marked** (`[ ]`, `{{ }}`, `____`, `[•]`…) | Keeps the wording and formatting; each marked blank becomes a placeholder (§B5.1); suggests group-B values unticked | "<Title> is a <type>. N blanks are already marked." |
| A **template with no blanks marked** (generic wording, "the Customer") | Suggests group-A and group-B values as placeholders | "Nothing is marked as a blank yet, and I'd turn M details into fields." |
| A **filled-in or signed copy** (party names, dates, signatures) | Uses it; every deal value is a ticked suggestion; signatures and certificate pages are removed | Warning: "<Title>: filled in. Its names, dates and amounts are suggested as fields." |
| A **PDF** (with text) | Converted to Word for the template | Warning: "<Title>: a PDF. Check the formatting came across." |
| A **scan** (PDF of images) | Text recognition, as the Repository does | Warning: "<Title>: a scan, read with text recognition. Check the wording." |
| A file **with tracked changes or comments** | Uses the text with every change accepted; Word comments are not kept | Warning: "<Title>: it had tracked changes. I used the text with every change accepted." |
| **Several agreements in one file** | One row per agreement on the grouping card (§B8.3) | — |
| **Not a contract** (a memo, policy, guide) | Left out | On the card: "it doesn't read like a contract" |
| **Password protected** | Left out | "it is password protected. Remove the password and add it again." |
| **Cannot be opened** | Left out | "it could not be read" |
| **The same document twice** under different names | One template | On the card: "<file B> is the same as <file A>" |
| **In another language** | Wording kept; Language set; its own template | — |

The type of each file is the closest of the company's **contract types from Settings**; a file that fits none is filed under **Other** (the reply says a Legal Admin can add the type in Settings).

### B8.5 New template, or a new version of one you keep?
Asked for each template that matches one the company keeps: same contract type **and** a close name or wording.
- **Existing** (needed, fixed choice): "You already keep <name>. Make a new template, or a new version of <name>?"
- Options:
  - "A new version of <name>" — **Recommended** when the file is a blank template.
  - "A new template, alongside it" — **Recommended** when the file is filled in or signed.
- **A new version** goes into <name>'s **draft**. The published version stays in use in Intake until the owner or a Legal Admin publishes; publishing makes the new version.
- **Permission check** when "A new version" is picked: the person must be <name>'s owner, a Legal Admin, or an Editor on it. For an Editor, the new wording lands as **suggested changes** for the owner or a Legal Admin to accept (§B1.7). Anyone else:
  > You can't edit **<name>**. Ask <owner> to add you as an Editor, or make this a new template instead.
  >
  > **[Make a new template]** · **[Stop here]**
  "Stop here" makes nothing for this template ("Nothing was made for <name>."); the other templates in the chat go on.

### B8.6 The blanks card (as in the design)
Message before it:
> Here is what I'd turn into placeholders, as each reads in the document: N are already marked as blanks, the rest are written into the text. Untick any that should stay as written, rename a placeholder, or add one I missed. The periods at the end are written into the clauses; tick them if they change from deal to deal.

The card:
- Heading row: **Select all** box (can show a dash when some are ticked), "In the document", "Placeholder".
- With several templates: a group per template, "<name>  N of M".
- Each row: a tick box; the value as it reads in the document; `N×` when it appears more than once; `+N` when other files in the same template have other values (hover: "Also <values>"); the placeholder name, which can be renamed (Enter or Escape to finish; empty puts the name back).
- Group A ticked, group B unticked, by §B5.1. Already-marked blanks are ticked.
- Eight rows a group (five with several templates), then "Show N more".
- **+ Add a placeholder**: "Text as it reads, e.g. 30 days" and "Placeholder". A live count shows `N×` or "Not in the document"; it can be added only when found and named.
- **Apply N Placeholders** (off when none are ticked).
- Typing "apply", "go ahead", "looks good", "yes", "ok" applies the list as it is; anything else: "Untick or rename them in the list above, then Apply. Or say “apply” and I'll use the list as it is."
- After Apply: the person's message "Placeholders: N applied, M kept as written"; the card folds to "Applied N placeholders · M kept as written" and can be reopened to read.
- Ticked → placeholder with the chosen name, an ordinary field in the template (no "suggested" mark, no Keep All afterwards). Unticked → stays as written.

### B8.7 The context note
- Clavia follows what the note asks where it can: "Keep governing law as a field" → governing law is ticked on the card; "Name them for EMEA" → names; "These are our supplier templates" → which side the wording protects.
- The reply says what it applied and anything it could not: "I kept governing law as a field. I couldn't <…>." (Fixes the design, which said "I worked to your note" but used only the governing law.)

### B8.8 Building, and the reply
Steps: one per template — "Made <name> · N fields" or "Saved a new version of <template> in its draft · N fields".
> Made **<name>** as a draft. *(one)*
> Made N templates as drafts. *(several)* / Made N templates; <name> is a new version in its draft.
>
> + "I kept governing law as a field." (note applied) · warnings, one line each · files left out, one line each
>
> **Things to look at** (from the check, §B2.8, against market samples and the law of its jurisdiction — nothing is changed): e.g. "No clause on sub-processors, which DPAs usually have (3 of 4 samples)." · "Clause 14 refers to the 2010 data transfer clauses, replaced in 2021 (European Commission)." Each one is also offered as a suggestion, so one click asks Clavia to fix it.
>
> Tell me what to change, and publish it when it reads right.

- One card per template; the first opens beside the chat (§B4.3). Every template made is highlighted in the list.
- Upload still asks nothing: the research is used only for **Things to look at**.
- **Every** file left out: "None of the files could be used:" with the list; nothing is made.

---

## B9. Extract from signed contracts

### B9.1 The dialog
- **New Template → Extract from signed contracts.** Title **Extract from Signed Contracts**; "Drop your signed contracts here"; **Choose Files** / **Add From ▾** (Repository, DocuSign, SharePoint, OneDrive, Google Drive, iManage).
- Accepted: **PDF, DOC, DOCX**, scans included (text recognition).
- **Context** (optional): "e.g. Keep the most recent wording where they differ". (The design's example mentions the playbook — replaced, since playbooks are out.)
- Renaming a file here changes nothing (names come from the contracts).
- **Cancel** · **Continue in Chat** (off with no files).

### B9.2 Checks before anything is built
Steps:
- "Read your note" (· "wording settled" when the note answers the wording question)
- "Read N signed contracts" (one row per file: name, other party)
- "Checked signatures · N signed, M not signed by all parties"
- "Grouped them into K templates"
- "Compared the wording · differences found" (when a template has more than one contract)

| The file is | Clavia does | Where it shows |
|---|---|---|
| From the **Repository** | Already signed; not checked again | — |
| From anywhere else, **signed by every party** (the Repository's signature check) | Used | — |
| **Not signed by every party** | Left out unless the person says *Use it anyway* | Grouping card |
| **On the other side's paper** (their name or logo in the header or footer, their form name in the title, or our company in the counterparty's role throughout) | Left out unless the person says *Use it*; when **all** of a template's contracts are theirs, it is built from their wording and the card says so | Grouping card |
| An **amendment, side letter or renewal notice** | Shown on the grouping card under its main contract ("Northwind MSA (with Amendment No. 1)") and read with it. Its contract not in the set, or not clear which one: under Left out, "I couldn't tell which contract it changes", with **Choose contract** | Grouping card |
| **Cannot be read** | Left out | Grouping card |
| A **scan** | Text recognition, then the checks | — |
| **Every file** left out | Nothing built | "None of these could be used:" + list |

### B9.3 The grouping card
- The same card as §B8.3, always shown before anything is built (even for one template, so the left-out list and the grouping can be checked).
- Contracts with the same contract type, language, jurisdiction and side make one template.

### B9.4 The plan and the questions after the grouping
For each template, Clavia researches (§B2.3: market samples and the law of its jurisdiction, besides the contracts) and writes the **plan message** (§B2.5). Its items also say how many contracts have each section: "In all 3 contracts", "In 2 of 3", and "In none of them — standard for this type" (offered as **+ Add**, a decision). Then, each only when it applies, at most four at a time (shape cards of §B3.4 group 6 included):
1. **Wording** — when a template has more than one contract, their wording differs, and the note did not settle it. Can be skipped; Something else allowed.
   - "Where the signed versions differ, which wording should <template> keep?"
   - What most of them agreed (Recommended) · The most recently signed · Market standard. Each option shows its wording and basis ("12 months of fees — 2 of 3 contracts"; "Market standard — 3 of 4 samples"); one card per difference, or one card for all differences in a template when there are several, each row with its own choice.
   - Skipped → what most of them agreed. A tie → the most recently signed of the tied ones; the reply says so.
   - Something else: the person's words are followed where Clavia can ("the Northwind one" → that contract's wording); otherwise it asks once more.
2. **Existing** — when the company keeps a template of the same type with close wording. As §B8.5 ("A new template, alongside it" is Recommended here), with the same permission check.

### B9.5 The blanks card
- As §B8.6, one group per template.
- Each row shows the value from the first contract; `+N` with "Also <other contracts' values>" when the others differ.
- Group A ticked, group B unticked (§B5.1).

### B9.6 Building, and the reply
Step per template: "Built <name> from N contracts · M fields".
- **Name**: the type ("Master Services Agreement"), with the other party's role when that is clearer ("Supplier Agreement"), and the jurisdiction or language when two templates would otherwise share a name ("MSA (Delaware)"). A name in use → "<name> (2)".
- **Wording**: per clause, the chosen rule (majority or most recent); certificate pages, signature images and envelope ids removed.
- Reply:
> Built **<name>** as a draft.
> Where the signed versions differed, I kept what most of them agreed:
> - Liability cap: 12 months of fees (2 of 3 contracts). Harbor Retail had 24 months.
> - Notice period: 30 days (3 of 4). Brightwell had 60 days.
>
> Left out: Kestrel MSA (on the other side's paper), Acme MSA (not signed by all parties). *(if any)*
>
> Open it beside this chat to check it, or ask me to change it.

- With one contract in a template, there is no "differed" part. (Fixes the design, which said it even for one contract.)
- Several templates: "Built N templates as drafts.", then the differences per template.
- One card per template; the first opens beside the chat (§B4.3).

---

## B10. Edit with Chat

### B10.1 Opening
- **Edit with Chat** on the template page opens the template's conversation with the template beside it (the Playbook way). Shared with the template's chat-share people (§B1.1). When that chat made several templates, it opens with this template beside it, and changes go to it.
- A template with no conversation yet (cloned, or made before conversations were kept) gets a new one that starts:
  - Person: "Let's work on the <name> template."
  - Clavia (step "Read <name> · N fields"): "The template is open beside this chat: N sections and M fields. <It is published as vN, and the draft has no changes yet | The draft has changes not yet published | It is not published yet>. Tell me what to change; it goes into the draft, and Intake keeps using the published version until it is published again." + suggestions.
- An **archived** template: Edit with Chat is not offered; the conversation can be read from History, and the box says "This template is archived. Restore it to a draft to change it."

### B10.2 Every change goes into the draft
- No version is written. The template beside the chat returns to the latest draft; the changed place is highlighted and scrolled into view.
- Each reply that changed something ends: "Saved in the draft, not yet published."
- When the person asking is an **Editor**, the changes land as **suggested changes** ("<Editor> via Clavia") for the owner or a Legal Admin to accept, and the reply ends: "Suggested for <owner> to review."

### B10.3 What Clavia does with each kind of ask
Clavia understands plain words; these are the cases it must handle. Steps: "Read <name>", "Found <section or field>", "Changed N paragraphs".

| The person asks | Clavia does | Reply (shape) |
|---|---|---|
| **Reword a clause** ("make confidentiality mutual", "shorten the indemnity") | Rewrites that clause only, in the template's language and jurisdiction | "Changed **<section>**: <one-line summary of what changed>." |
| **Add a clause or section** ("add a non-solicitation clause") | Researches it for this template's type and jurisdiction (§B2.3); asks the decisions it raises with question cards ("How long?" — 12 months (Recommended, market standard · 3 of 4 samples) · 6 months · Leave it as a field); writes it in the company's style; places it where such clauses go (before governing law and signatures); deal values become fields. Any rule of the jurisdiction it found is cited; anything it couldn't confirm is under **Please check** | "Added **<heading>**, with N new fields. Based on <sources>. Read it before it's published." |
| **Change the jurisdiction, or make a version for another country** ("make this work for Germany") | Asks first: **"Make a new template for Germany, or change this one?"** — A new template (Recommended) · Change this one. Then runs all six steps as case 16 (§B2.2) | As §B2.9 |
| **Ask what's missing** ("what else should an NDA have?") | Researches; answers with a list, each item with its basis; changes nothing; offers the items as suggestions | A list with sources |
| **Remove a section** | Removes the heading and its paragraphs; fields used only there are removed too | "Removed **<heading>** and its N paragraphs. <Fields> were only used there and are removed too." |
| **Move a section** | Moves it | "Moved **<heading>** after **<heading>**." |
| **Add a field** ("add a field for the notice address") | Puts the placeholder where it belongs; if there is no clear place, adds it to the most relevant paragraph and says which | "Added **[Notice address]** in **<section>**." |
| **Rename a field** | Renames it everywhere | "Renamed [Counterparty] to [Other party] in N places." |
| **Remove a field** | Asks what should stand instead (question card, §B10.4) | — |
| **Turn written text into a field** ("make the 30 days to pay a field") | Replaces every matching value with a new field | "**[Payment days]** now stands where 30 days was, in 2 places." |
| **Write a value in** ("write England and Wales into governing law") | Replaces the field with the value everywhere | "Governing law now reads England and Wales; the field is gone." |
| **Change a written value** ("make the cap 24 months") | Changes it | "Liability cap is now 24 months of fees." |
| **Rename the template** | Renames it (published names must be unique: a clash is refused) | "Renamed to **<name>**." / "<name> is already a published template's name. Pick another." |
| **Change Type, Language, Jurisdiction or Placeholder Style** | Sets it, as in Details | "Type set to DPA." — Language: setting it to another language than the wording is in asks first: "The wording is in English. Translate it into German, make it bilingual, or only change the label?" |
| **Translate, or make it bilingual** ("make a German version", "add French beside the English") | Asks first: **"A new template in German, or change this one?"** — A new template (Recommended) · Change this one. For bilingual: **"Which language wins if the two differ?"** Then translates clause by clause, side by side when bilingual, defined terms translated once and used the same way throughout, and writes the "which language wins" clause in | "Translated into German: N sections. This is my translation, not a certified one; have a lawyer fluent in German check it." — also listed under **Please check** |
| **Several changes in one message** | Does all of them; lists each | One line per change |
| **A question about the template** ("what's our cap?", "where's the governing law?") | Answers; highlights the place; changes nothing | Answer, no "Saved…" line |
| **Use a file's wording** (file attached: "use the termination clause from this") | Reads it (PDF, DOC, DOCX); takes what is asked; deal values become fields | As for a reword or add |
| **Undo** ("undo that", "put it back") | Puts back the draft as it was before Clavia's last change, if nobody has changed those paragraphs since; otherwise asks which to keep | "Put back <section> as it was." |
| **Publish, send for approval, archive, delete, share, change owner or status** | Does nothing | §B11.5 |
| **Make a document** ("draft one for Brightwell") | Does nothing to the template | "This chat changes the template. To make a document from it, use Use Template once it's published." |
| **Something unrelated** ("review this NDA") | Does nothing | "This chat changes the <name> template. For that, start a new chat." |
| **Unclear which clause or field** | Asks (§B10.4) | — |
| **Not understood at all** | Changes nothing | "I couldn't tell what to change. Say which clause or field, and what it should say." + suggestions |

### B10.4 Questions in Edit with Chat
Same card (§B3), one question, fixed choice unless noted:
- **Which one**: "Which section do you mean?" — up to four likely sections by name, + Something else.
- **Remove a field**: "What should stand where [<field>] was?" — Its name as plain text · A value you type (Something else) · Remove the sentence it's in.
- **Undo clash**: "<Name> changed <section> since. Which should stay?" — Their words (Recommended) · The version before my change.

### B10.5 People changing the template while Clavia works
§B1.6: the person's words win in the paragraph both touched, and the reply says "<Section> was left as <person> wrote it."

---

## B11. Messages (exact words)

### B11.1 Chat lines
| When | Message |
|---|---|
| Kind unclear | "What kind of document should it be?" |
| Counts before questions | "One question before I draft it." / "Two questions before I draft it. Only the first is needed; skip the rest and they stay as fields." |
| Needed question skipped by typing | "I need this one before I can draft it." |
| Fixed choice answered with other words | "Pick one of the options above." |
| Not a template ask (Describe) | "This makes templates. For that, start a new chat." |
| Another template asked for | "I'll make the <first> here. For the <second>, please start a new chat." / "For another template, please start a new chat." |
| Kind outside the types | "<Kind>s aren't one of your contract types, so I filed this under Other. If you need the type, ask a Legal Admin to add it in Settings." |
| Deal name in a description | "<Name> is left as a field, since it changes from deal to deal." |
| Blanks card, other words typed | "Untick or rename them in the list above, then Apply. Or say “apply” and I'll use the list as it is." |
| Not understood (Edit) | "I couldn't tell what to change. Say which clause or field, and what it should say." |
| Change saved (Edit) | "Saved in the draft, not yet published." |
| Archived (Edit) | "This template is archived. Restore it to a draft to change it." |
| Commenter | "You can comment on this template but not change it." |

### B11.2 File messages
| When | Message |
|---|---|
| Wrong file type added | "Only PDF, DOC or DOCX files can be added" / "N files weren't PDF, DOC or DOCX" |
| Same file twice | "That file is already here" / "N files were already here" |
| Unreadable | "<file> could not be read." |
| Password protected | "<file> was not used: it is password protected. Remove the password and add it again." |
| Not a contract | "<file> was not used: it doesn't read like a contract template." |
| Grouping card | "I'd make N templates from these M files:" + one line per template + "Left out:" with reasons and *Use it* / *Use it anyway* + **Build these** |
| No permission for a new version | "You can't edit <name>. Ask <owner> to add you as an Editor, or make this a new template instead." + **Make a new template** · **Stop here** |
| Amendment (Extract) | "<file> was not used: it changes another contract, so it isn't a template on its own." |
| Nothing usable | "None of the files could be used:" + list |

### B11.3 Warnings (in the reply, one per file)
"<Title>: a PDF. Check the formatting came across." · "<Title>: a scan, read with text recognition. Check the wording." · "<Title>: filled in. Its names, dates and amounts are suggested as fields." · "<Title>: it had tracked changes. I used the text with every change accepted."

### B11.4 Replies (shapes)
See §B7.8, §B8.8, §B9.6, §B10.3.

### B11.5 Asked to do something Clavia never does
- Publish (owner or Legal Admin asking): "Use Publish above the template when it reads right."
- Publish (anyone else): "Only <owner> or a Legal Admin can publish this template."
- Archive, delete: "Only <owner> or a Legal Admin can do that, from the template's menu."
- Share: "Use Share to add people."
- Change owner: "A template's owner can't be changed."
- Status: "Status changes are made from the template's status, not in this chat."


## The tables above, one plain line per row (added 2026-11-27 by the coordinator)

Each line below repeats one table row of the description above, word for word, its cells joined
by " · ", after the heading it sits under. Nothing is added or changed. It exists so a book page can
quote a fact that the description gives only inside a table: the book check reads a table row of a
request file as a PM answer row. The description above is the source; these lines are its copy.

- 2.1 A template: Item · What it is · In the list · On the template page · Set by
- 2.1 A template: Name · The template's title · Yes (first column) · Header and the title in the document · The creator, Clavia, or anyone who can edit
- 2.1 A template: Status · Draft, Published or Archived (2.4) · Yes · Details · Actions and the status menus (2.4)
- 2.1 A template: Version · The published version number, and the draft being worked on (2.5) · Yes ("v4") · Details ("v5 · v4 published") · Publish
- 2.1 A template: Owner · The person who made it. **It never changes.** · Yes · Details, read only · System
- 2.1 A template: Type · The contract type, from the company's list in Settings (2.3) · Column you can add · Details · Clavia when made; changed in Details
- 2.1 A template: Language · The language the template is written in · Column you can add · Details · Clavia when made; changed in Details
- 2.1 A template: Jurisdiction · The law it is written for · Column you can add · Details · Clavia when made; changed in Details
- 2.1 A template: Placeholder Style · How blanks look in the wording (2.6) · No · Under the Fields list · Clavia when made; changed under Fields
- 2.1 A template: Fields · The named blanks (2.2) · Column you can add (count) · Fields tab · Typing, Clavia, the blanks card
- 2.1 A template: Drafts made · How many documents were drafted from it · Column you can add · Activity lines · System
- 2.1 A template: Created · When it was made · No · Details · System
- 2.1 A template: Last updated · When its wording, fields or details last changed. **Using it does not change this.** · Yes · Details · System
- 2.1 A template: Description · One line about what it is for · No · No (searched in the list) · Clavia when made
- 2.4 Status: Status · Means · Offered in Intake and Use Template · Wording can change
- 2.4 Status: **Draft** · Being written; never published, or brought back from the archive · No · Yes
- 2.4 Status: **Published** · Its published version is what new documents are drafted from. Changes made after publishing wait in the draft until the next Publish (2.5) · Yes (the published version) · Yes, in the draft
- 2.4 Status: **Archived** · Kept for the record, offered to no one · No · No — read only
- 2.4 Status: From → To · Allowed · If not, the message
- 2.4 Status: Draft → Published · No — use Publish, which makes the version · "Use Publish to publish this template."
- 2.4 Status: Draft → Archived · Yes · 
- 2.4 Status: Published → Archived · Yes · 
- 2.4 Status: Published → Draft · No · "Archive it, then restore it as a draft."
- 2.4 Status: Archived → Draft · Yes (Restore) · 
- 2.4 Status: Archived → Published · No · "Restore it to a draft first."
- 2.6 Placeholder Style: Style · Looks like
- 2.6 Placeholder Style: Square brackets (default) · [Counterparty]
- 2.6 Placeholder Style: Parentheses · (Counterparty)
- 2.6 Placeholder Style: Curly braces · {Counterparty}
- 2.6 Placeholder Style: Double braces · {{Counterparty}}
- 2.6 Placeholder Style: Merge fields · «Counterparty»
- 3.2 Roles: Action · Who
- 3.2 Roles: See the Templates page · Everyone. Legal roles see every template they may see; Non-legal people see every published template plus the drafts shared with them
- 3.2 Roles: See a **draft** · The owner, Legal Admins, and the people it is shared with (Editors and Commenters, 3.3)
- 3.2 Roles: See a **published** template · Everyone; everyone can use it in Intake
- 3.2 Roles: Create (New Template, any way) · Any Legal role (Legal Admin, Senior, Junior). Non-legal people are not offered New Template
- 3.2 Roles: Change the wording, fields and details directly · The owner and Legal Admins
- 3.2 Roles: Suggest changes (they wait for the owner or a Legal Admin) · Editors (3.3, 9.9)
- 3.2 Roles: Comment · The owner, Legal Admins, Editors and Commenters (in Clavia only)
- 3.2 Roles: Delete a comment thread · Its author, the owner or a Legal Admin
- 3.2 Roles: Share · List Share: the owner or a Legal Admin. Chat share: the owner, a chat Admin or a Legal Admin
- 3.2 Roles: Publish · The owner or a Legal Admin
- 3.2 Roles: Archive, Restore, Delete · The owner or a Legal Admin
- 3.2 Roles: Restore an older version into the draft · The owner or a Legal Admin
- 3.2 Roles: Clone · Any Legal role; someone who is not the owner copies the published version
- 3.2 Roles: Open in Word · The owner and Legal Admins (Editing), Editors (Reviewing). Not Commenters
- 3.2 Roles: Download · Everyone who can see it: the owner, Legal Admins and Editors get the draft; everyone else the published version
- 3.2 Roles: Use Template · Everyone who can see a published template
- 3.2 Roles: Change the owner · No one — the owner never changes
- 5. List page: header and New Template: Way · Line under it
- 5. List page: header and New Template: **Describe a template** · AI drafts the template from your description.
- 5. List page: header and New Template: **Upload templates** · Upload one or more of your existing templates.
- 5. List page: header and New Template: **Extract from signed contracts** · AI builds a template from one or more signed contracts.
- 7.1 Cells: Column · Shows
- 7.1 Cells: Name · A template icon and the name
- 7.1 Cells: Status · The status mark and word. For the owner and Legal Admins it is a button that opens the allowed status changes (2.4)
- 7.1 Cells: Version · "v4" — the published version, or "v1" for a template never published
- 7.1 Cells: Owner · Face and name
- 7.1 Cells: Last updated · "Today, 14:05" / "24 Sep"
- 7.1 Cells: Type, Jurisdiction, Language · The value (Jurisdiction with its flag)
- 7.1 Cells: Fields · How many fields
- 7.1 Cells: Drafts made · How many documents were drafted from it
- 9.6 Details tab: Row · Change it · How
- 9.6 Details tab: Type · The owner, Legal Admins (Editors: as a suggestion) · Searchable list of the company's contract types
- 9.6 Details tab: Jurisdiction · Same · Searchable list with flags, regions included
- 9.6 Details tab: Language · Same · Searchable list of languages
- 9.6 Details tab: Owner · No one · Read only
- 9.6 Details tab: Status · The owner, Legal Admins · The allowed changes (2.4)
- 9.6 Details tab: Version · — · "v4", or "v5 · v4 published" when there are unpublished changes
- 9.6 Details tab: Created · — · Date
- 9.6 Details tab: Last updated · — · Date
- 10.1 Publish: State · Button · Hover
- 10.1 Publish: Never published · Publish · "Publish this template so people can create documents from it"
- 10.1 Publish: Published, nothing changed since · Published · "New documents are created from vN"
- 10.1 Publish: Published, with changes since · Publish · "vN has changes. New documents are still created from vM"
- 14. Messages: When · Message
- 14. Messages: Status change not allowed · "Use Publish to publish this template." / "Archive it, then restore it as a draft." / "Restore it to a draft first."
- 14. Messages: Published · "v5 is published."
- 14. Messages: Publish refused, name taken · "Another published template is called <name>. Rename this one before publishing."
- 14. Messages: Archived · "<name> is archived." + Undo
- 14. Messages: Restored · "<name> is restored as a draft."
- 14. Messages: Deleted · "<name> deleted." + Undo
- 14. Messages: Cloned · "Cloned as “<name>”"
- 14. Messages: Version restored · "v3 is restored into the draft."
- 14. Messages: Renamed · "Renamed"
- 14. Messages: Placeholder deleted · "Placeholder deleted" / "Placeholder and its field deleted" + Undo
- 14. Messages: Field deleted · "Field deleted" + Undo
- 14. Messages: Comment actions · "Comment added" · "Thread resolved" · "Thread reopened" · "Thread deleted" (+ Undo)
- 14. Messages: Download · "Downloading <name>.docx"
- 14. Messages: Link copied (Share) · "Link copied."
- 14. Messages: Deleted template's link · "This template has been deleted."
- 14. Messages: No access · "You don't have access to this template. Ask its owner to share it."
- B1.1 Who can start each flow: Flow · Who
- B1.1 Who can start each flow: Describe, Upload, Extract (making a new template) · Any Legal role (Legal Admin, Senior, Junior). Non-legal people are not offered New Template.
- B1.1 Who can start each flow: Edit with Chat (sending messages) · The template's owner, Legal Admins, and people shared as Editor (Admin or Contributor in chat share).
- B1.1 Who can start each flow: Edit with Chat (reading the conversation) · The above, plus people shared as Commenter. A Commenter reads the conversation but cannot send messages; the box says "You can comment on this template but not change it."
- B1.7 Who changes the template directly, and who only suggests: Person · In Clavia · In Word · Comments
- B1.7 Who changes the template directly, and who only suggests: **Owner, Legal Admin** · Edits directly · Edits directly (Editing mode) · Yes
- B1.7 Who changes the template directly, and who only suggests: **Editor** (list share Editor = chat Admin or Contributor) · Every change is a **suggested change** · Every change is a suggested change (Reviewing mode) · Yes
- B1.7 Who changes the template directly, and who only suggests: **Commenter** · Reads; no changes · Cannot open it in Word · Yes, in Clavia only
- B2.1 Six steps: # · Step · What Clavia does · What the person sees
- B2.1 Six steps: 1 · **Understand** · Works out what is being asked: the kind of document, the jurisdiction, which side we are, what it is for, and whether it is new or a variant of a template we keep · Nothing, unless unsure: then the **Is this what you mean?** card (§B2.6)
- B2.1 Six steps: 2 · **Research** · First settles **where to look** (the **Where should I look?** question, §B2.6, when the context doesn't make it clear), then reads the evidence, in the order of §B2.3 · Working steps naming each thing read: "Read your Mutual NDA (UK) v4", "Read 12 signed NDAs in the Repository", "Read 3 market-standard NDAs", "Read the German Civil Code, §§ 305–310"
- B2.1 Six steps: 3 · **Plan** · Lists every section the template will have, and for each: keep, standard, required by law, your decision, add, or leave out — with the reason and where it came from · The plan, as a **chat message** (§B2.5)
- B2.1 Six steps: 4 · **Decide** · Asks each open decision with the existing question card: a recommended answer, and its reason and source in the message · **Question cards** (§B2.6), with the suggestion **Go with your recommendations**
- B2.1 Six steps: 5 · **Draft** · Writes the template from the plan and the decisions; every section keeps where it came from (§B2.7) · The template beside the chat
- B2.1 Six steps: 6 · **Check** · Checks the draft against the plan, the decisions, the law and drafting basics before showing it (§B2.8) · The reply: what it used, what it decided, what it left out, what to check (§B2.9)
- B2.1 Six steps: Flow · Steps
- B2.1 Six steps: Describe · All six
- B2.1 Six steps: Upload · Understand, Research (for the check only), Draft (the file kept as it is), Check — findings go in the reply as **Things to look at**; Upload still asks nothing about the content
- B2.1 Six steps: Extract · All six; the plan also shows how many contracts have each section
- B2.1 Six steps: Edit with Chat · A small change (rename, reword one clause): Understand, Draft, Check. A change of scope (add a clause, change the jurisdiction, make a version for another country): all six, on the part it touches
- B2.2 The cases Clavia handles: # · Case · Example request · Clavia finds out first · It reads
- B2.2 The cases Clavia handles: 1 · **A known type we don't have** (Describe) · "A mutual NDA for our sales team" · Who will use it (legal only, or the business fills it in) · which side we are · law and language · our positions on the main points (§B2.10) · Similar company templates (style, boilerplate), signed contracts of the type, market samples, the law
- B2.2 The cases Clavia handles: 2 · **An unfamiliar or new type** (Describe) · "A PoC agreement", "licensing our training data to AI developers" · What the document is (confirmed with the person) · what moves, who pays, the main risks · any example they have · the closest template we keep · which rules they think apply · The closest company template, the person's examples, web research only if the person agrees; every point without a source flagged
- B2.2 The cases Clavia handles: 3 · **A new business line, product or market** (Describe) · "Customer agreement for our new managed services" · How it differs from what we sell today · a new template, or an addition to an existing one · business or consumer customers · where it's sold · pricing model · any regulated activity · Our existing main agreement and its schedules, the person's description, the law
- B2.2 The cases Clavia handles: # · Case · Example request · Clavia finds out first · It reads
- B2.2 The cases Clavia handles: 4 · **An existing template in Word or PDF** (Upload) · "Here is our standard MSA" · Nothing about the content (Upload asks nothing): which words become blanks is settled on the blanks card · The file only; every detected blank shown for confirmation
- B2.2 The cases Clavia handles: 5 · **One signed contract** (Extract) · "Use the Acme supply agreement as our template" · Was it on our paper, and was it a good deal for us · which negotiated concessions stay and which go back to our usual position · every deal detail to remove · The contract; our templates to restore our usual positions; a list of every deal detail removed
- B2.2 The cases Clavia handles: 6 · **Many signed contracts** (Extract) · "Build a reseller template from our last 20 reseller agreements" · Which contracts count (dates, region, our paper only) · what "best" means where they differ (most agreed, most recent, market standard) · what to do with outliers · The chosen contracts; per point, how many had which position
- B2.2 The cases Clavia handles: 7 · **A template or precedent plus changes** (Describe with a file, or Edit with Chat) · "Take our UK services agreement and make a consultancy version with milestone payments and no service levels" · Which parts stay and which change · the exact changes · a new template or a replacement · anything in the request that conflicts with the precedent · The precedent; the request
- B2.2 The cases Clavia handles: 8 · **The other side's form, turned into ours** (Describe with the form attached) · "Customers keep sending this procurement form; make our own version" · Which side we are · which of their positions we accept and which become ours · whether we may reuse their wording · The form for structure; our templates for positions; every clause that still favours them flagged
- B2.2 The cases Clavia handles: # · Case · Example request · Clavia finds out first · It reads
- B2.2 The cases Clavia handles: 9 · **Change clauses or positions** · "Raise the liability cap to 2× annual fees and add an AI-use clause" · The exact change · for every deal or only some (then a variant) · knock-on changes (defined terms, cross-references, schedules) · The template; related templates that share the clause
- B2.2 The cases Clavia handles: 10 · **Health check of an old template** · "Our consulting agreement is from 2019. What needs updating?" · What to check (law, market practice, our positions, style) · which jurisdiction · change it, or only report · The template, market samples, the law; no "the law changed" without a source
- B2.2 The cases Clavia handles: 11 · **A change in the law** · "Update our DPA for the new EU transfer clauses" · Which law, from when · the source the person relies on · which other templates are affected · The official text or the person's note; the affected templates
- B2.2 The cases Clavia handles: 12 · **Our side flipped** · "We have a supplier-side SaaS agreement; build a customer-side one for when we buy" · Every clause that must flip (warranties, liability, indemnities, IP, termination, audit, service levels, payment) · how far to push · our buying policies · The source template; market customer-side samples. Never a find-and-replace of party names
- B2.2 The cases Clavia handles: 13 · **Short form from long form, or the reverse** · "A 3-page MSA for deals under $25k" · When the short form is used · which clauses must stay (liability, IP, data, law) · what can go · The long (or short) template
- B2.2 The cases Clavia handles: 14 · **Split into variants** · "One services template for EU customers and one for US" · What drives the split · how the variants stay aligned later · names · The template
- B2.2 The cases Clavia handles: 15 · **Add a companion document** · "Add a DPA to our MSA and an SoW template under it" · How they connect (which wins if they conflict, shared defined terms) · shared fields · official forms that can't be edited · The parent template; official forms word for word
- B2.2 The cases Clavia handles: 16 · **Another jurisdiction** · "An MSA for Germany" (we keep India, US, UK) · Which template to base it on · law and courts · language · our local entity · local law that overrides clauses (liability, termination, consumer rules) · All our templates of the type side by side, the new jurisdiction's law, local market samples; every clause needing local review flagged (example below)
- B2.2 The cases Clavia handles: 17 · **Plain-English rewrite** · "Our terms are 40 pages; make them readable without changing our positions" · Which positions must stay exactly the same · how much of each change the person wants to see · The template; a map of every old clause to its new place, so nothing is dropped silently
- B2.2 The cases Clavia handles: 18 · **Translation or a bilingual version** · "A German version of our English MSA", "our distribution agreement in English and Chinese side by side" · A new template or this one changed · which language wins if they differ · side by side, clause by clause (never a separate translated appendix) · who will check the translation · The template; the company's existing translations of defined terms in its other templates. Always marked as Clavia's translation, never certified
- B2.2 The cases Clavia handles: Case · What Clavia does
- B2.2 The cases Clavia handles: It isn't a template ("draft the contract for the Acme deal") · Asks: a reusable template, or one document from a template (Use Template)?
- B2.2 The cases Clavia handles: A template like it already exists · "You already have <name>. Change it, make a variant, or start a new one?"
- B2.2 The cases Clavia handles: The sources disagree · Shows the disagreement and asks; never averages
- B2.2 The cases Clavia handles: Wording that may be someone else's (a customer's form, a licensed form) · Asks before reusing it word for word
- B2.2 The cases Clavia handles: Confidential details in signed contracts · Removes every one and lists what was removed
- B2.2 The cases Clavia handles: A request that assumes a law Clavia can't find ("the law now requires X") · Asks for the source instead of drafting to it
- B2.2 The cases Clavia handles: A clause likely to be unenforceable or unlawful in that jurisdiction · Says so, with the source; the lawyer decides
- B2.2 The cases Clavia handles: An official form that may not be edited (EU data transfer clauses) · Keeps its wording; fills only what may be filled
- B2.2 The cases Clavia handles: Something Clavia can't hold (a format, a language, a structure) · Says so before drafting
- B2.2a What Clavia settles before drafting any template: # · Point · Typical questions · Need
- B2.2a What Clavia settles before drafting any template: 1 · Purpose and use · What deal is it for? Who fills it in — legal, or the business on its own? A reusable template or a one-off? · Always
- B2.2a What Clavia settles before drafting any template: 2 · Document type and scope · What type? What does it cover and not cover? Does it sit under or beside another document? · Always
- B2.2a What Clavia settles before drafting any template: 3 · Our side · Which side are we? Which of our companies signs? Business, consumer or public-sector counterparty? · Always
- B2.2a What Clavia settles before drafting any template: 4 · Law, courts and language · Which law? Courts or arbitration? Which language, and which wins if there are two? · Always for law and language; courts may use a named default
- B2.2a What Clavia settles before drafting any template: 5 · Where to look · Our templates, signed contracts, the files in the chat, a market standard, a web search? · Always (the **Where should I look?** question, §B2.6)
- B2.2a What Clavia settles before drafting any template: 6 · Balance · Balanced, close to market standard, or strongly in our favour? · Always; a named default (balanced) allowed
- B2.2a What Clavia settles before drafting any template: 7 · Risk positions · Liability cap and exclusions, indemnities, warranties, IP, confidentiality, data protection, insurance, termination · Always when the document allocates risk; from our templates where they exist, else asked
- B2.2a What Clavia settles before drafting any template: 8 · Commercial positions · Pricing model, payment terms, term and renewal, service levels, acceptance · When relevant; often fields
- B2.2a What Clavia settles before drafting any template: 9 · Structure · Schedules? Companion documents? Which document wins if they conflict? · Always, lightly; a named default allowed. Always one full agreement
- B2.2a What Clavia settles before drafting any template: 10 · Blanks · What changes per deal? What is fixed? · Always (the blanks card when a document is the start)
- B2.2a What Clavia settles before drafting any template: 11 · Rules that apply by law · Data protection, consumer law, sector rules, local mandatory law · When relevant — never assumed not to apply
- B2.2a What Clavia settles before drafting any template: 12 · Style · Numbering, defined terms, plain-English level · A named default allowed: the company's own templates
- B2.2a What Clavia settles before drafting any template: 13 · Relation to templates we keep · Replaces, varies, or sits beside which template? · Always when one is involved
- B2.3 Where Clavia's knowledge comes from: # · Source · Used for · Rules
- B2.3 Where Clavia's knowledge comes from: 1 · **The person's words and files in this chat** · What they want · Always wins
- B2.3 Where Clavia's knowledge comes from: 2 · **The company's templates** — published, and drafts the person can see — of this type and of others · The company's positions, wording, defined terms, numbering and style · Named with version and clause
- B2.3 Where Clavia's knowledge comes from: 3 · **The company's signed contracts** in the Repository the person can open · What the company actually agrees in practice ("9 of 12 signed NDAs use three years") · Used in Extract and when building from scratch, or whenever the person picks them on the **Where should I look?** question. Counts only from what was read; no client names in replies unless the person can open them
- B2.3 Where Clavia's knowledge comes from: 4 · **The law** of the jurisdiction · What is required or not allowed · Official sources only (legislation and regulator sites); the section and the date read are named
- B2.3 Where Clavia's knowledge comes from: 5 · **Market-standard samples** · What such documents usually contain, and the usual positions · Recognised publishers only: open standard forms, government and regulator model contracts, bar associations, law firms' published forms, licensed legal content when connected. Never template marketplaces, blogs, forums or undated pages
- B2.3 Where Clavia's knowledge comes from: 6 · **Clavia's own drafting** · Writing clear wording to the plan · Never presented as law or market fact; a section written this way is marked "Drafted by Clavia — check"
- B2.6 Questions use the existing question card: What Clavia needs · How it is asked with the existing card
- B2.6 Questions use the existing question card: **Where to look** · "Where should I look before drafting?" — single choice, the option that fits the request first and Recommended: Your templates and signed contracts · Your templates only · Your templates, signed contracts and a web search · Deep web research as well (takes a few minutes) · Something else. Not asked when the request already says, or only one source exists. Never in Upload.
- B2.6 Questions use the existing question card: **What the document is** (unfamiliar type) · "<one or two sentences on what Clavia thinks it is>. Is that what you mean?" — Yes (Recommended) · Something else (describe it)
- B2.6 Questions use the existing question card: **Nothing reliable found** · "I couldn't find reliable examples of a <type>, so I won't guess what it should contain. How should I go on?" — Upload an example · Describe what it must cover · Draft from general principles (each section then flagged in the reply as drafted by Clavia)
- B2.6 Questions use the existing question card: **The basis of a recommendation** · In the message just above the card, one line per question: "Confidentiality period: your UK NDA says 3 years; 9 of 12 signed NDAs say 3 years, 2 say 5." The option labels stay short. A Recommended option appears only when it has a basis.
- B2.6 Questions use the existing question card: **Going with all recommendations** · A **suggestion** under the message, "Go with your recommendations", and the same words typed in the chat: Clavia takes the recommended answer for every remaining question that has one, and still asks those with no safe default.
- B2.6 Questions use the existing question card: **Leave it as a field** · An ordinary option, where the answer changes from deal to deal
- B2.10 What Clavia knows about each type (worked examples): Point · Usual position Clavia expects to find · Asked when
- B2.10 What Clavia knows about each type (worked examples): Mutual or one-way · Mutual for partnership talks; one-way when only we share · Always, unless the ask says
- B2.10 What Clavia knows about each type (worked examples): What counts as confidential · Everything shared for the Purpose, marked or not · Our templates and the samples differ, or we have none
- B2.10 What Clavia knows about each type (worked examples): Purpose · A field ("evaluating a possible <relationship>") · Whether the purpose is fixed wording or a field
- B2.10 What Clavia knows about each type (worked examples): Standard exclusions (public, already known, developed independently, received from someone else) · Always included · Not asked
- B2.10 What Clavia knows about each type (worked examples): Disclosure required by law · Included, with notice where lawful · Not asked
- B2.10 What Clavia knows about each type (worked examples): Term, and how long confidentiality lasts · Agreement 2–3 years; confidentiality 3 years after each disclosure; trade secrets for as long as they stay secret · Not settled by our templates
- B2.10 What Clavia knows about each type (worked examples): Return or destruction · Included, with a backup and legal-hold exception · Not asked
- B2.10 What Clavia knows about each type (worked examples): Residuals (what people remember may be used) · Left out · Only when we are mainly the receiving side
- B2.10 What Clavia knows about each type (worked examples): Non-solicitation of staff · Not in a standard NDA · Asked: include, and for how long
- B2.10 What Clavia knows about each type (worked examples): Non-compete · Left out · Not asked; shown ✕ with the reason
- B2.10 What Clavia knows about each type (worked examples): Liability cap · No cap for breach of confidentiality · Asked
- B2.10 What Clavia knows about each type (worked examples): Injunctive relief · Included · Not asked
- B2.10 What Clavia knows about each type (worked examples): No licence, no obligation to go ahead, no warranty · Included · Not asked
- B2.10 What Clavia knows about each type (worked examples): Publicity · No announcement without consent · Not asked
- B2.10 What Clavia knows about each type (worked examples): Personal data shared · A reference to our DPA · Asked when personal data may be shared
- B2.10 What Clavia knows about each type (worked examples): Governing law and courts · Our usual, from our templates · We have none, or several
- B2.10 What Clavia knows about each type (worked examples): Type · Points
- B2.10 What Clavia knows about each type (worked examples): MSA · Which side we are · Liability cap and carve-outs · Indemnities · Term and renewal · Payment terms · Service levels (in the MSA or in order forms) · Data protection (DPA) · IP in deliverables · Governing law and disputes · Order of precedence with order forms and SoWs
- B2.10 What Clavia knows about each type (worked examples): DPA · Processor or controller · Sub-processors (approval and objection) · Breach notice time · Hosting region and transfers · Audits · Deletion at the end · Which main agreement it sits under
- B2.10 What Clavia knows about each type (worked examples): SoW · Which agreement it sits under · Fees (time and materials or fixed) · Milestones · Acceptance · Change control · Assumptions and dependencies
- B2.10 What Clavia knows about each type (worked examples): Order Form · Which terms govern it · Fees and billing · Term and renewal · Seats or volumes · Start date
- B2.10 What Clavia knows about each type (worked examples): Notice of Non-renewal · Which agreement and clause it relies on · How it is delivered (matching the notice clause) · The end date · No reasons given
- B2.10 What Clavia knows about each type (worked examples): A type Clavia doesn't know · Found in research (case 2) and shown in the plan message
- B3.4 Every kind of card: What · When · Flow · How
- B3.4 Every kind of card: Where should I look? · Before research, when the sources aren't clear from the request · Describe, Extract, Edit with Chat (change of scope) · Question card · Your templates and signed contracts · Your templates only · …and a web search · Deep web research as well · Something else
- B3.4 Every kind of card: Is that what you mean? · Clavia is not sure what the document is · Describe, Edit with Chat · Question card · Yes · Something else
- B3.4 Every kind of card: Nothing reliable found · No reliable samples, company documents or law for the type · Describe · Question card · Upload an example · Describe what it must cover · Draft from general principles
- B3.4 Every kind of card: The plan · After research · Describe, Extract, Edit with Chat (change of scope) · A chat message in labelled lists (§B2.5); changes typed in the chat
- B3.4 Every kind of card: Card · When · Flow · Answer
- B3.4 Every kind of card: Kind: "What kind of document is it?" · The ask doesn't say · Describe · Needed · the company's main contract types + Something else
- B3.4 Every kind of card: Which part: "Which section do you mean?" · A change could apply to more than one place · Edit with Chat · Needed · likely sections + Something else
- B3.4 Every kind of card: Card · When · Flow · Answer
- B3.4 Every kind of card: Basis: "You already have Mutual NDA v4. What should I base the new one on?" · The company has a published template of that type (none → no card; market standard, and the reply says so) · Describe · Needed · <template> vN (Recommended) · Market standard · Both: ours where we have it, market standard for the rest
- B3.4 Every kind of card: New or version: "You already keep <name>. Make a new template, or a new version of <name>?" · A close template exists · Upload, Extract · Needed · fixed choice
- B3.4 Every kind of card: Permission: "You can't edit <name>. Ask <owner> to add you as an Editor, or make this a new template instead." · "New version" picked by someone who is not the owner, a Legal Admin or an Editor of it · Upload, Extract · Needed · Make a new template · Stop here
- B3.4 Every kind of card: Card · When · Flow · Answer
- B3.4 Every kind of card: Grouping: which files make which templates; files left out with the reason (not signed, other side's paper, amendment without its contract, not a contract, unreadable) · More than one file, or one file holding several agreements; always in Extract · Upload, Extract · Needed · **Build these**; per file *Use it* / *Use it anyway* / *Choose contract*; changes asked in chat
- B3.4 Every kind of card: Which file to follow: "These files differ. Which should I follow?" · Files attached in Describe are of different kinds · Describe · Needed · one row per file, newest Recommended
- B3.4 Every kind of card: Card · When · Flow · Answer
- B3.4 Every kind of card: Our side: "Which side are we?" / "Who shares confidential information?" / "Who will you use it with?" · The type has two sides and the ask doesn't say · Describe · Needed · fixed choice
- B3.4 Every kind of card: Stance: "How balanced should it be?" · Only when it is based on market standard (no company template of that type) · Describe · Needed · Balanced, so the other side signs quickly (Recommended) · Protective of us
- B3.4 Every kind of card: Card · When · Flow · Answer
- B3.4 Every kind of card: Positions chosen by Clavia (§B7.4), e.g. governing law, liability cap, renewal, confidentiality period · Positions the company sets once for every deal, which change the wording most · Describe · Skippable → left as a field · Recommended + alternatives + Leave it as a field
- B3.4 Every kind of card: Card · When · Flow · Answer
- B3.4 Every kind of card: Language: "Which language should <name> be in?" · The ask or files mix languages, a file is bilingual, or a template is made for another country · Describe, Extract · The languages found · Both, side by side — then "Which language wins if the two differ?"
- B3.4 Every kind of card: Jurisdiction: "<file> doesn't say which law governs it. Which jurisdiction is it for?" · No governing-law clause, or two that disagree · Describe with a file, Extract · The likely ones · Leave it as a field
- B3.4 Every kind of card: Clause numbering: "How should clauses be numbered?" · Files use different schemes, or the numbering is broken · Describe with a file, Extract · As your other templates (e.g. 1 · 1.1 · (a)) · Keep it as in the file · Clause 1, 2, 3
- B3.4 Every kind of card: Schedules: "<file> has schedules (Pricing, Service levels). Keep them in the template?" · A source file has schedules or annexes · Describe with a file, Extract · Keep them, values as fields · Leave them out
- B3.4 Every kind of card: Card · When · Flow · Answer
- B3.4 Every kind of card: Which wording wins: "Where the signed versions differ, which wording should <template> keep?" · Contracts in one template disagree · Extract · Skippable → majority · What most of them agreed (Recommended) · The most recently signed · Market standard
- B3.4 Every kind of card: Card · When · Flow · Answer
- B3.4 Every kind of card: Blanks card (§B8.6): which words become blanks · A document is the starting point · Upload, Extract, Describe with a file · Needed · tick, rename, add, Apply
- B3.4 Every kind of card: Replace a field: "What should stand where [<field>] was?" · A field is removed · Edit with Chat · Needed · Its name as text · A value you type · Remove the sentence
- B3.4 Every kind of card: Card · When · Flow · Answer
- B3.4 Every kind of card: Whose words stay: "<Name> changed <section> since. Which should stay?" · Someone types "undo that" and another person has edited the same paragraph since · Edit with Chat · Needed · Their words (Recommended) · As it was before my change
- B4.4 Suggestions after a reply: # · Kind · Examples · Search
- B4.4 Suggestions after a reply: 1 · **Fix a drafting mistake**: a defined term used but never defined, defined twice or unused; a broken clause reference; numbering gaps; party names that differ from the signature block; clauses that contradict each other · "Define Confidential Information" · "Fix the reference to clause 14" · "Make the survival periods match" · No
- B4.4 Suggestions after a reply: 2 · **Add a missing clause** that templates of this type normally have (first the company's own published templates of the type, then market standard, then what the law requires) · "Add a sub-processor clause" (DPA) · "Add a change control clause" (SoW) · "Add an order of precedence clause" (MSA) · Only when the law requires the clause
- B4.4 Suggestions after a reply: 3 · **Update for a change in the law** (an outdated form, a replaced set of standard clauses, a regulator's new required terms) · "Replace the old SCCs with the 2021 SCCs" · Always
- B4.4 Suggestions after a reply: 4 · **Improve a weak clause** (vague, one-sided, a number missing where one is expected) · "Add carve-outs to the liability cap" · "Set a number for the breach notice period" · "Make the indemnity mutual" · Only if it depends on a legal rule
- B4.4 Suggestions after a reply: 5 · **Add a missing field** for a value that changes from deal to deal · "Add a field for the notice address" · "Add a field for the renewal notice period" · No
- B4.4 Suggestions after a reply: 6 · **Turn written text into a field** (a name, date, amount, address or period that changes per deal) · "Make the fee amount a field" · "Make the 12-month term a field" · No
- B4.4 Suggestions after a reply: 7 · **Tidy fields** (unused, duplicated, vaguely named); includes writing in **our own** fixed details only (our company name, registered address) · "Merge Client and Customer fields" · "Rename Date to Effective date" · "Remove the unused Region field" · No
- B4.4 Suggestions after a reply: 8 · **Simplify wording** without changing its meaning · "Simplify the termination clause" · "Split clause 9 into shorter points" · No
- B5.1 Three groups of values: Group · What · On the blanks card
- B5.1 Three groups of values: **A. The deal's own values** · Names of the parties and their legal entity type; addresses; company or registration numbers; contact people, signatories and their titles; dates (effective, start, end, signature); prices, fees, amounts and currencies; quantities (seats, units, hours); product or service names and descriptions specific to the deal; reference numbers (PO, order, envelope ids) · **Ticked** — becomes a placeholder
- B5.1 Three groups of values: **B. Positions that usually stay the same but sometimes change** · Initial term and renewal period; payment days; notice and cure periods; liability cap; governing law and courts; confidentiality period; hosting region; breach notice time · **Unticked**, listed after group A — the person ticks one if it changes from deal to deal
- B5.1 Three groups of values: **C. Standard legal wording** · Definitions, clause text, boilerplate · Never offered
- B6. How Clavia sets a template's details: Detail · Describe · Upload · Extract
- B6. How Clavia sets a template's details: **Name** · From the description (§B7.6) · The file's name, cleaned (§B8.3) · The type, or the type plus the other party's role ("Supplier MSA")
- B6. How Clavia sets a template's details: **Type** · The closest of the company's **contract types, defined in Settings** (the list the Repository also uses), at 50% confidence or more; else **Other**, and the reply says a Legal Admin can add the type in Settings · Same · Same
- B6. How Clavia sets a template's details: **Language** · The language of the description, or the language asked for ("in German") · The document's language · The contracts' language; contracts in different languages make separate templates
- B6. How Clavia sets a template's details: **Jurisdiction** · From the governing law answer or description; blank if left as a field · From the governing law clause; blank if none · Same as Upload, from the wording kept
- B6. How Clavia sets a template's details: **Placeholder Style** · Square brackets · The style the document already uses for its blanks (`{{ }}` → Double braces, `« »` → Merge fields…); square brackets if none or mixed · Square brackets
- B7.2 Step 1 — reading the ask: The person wrote · Clavia does
- B7.2 Step 1 — reading the ask: A clear kind ("A mutual NDA for early partnership talks") · Knows the kind; goes to §B7.3.
- B7.2 Step 1 — reading the ask: A kind outside the company's contract types ("A consulting agreement for contractors", "a PoC agreement") · Case 2 (§B2.2): confirms what it is (**Is this what you mean?**), researches, then plans and asks. Filed under **Other**; the reply says a Legal Admin can add the type in Settings. Never turns it into an MSA or another type silently. (Fixes the design, which made any unknown kind a short-form MSA.)
- B7.2 Step 1 — reading the ask: A type we keep, for a new jurisdiction or variant ("an MSA for Germany") · Case 16 (§B2.2): compares the company's templates of the type, reads the new jurisdiction's law and samples, then writes the plan message with Kept / Changed / Added / Leaving out.
- B7.2 Step 1 — reading the ask: Too little to know the kind ("contract", "template") · Asks **Kind** first (§B7.4).
- B7.2 Step 1 — reading the ask: Several templates at once ("an NDA and a DPA") · Makes the **first** one, and says: "I'll make the NDA here. For the DPA, please start a new chat."
- B7.2 Step 1 — reading the ask: Not a template ask ("review this contract", "what's our NDA position?") · Does not draft. Says "This makes templates. For that, start a new chat." with a suggestion "Open New Chat". Nothing is made.
- B7.2 Step 1 — reading the ask: A specific deal ("NDA with Northwind for 3 years from 1 Dec") · Drafts the **template**; Northwind, the date and other group-A values stay fields; 3 years is written in as the confidentiality period (group B, stated). The reply says what was left as fields and offers "Use this template for Northwind" only once it is published (as a note, not a button).
- B7.2 Step 1 — reading the ask: A language ("…in German") · Drafts in that language; Language = German.
- B7.2 Step 1 — reading the ask: Files only, no words · Treats the files as the description: reads them for kind and wording (§B7.7).
- B8.4 What happens with each kind of file: The file is · Clavia does · Said in the reply
- B8.4 What happens with each kind of file: A **blank template with blanks marked** (`[ ]`, `{{ }}`, `____`, `[•]`…) · Keeps the wording and formatting; each marked blank becomes a placeholder (§B5.1); suggests group-B values unticked · "<Title> is a <type>. N blanks are already marked."
- B8.4 What happens with each kind of file: A **template with no blanks marked** (generic wording, "the Customer") · Suggests group-A and group-B values as placeholders · "Nothing is marked as a blank yet, and I'd turn M details into fields."
- B8.4 What happens with each kind of file: A **filled-in or signed copy** (party names, dates, signatures) · Uses it; every deal value is a ticked suggestion; signatures and certificate pages are removed · Warning: "<Title>: filled in. Its names, dates and amounts are suggested as fields."
- B8.4 What happens with each kind of file: A **PDF** (with text) · Converted to Word for the template · Warning: "<Title>: a PDF. Check the formatting came across."
- B8.4 What happens with each kind of file: A **scan** (PDF of images) · Text recognition, as the Repository does · Warning: "<Title>: a scan, read with text recognition. Check the wording."
- B8.4 What happens with each kind of file: A file **with tracked changes or comments** · Uses the text with every change accepted; Word comments are not kept · Warning: "<Title>: it had tracked changes. I used the text with every change accepted."
- B8.4 What happens with each kind of file: **Several agreements in one file** · One row per agreement on the grouping card (§B8.3) · —
- B8.4 What happens with each kind of file: **Not a contract** (a memo, policy, guide) · Left out · On the card: "it doesn't read like a contract"
- B8.4 What happens with each kind of file: **Password protected** · Left out · "it is password protected. Remove the password and add it again."
- B8.4 What happens with each kind of file: **Cannot be opened** · Left out · "it could not be read"
- B8.4 What happens with each kind of file: **The same document twice** under different names · One template · On the card: "<file B> is the same as <file A>"
- B8.4 What happens with each kind of file: **In another language** · Wording kept; Language set; its own template · —
- B9.2 Checks before anything is built: The file is · Clavia does · Where it shows
- B9.2 Checks before anything is built: From the **Repository** · Already signed; not checked again · —
- B9.2 Checks before anything is built: From anywhere else, **signed by every party** (the Repository's signature check) · Used · —
- B9.2 Checks before anything is built: **Not signed by every party** · Left out unless the person says *Use it anyway* · Grouping card
- B9.2 Checks before anything is built: **On the other side's paper** (their name or logo in the header or footer, their form name in the title, or our company in the counterparty's role throughout) · Left out unless the person says *Use it*; when **all** of a template's contracts are theirs, it is built from their wording and the card says so · Grouping card
- B9.2 Checks before anything is built: An **amendment, side letter or renewal notice** · Shown on the grouping card under its main contract ("Northwind MSA (with Amendment No. 1)") and read with it. Its contract not in the set, or not clear which one: under Left out, "I couldn't tell which contract it changes", with **Choose contract** · Grouping card
- B9.2 Checks before anything is built: **Cannot be read** · Left out · Grouping card
- B9.2 Checks before anything is built: A **scan** · Text recognition, then the checks · —
- B9.2 Checks before anything is built: **Every file** left out · Nothing built · "None of these could be used:" + list
- B10.3 What Clavia does with each kind of ask: The person asks · Clavia does · Reply (shape)
- B10.3 What Clavia does with each kind of ask: **Reword a clause** ("make confidentiality mutual", "shorten the indemnity") · Rewrites that clause only, in the template's language and jurisdiction · "Changed **<section>**: <one-line summary of what changed>."
- B10.3 What Clavia does with each kind of ask: **Add a clause or section** ("add a non-solicitation clause") · Researches it for this template's type and jurisdiction (§B2.3); asks the decisions it raises with question cards ("How long?" — 12 months (Recommended, market standard · 3 of 4 samples) · 6 months · Leave it as a field); writes it in the company's style; places it where such clauses go (before governing law and signatures); deal values become fields. Any rule of the jurisdiction it found is cited; anything it couldn't confirm is under **Please check** · "Added **<heading>**, with N new fields. Based on <sources>. Read it before it's published."
- B10.3 What Clavia does with each kind of ask: **Change the jurisdiction, or make a version for another country** ("make this work for Germany") · Asks first: **"Make a new template for Germany, or change this one?"** — A new template (Recommended) · Change this one. Then runs all six steps as case 16 (§B2.2) · As §B2.9
- B10.3 What Clavia does with each kind of ask: **Ask what's missing** ("what else should an NDA have?") · Researches; answers with a list, each item with its basis; changes nothing; offers the items as suggestions · A list with sources
- B10.3 What Clavia does with each kind of ask: **Remove a section** · Removes the heading and its paragraphs; fields used only there are removed too · "Removed **<heading>** and its N paragraphs. <Fields> were only used there and are removed too."
- B10.3 What Clavia does with each kind of ask: **Move a section** · Moves it · "Moved **<heading>** after **<heading>**."
- B10.3 What Clavia does with each kind of ask: **Add a field** ("add a field for the notice address") · Puts the placeholder where it belongs; if there is no clear place, adds it to the most relevant paragraph and says which · "Added **[Notice address]** in **<section>**."
- B10.3 What Clavia does with each kind of ask: **Rename a field** · Renames it everywhere · "Renamed [Counterparty] to [Other party] in N places."
- B10.3 What Clavia does with each kind of ask: **Remove a field** · Asks what should stand instead (question card, §B10.4) · —
- B10.3 What Clavia does with each kind of ask: **Turn written text into a field** ("make the 30 days to pay a field") · Replaces every matching value with a new field · "**[Payment days]** now stands where 30 days was, in 2 places."
- B10.3 What Clavia does with each kind of ask: **Write a value in** ("write England and Wales into governing law") · Replaces the field with the value everywhere · "Governing law now reads England and Wales; the field is gone."
- B10.3 What Clavia does with each kind of ask: **Change a written value** ("make the cap 24 months") · Changes it · "Liability cap is now 24 months of fees."
- B10.3 What Clavia does with each kind of ask: **Rename the template** · Renames it (published names must be unique: a clash is refused) · "Renamed to **<name>**." / "<name> is already a published template's name. Pick another."
- B10.3 What Clavia does with each kind of ask: **Change Type, Language, Jurisdiction or Placeholder Style** · Sets it, as in Details · "Type set to DPA." — Language: setting it to another language than the wording is in asks first: "The wording is in English. Translate it into German, make it bilingual, or only change the label?"
- B10.3 What Clavia does with each kind of ask: **Translate, or make it bilingual** ("make a German version", "add French beside the English") · Asks first: **"A new template in German, or change this one?"** — A new template (Recommended) · Change this one. For bilingual: **"Which language wins if the two differ?"** Then translates clause by clause, side by side when bilingual, defined terms translated once and used the same way throughout, and writes the "which language wins" clause in · "Translated into German: N sections. This is my translation, not a certified one; have a lawyer fluent in German check it." — also listed under **Please check**
- B10.3 What Clavia does with each kind of ask: **Several changes in one message** · Does all of them; lists each · One line per change
- B10.3 What Clavia does with each kind of ask: **A question about the template** ("what's our cap?", "where's the governing law?") · Answers; highlights the place; changes nothing · Answer, no "Saved…" line
- B10.3 What Clavia does with each kind of ask: **Use a file's wording** (file attached: "use the termination clause from this") · Reads it (PDF, DOC, DOCX); takes what is asked; deal values become fields · As for a reword or add
- B10.3 What Clavia does with each kind of ask: **Undo** ("undo that", "put it back") · Puts back the draft as it was before Clavia's last change, if nobody has changed those paragraphs since; otherwise asks which to keep · "Put back <section> as it was."
- B10.3 What Clavia does with each kind of ask: **Publish, send for approval, archive, delete, share, change owner or status** · Does nothing · §B11.5
- B10.3 What Clavia does with each kind of ask: **Make a document** ("draft one for Brightwell") · Does nothing to the template · "This chat changes the template. To make a document from it, use Use Template once it's published."
- B10.3 What Clavia does with each kind of ask: **Something unrelated** ("review this NDA") · Does nothing · "This chat changes the <name> template. For that, start a new chat."
- B10.3 What Clavia does with each kind of ask: **Unclear which clause or field** · Asks (§B10.4) · —
- B10.3 What Clavia does with each kind of ask: **Not understood at all** · Changes nothing · "I couldn't tell what to change. Say which clause or field, and what it should say." + suggestions
- B11.1 Chat lines: When · Message
- B11.1 Chat lines: Kind unclear · "What kind of document should it be?"
- B11.1 Chat lines: Counts before questions · "One question before I draft it." / "Two questions before I draft it. Only the first is needed; skip the rest and they stay as fields."
- B11.1 Chat lines: Needed question skipped by typing · "I need this one before I can draft it."
- B11.1 Chat lines: Fixed choice answered with other words · "Pick one of the options above."
- B11.1 Chat lines: Not a template ask (Describe) · "This makes templates. For that, start a new chat."
- B11.1 Chat lines: Another template asked for · "I'll make the <first> here. For the <second>, please start a new chat." / "For another template, please start a new chat."
- B11.1 Chat lines: Kind outside the types · "<Kind>s aren't one of your contract types, so I filed this under Other. If you need the type, ask a Legal Admin to add it in Settings."
- B11.1 Chat lines: Deal name in a description · "<Name> is left as a field, since it changes from deal to deal."
- B11.1 Chat lines: Blanks card, other words typed · "Untick or rename them in the list above, then Apply. Or say “apply” and I'll use the list as it is."
- B11.1 Chat lines: Not understood (Edit) · "I couldn't tell what to change. Say which clause or field, and what it should say."
- B11.1 Chat lines: Change saved (Edit) · "Saved in the draft, not yet published."
- B11.1 Chat lines: Archived (Edit) · "This template is archived. Restore it to a draft to change it."
- B11.1 Chat lines: Commenter · "You can comment on this template but not change it."
- B11.2 File messages: When · Message
- B11.2 File messages: Wrong file type added · "Only PDF, DOC or DOCX files can be added" / "N files weren't PDF, DOC or DOCX"
- B11.2 File messages: Same file twice · "That file is already here" / "N files were already here"
- B11.2 File messages: Unreadable · "<file> could not be read."
- B11.2 File messages: Password protected · "<file> was not used: it is password protected. Remove the password and add it again."
- B11.2 File messages: Not a contract · "<file> was not used: it doesn't read like a contract template."
- B11.2 File messages: Grouping card · "I'd make N templates from these M files:" + one line per template + "Left out:" with reasons and *Use it* / *Use it anyway* + **Build these**
- B11.2 File messages: No permission for a new version · "You can't edit <name>. Ask <owner> to add you as an Editor, or make this a new template instead." + **Make a new template** · **Stop here**
- B11.2 File messages: Amendment (Extract) · "<file> was not used: it changes another contract, so it isn't a template on its own."
- B11.2 File messages: Nothing usable · "None of the files could be used:" + list

## Answers in chat, 2026-11-26 (Hitansh Chandra, for the PM team)

Each answer is the person's choice, as given, under the question it answers.

- How should the Templates prototype be added to the repo's prototype/ folder? "Pull Templates from the build" (take the Templates code out of the clavia-ten build and fit it into prototype/src)
- Who decides for the PM team on this feature? "Me (Hitansh)"
- The description changes two earlier PM decisions (dec.2026-10-31.legal-template-is-the-library: a Legal Admin approves a template by making it live; the four kinds agreement, addendum, order form, letter). Replace them? "Replace both (Recommended)": the owner or a Legal Admin publishes, with no approval in this version; Draft / Published / Archived and versions replace the live switch; contract types (the seven plus Other) replace the four kinds.
- The points the behaviour note (~/clavia-templates-agent-behaviour.md, section 12) lists as "Proposed 26 Nov after legal-team feedback (to confirm)": the six steps, the 18 cases, the 13 points settled before drafting, the order of sources, the plan as a chat message, the check before showing, and Upload's Things to look at. Are they confirmed? "Confirmed, write as decided"
- How thorough should the book run be? "Full run (Recommended)"
- One pull request or two? "Two (Recommended)": one for the book, one for the prototype.
- Where should Part B (how Clavia behaves when it makes and changes templates) go? "Both". Read as: what is about templates lives in part-3-templates; what every chat shares and Templates reuses (the question card, working steps, suggestions after a reply, one message at a time) lives in part-1-chat, changed only where this description says; each part links to the other, and no rule is written twice.

## Plan check in chat, 2026-11-27 (Hitansh Chandra, for the PM team)

Each answer is the person's choice or words, as given, under the question it answers (plan-templates.md §15).

- The thing and action lists (five things: the template, its versions, fields, suggested changes and comment threads; 34 actions in Templates and 2 in Chat; create removed; reclaim as version renamed restore into the draft), and full depth for all ten features: "Yes, as listed (Recommended)"
- Where template comment threads belong: "In Templates (Recommended)": a template-comment folder in part-3 with its own actions; how they are stored is a question for engineering.
- Where the contract-type list lives: "Till the time we build settings, please take them from repository. But keep note for future please."
- Three older PM rows that say the opposite of this request:
  - (a) dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder, a Word save makes a new version. Asked "Is the a) for Template or Intake?" and "I want to understand, how does this happen in intake?"; told that since 5 Nov Intake puts Word changes on the same version and makes a version only from an upload or Save as Version. Then: "Into the draft; Publish makes versions (Recommended)": Word changes go into the template's draft and only Publish makes a version; the shared library folder for the Word files stays.
  - (b) part-1's canvas rule that a template from precedents follows the newest one: "yes" (the request wins: Extract's "What most of them agreed").
  - (c) part-4's answered q.legal-template-request-type-picks-nothing, "the map decides": "Submit with AI, upload both should both be able to understand the type". Confirmed reading: the fixed request-type map goes; whether a request comes through Submit with AI or as an uploaded document, Clavia works out its type (and side, jurisdiction, language) and offers the published template that fits, asking with a card when more than one could fit: "Yes, that's it"
- The not-written list (change owner, Unpublish, In Approval and the approval flow, compare versions, field types, contract types in Settings, a list of drafted documents, changing many templates at once, fallback clauses, notifications, and the prototype's Keep All, Analyzing upload path, playbook wording option and hidden Details rows): "Agreed (Recommended)"

## More answers in chat, 2026-11-27 (Hitansh Chandra, for the PM team)

- Asked "just wanted to check if in list view can the editors share or not?"; told that list Share is the owner or a Legal Admin only, while a chat Admin (an Editor) may now share from the chat. Should these match? "Editors share in both (Recommended)": an Editor may share from the list's Share as well as from the chat, since both write the one share list.
- q.legal-template-the-model-sees-what (what goes to the model in a template flow, and whether the provider keeps any of it): "Let devs decide". The question stays open and goes to the engineering team.
- q.legal-template-which-research-service (which web and legal search Clavia uses): "Leaving this decision for the devs to make". The question stays open and goes to the engineering team.
- The 7 open questions about how data is stored (q.legal-template-comment-store, q.legal-template-suggestion-store, q.legal-template-version-is-its-own-row, q.legal-template-field-stays-in-the-row, q.legal-template-where-the-share-list-lives, q.legal-template-wording-is-kept-as, q.legal-template-activity-store-and-keep): "Yes, engineering decides (Recommended)". They go to the engineering team, with the book's recommended option as the starting point.
- The smaller two-way questions: "Go through them now".
- On every Word case (asked on Clavia changing a draft that is open in Word): "For all wrod related cases, we shiuld follow the way things are bing done in Intake (would be updated in 2-3 days)... for now a". Every Word behaviour of templates follows Intake's Word behaviour; Intake's update is expected within 2-3 days, and the template rules follow it once it lands.
- On Use Template and its questions (asked on q.legal-template-download-filled-name-and-message, q.legal-template-open-in-word-fallback-activity, q.chat-thread-a-template-draft-ask-in-a-chat, q.legal-template-fill-with-clavia-open-points, q.legal-template-make-a-draft-after-it-is-archived, q.legal-template-make-a-draft-open-points, q.legal-document-add-how-a-blank-is-matched, q.legal-document-add-which-document-a-template-draft-joins, q.legal-request-submit-with-ai-their-paper-gets-no-template, q.legal-request-which-template-the-first-pass-offers): "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD and it would have already been handled there. So we should not do any extra handling from our end". Read as: section 12 (Use Template) is not written by this feature; what turns a template into a document is the Intake part's, as it already stands; the Intake-side questions this run opened about drafting from a template are not this feature's either. Open in Word's no-editor fallback follows Intake's Word behaviour (the Word rule above).
- The ten load-and-cost questions (q.feat-template-describe-load-and-cost, q.feat-template-edit-with-chat-load-and-cost, q.feat-template-extract-load-and-cost, q.feat-template-page-load-and-cost, q.feat-template-review-load-and-cost, q.feat-template-upload-load-and-cost, q.feat-template-word-and-download-load-and-cost, q.feat-templates-library-load-and-cost, q.feat-templates-list-load-and-cost, q.feat-use-template-load-and-cost): "Batch 11 - let devs decide". They stay open, for the engineering team.
- On the Chat part (asked on q.canvas-which-card-kinds-open-beside-the-conversation): "What is a contract card, where does it open? Not related to template right? For the chat section as well, we should only stick to the ases around creating template,nothing else ... so accordingly tell what have we considered from where and accordignly we can skip the clarifying questions given those parts would be covered in the chat section of prd". Read as: this run changes the Chat part only where creating and changing templates needs it; questions about chats in general (q.canvas-which-card-kinds-open-beside-the-conversation, q.chat-thread-ask-send-is-off-in-every-chat, q.chat-turn-every-reply-offers-follow-ups, q.chat-turn-build-a-deck-which-template, q.chat-thread-seed-waits-for-templates-and-projects) are not this feature's.
- The Slack form's words for a picked template that is gone ("no longer there", 21 Nov) changed to the Templates request's "no longer available", so every form says the same: "\"no longer available\" (Recommended)".
- Naming "An MSA for Germany" (B7.6 gives "MSA", B2.9's reply says "MSA (Germany)"): "\"MSA (Germany)\" (Recommended)": the country or language is added in brackets when the template is made for one.
- Stance ("How balanced should it be?"), marked Needed in B3.4 while B7.4 says only side or role questions must be answered: "Skippable (Recommended)": skipping uses the recommended Balanced, and Clavia says so in its reply.
- Asked whether the 20-contract limit also caps Extract, where the person picks the contracts (35 picked): "All the picked ones (Recommended)": the limit of 20 applies only when Clavia researches the Repository by type; Extract reads every contract the person picked.
- q.legal-template-drafts-made-and-its-line-from-intake and q.legal-template-field-from-for-intake: "Leave 12 and 13 - belong to intake". They stay open, for the Intake part's owners.
- On what the chat shows while Clavia waits for Word to close (q.legal-template-what-the-chat-shows-while-clavia-waits-for-word): "There would be live sync".
- New, 27 Nov: "apart from publish, every change by an agent would also be considered as a new version. so we need to update that as well."
- New, 27 Nov: "in settings we would have the option to either edit in word or in Clavia. Both can never be done, so that solves a few problem. The only case where things still get a bit messy is more than one editing in word or clavia together (which google and mircsoft also dont solve seemlessly)". Asked to check the app: https://app-7d0745e1e831-qa.tensor-qa.unifyapps.com/playbooks
- How a template with no chat opens in Edit with Chat (a clone, an older template, a chat deleted from History): "Same as Playbooks (Recommended)": "Opening this chat…", then an empty "Ask Clavia" chat with the template beside it; the first message links it; a deleted chat's link is cleared; no opening line (this replaces B10.1's opening turn).
- Agent changes and versions: "Recommended answer, can we also update the same for Playbook?": each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number. (The Playbook half is a separate change to the Playbooks part.)
- The edit-mode setting: "One company setting (Recommended)": Settings › Templates, set by a Legal Admin, for every template. Word mode: the wording is read only in Clavia and edited in Word (Editors in Reviewing). Clavia mode: typed in Clavia, and Open in Word becomes Download. In both, Edit with Chat changes still land, with live sync to Word.
- Several Editors in the one Word file, and who sees suggested changes: "In both places let it behave the way Word does": every tracked change is seen by everyone who can see the draft, in Word and in Clavia (this replaces "each Editor sees their own").
- Clavia changing a template open in Word: "Yes, live sync (Recommended)": the change is made at once and syncs into the open Word file; this replaces the earlier "for now" answer that Clavia waits until Word closes.
- Upload with several files: "Group as Extract does (Recommended)": files of the same contract type, language, jurisdiction and side are offered as one template on the grouping card (the person can split them there); where their wording differs, Clavia asks which to keep, as Extract does. This replaces B8.3's "In Upload, each file normally becomes its own template".
- Upload when the context note (or the ask) needs research, e.g. "make sure the data clauses meet GDPR": "In case of upload they should ask if they want to upload the structure of original template because new suggestions look different or whther they would do themselves or they just need to replae placeholders. But make sure these sugestions are exhaustive, crisp and easy to understand." Read as: Clavia researches what was asked, then asks with a card how to go on — keep the original template's structure and wording as uploaded (its suggestions then only listed), apply Clavia's suggested changes, the person makes the changes themselves (Clavia lists them), or only replace placeholders — and its suggestions are exhaustive, crisp and easy to understand.
- Word mode, actions in Clavia (accept or reject a suggestion, Restore this version, rename or delete a field or placeholder, change the placeholder style): "Yes, they sync into Word (Recommended)": they still work in Clavia and sync into the Word file live; only typing the wording happens in Word.
- The Word file and suggestions: "Yes, both (Recommended)": the file shows every waiting suggestion as a tracked change; the owner or a Legal Admin may accept or reject in Word (Editors cannot), and it syncs back to Clavia.
- Version numbers before the first Publish: "v1, v2, v3; publish v3 (Recommended)": the template Clavia made is v1, each Clavia change saves the next (v2, v3), and the first Publish puts the latest in use ("Publish v3").
- Playbooks: "can we also update the same for Playbook?" (that every change by an agent saves a version) — to be done as a separate change to the Playbooks part.
- Word mode with no SharePoint connection: "Word mode needs it (Recommended)": Word mode cannot be picked until SharePoint is connected (the setting says "Connect SharePoint first"); if the connection drops later, editing falls back to Clavia until it is back.
- A Clavia version while someone has the template open in Word: "Yes, all synced so far (Recommended)": with live sync the version holds the draft as it stands, including the Word edits synced so far; edits still in progress go into the draft for the next version.

## Edit-mode scenarios and permissions, 27 Nov (Hitansh Chandra, for the PM team)

- Asked how an Editor suggests in Word mode without Word: "Lets change the permissions of Editor, they would be able to edit in word as well as Clavia. The commenter would only be able to see in Clavia, with open in word either not visible or staying disabled. Also the settings of either word or clavia does not affect us much: 1. If Clavia - then there would be native docx editor which would have all major functionalities from word, and everything can be don through the artefact or the chat via agent. 2. If word - then adding tags / placeholder inside clavia wont be possible through artefacts, basically no changes in the clavia artefaxct. But we can still change using the chat via agent.. so thats fine"
- Editors' edits: "Direct edits, no suggestions": Editors edit the draft directly in both places, like the owner and Legal Admins; suggested changes then come only from Word's own tracked changes when someone turns them on; accept and reject stay with the owner and Legal Admins.
- Word mode, what stays in Clavia: "None: read only", then "Yes, only content is read only (Recommended)": in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only; Publish, Versions (view and restore), Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work; content changes are made in Word or by asking Clavia in the chat.
- Editor in Word switching off tracking or accepting: "Trust Word as it is".
- Fields in Word mode: "Brackets in Word, plus Clavia (Recommended)", read with the answer above: a name typed in brackets in Word makes a field when it syncs; in Clavia a field comes through the chat (Clavia), not the template's own controls.
