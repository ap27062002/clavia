# Clavia Editor — Product Requirements

Status: draft for PM review · 4 December 2026
Behaviour reference: the editor in this prototype (`src/editor.js`)
UI reference: the "Document editor" screen of the Clavia reference prototype

This is written from the prototype. Under the repo rules, prototype behaviour is not decided
until a PM confirms it, so treat section 9 as the questions to answer before this goes into
the product book (`prd/`).

## 1. Problem
A redline made in chat has to leave for Word to be read, changed and sent back. The review,
the playbook reasons and the conversation end up in three places.

## 2. Goal
A lawyer can read, change, review, discuss and export an agreement inside Clavia, beside the
chat that produced it.

**Success looks like:** a redline is accepted or rejected change by change, commented, and
exported as a Word file with real tracked changes, without opening another editor first.

## 3. Users
- **Reviewing lawyer** – works through Clavia's and the counterparty's changes.
- **Drafting lawyer** – finishes a draft made from a template.
- **Colleague** – reads, comments, replies, takes an assigned comment.

## 4. Where the editor appears
| Surface | Layout | Default panel tab | Default mode |
|---|---|---|---|
| Redline from chat | chat, page, panel | Playbook | Suggesting |
| Draft from a template | chat, page, panel | Changes | Editing (latest version), Viewing (older) |
| Request document (Intake) | page, panel | Playbook | Suggesting if live, else Viewing |
| Standalone (`#editor`) | drawer with page and panel | Changes | Suggesting |

## 5. Layout
1. **Head:** document name, version, mode switch, Export, close.
2. **Toolbar (one row, over the page):** undo, redo · zoom · style, size · bold, italic, underline, strikethrough · bulleted list, numbered list, align · link, comment, Insert, Layout. Font, text colour and clear formatting sit under **Style**; indent under **Align**; show/hide panel, expand and document details under **Zoom**.
3. **Page:** beside the chat it reflows to the column; standalone it is a paper page with zoom. A bar marks every paragraph with a change; a bubble marks every commented one.
4. **Panel:** tabs **Playbook**, **Changes (n)**, **Comments (n)**. One tab at a time. It can be hidden.

## 6. Requirements

### 6.1 Modes
- ED-01 **Editing:** changes go straight into the text.
- ED-02 **Suggesting:** typing, deleting, cutting and pasting are tracked as insertions and deletions under the author's name.
- ED-03 **Viewing:** nothing can be changed, accepted, rejected or commented.
- ED-04 **Show clean copy** hides markup while reading. It changes no content.

### 6.2 Formatting and structure
- ED-10 Undo and redo cover typing, tracked changes, accept, reject and inserts. Keys: ⌘Z, ⇧⌘Z, ⌘Y.
- ED-11 Font (6), size (8–36), colour (7), bold, italic, underline, strikethrough, alignment, bulleted list, indent, clear formatting.
- ED-12 Styles: Normal, Title, Heading 1, Heading 2, Clause, Sub-clause, Sub-sub-clause. Numbering (1, 1.1, 1.1.1, (a), (i)) comes from the style and renumbers itself. Tab / ⇧Tab changes level.
- ED-13 Paste is plain text.
- ED-14 Zoom 50–200% and fit to window.
- ED-15 Link: select words and give an https or mailto address.

### 6.3 Insert and layout
Both menus show one row per item, with a second panel opening beside the row.
- ED-20 **Insert:** clause library (browse, save selection); break (page ⌘↵, section, continuous section, column); table up to 8 × 10, table of contents.
- ED-21 Header, footer and page number, with their presets, edit and remove.
- ED-22 **Layout:** margins (Normal, Narrow, Moderate, Wide), orientation (Portrait, Landscape), size (A4, US Letter), columns (1–3), line spacing (1.0, 1.15, 1.5, 2.0). Each row shows its current value.
- ED-23 Defined term: marks the selected words as a term linked to the definitions section.
- ED-24 Footnote: a number at the cursor and a note at the end of the document.

### 6.4 Tracked changes
- ED-30 A replacement is one change. Each card shows author, kind (Replaced, Inserted, Deleted), time, the words around it, the clause, and the justification when there is one.
- ED-31 Previous / next moves through changes and scrolls the page to each.
- ED-32 Filter by Clavia, counterparty, or you.
- ED-33 Accept or reject one change, or all that the filter shows.
- ED-34 The cards are always read from the page, so list and page cannot disagree.

### 6.5 Comments
- ED-40 Comment on a selection, on the word at the cursor, or on the document.
- ED-41 Threads with replies; @mention a person; assign.
- ED-42 States Open, Replied, Resolved; reopen; delete thread. Filter by state and assignee.
- ED-43 Clicking a comment lights its words; clicking the margin bubble opens the thread.

### 6.6 Selection actions
- ED-50 Selecting text offers bold, italic, underline, Comment, Save clause, Ask Clavia.
- ED-51 **Ask Clavia** sends the instruction, the clause name and the quoted words to the chat. With no chat attached it cannot be sent, and says so.

### 6.7 Clause library
- ED-60 Clauses grouped by agreement type, with search; a new type can be added.
- ED-61 Insert at the cursor; tracked when Suggesting.
- ED-62 Save a selection as a clause, with name, type and sharing.

### 6.8 Playbook panel
- ED-70 Playbook name, a count by severity, search, one row per position, and the clauses the playbook does not cover.
- ED-71 Opening a row shows the reason, the position, and Apply / Undo, and scrolls to the clause.
- ED-72 Apply writes a tracked change by Clavia. A missing clause is added as a new paragraph. Not available in Viewing.

### 6.9 Export
- ED-80 Type: with tracked changes, or clean copy.
- ED-81 Format: Word (.docx, with Word's own tracked changes), PDF (through the print window), web page, plain text.
- ED-82 Style and page: a built-in style or the formatting of an uploaded .docx; US Letter or A4; file name.

## 7. States
| State | What the person sees |
|---|---|
| No changes | "No tracked changes left." |
| Filter matches nothing | "No changes by this author." |
| No comments | Prompt to select words and choose Comment |
| Viewing | Toolbar dimmed; changes read-only with a line saying why |
| Panel hidden | Page takes the width; one button brings the panel back |

## 8. Not in this version
Real-time co-editing; saving to a server; tracking of formatting changes; comparing two uploaded files inside the editor; the Word add-in (separate prototype).

## 9. Known gaps and PM questions
1. Formatting changes, new paragraphs and table, header, footnote or defined-term inserts are **not tracked** in Suggesting. Should they be? Orientation, size and line spacing are not carried into the Word export.
2. Comments are **not written into the exported Word file**. Required for launch?
3. Nothing is saved after reload except template drafts held in the page. What is stored, and when?
4. Who may accept or reject: anyone who can open the document, or only the owner? (permissions, one-way door)
5. What history is kept for accept, reject and delete thread? (history and privacy)
6. Two people editing at once: block, merge, or last write wins?
7. "Ask Clavia" and Apply return prepared wording here. What may the agent change without confirmation?
8. Version label: what creates v2?

## 10. Acceptance checks
- A tracked replacement shows as one card; accepting it leaves only the new words.
- Reject all in a filtered list leaves other authors' changes untouched.
- In Viewing, no control changes the document.
- An exported tracked .docx opens in Word with the same changes pending.
- Every function in 6.2 and 6.3 is reachable from the toolbar at any width.

## 11. Templates
The template editor carries the same toolbar, modes and Changes / Comments panel.
- ED-90 Modes: Editing (default), Suggesting, Viewing.
- ED-91 In Suggesting, changes are tracked **per paragraph**: when the person leaves a paragraph, removed and added words are marked in it and listed in Changes. Accept or reject one, or all.
- ED-92 Comments tab shows the template's own comments.
- ED-93 Formatting, colour, highlight, lists, alignment and page breaks are kept and go into "Open in Word".
- ED-94 Fields stay as fields through every change.

Differences from the document editor: no Playbook tab, tables, headers, footers or footnotes; tracked words export as plain marked text, not as Word's own tracked changes. Open: should drafting from a template use pending suggestions or the accepted wording? Today it uses the new words.
