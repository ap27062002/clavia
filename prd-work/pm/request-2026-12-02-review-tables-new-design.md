---
who: Hitansh Chandra
date: 2026-12-02
---

# Request 2026-12-02: Review tables, brought in line with the new design

From: the PM team (in chat, 2 Dec 2026)
Change to: part-10-review-tables (written from request-2026-11-30-review-tables.md and its answer rounds)
New design: https://claude.ai/artifact/3DEHDWH7zJBGLsTGCPbSXd (the review tables part of the Clavia prototype, 2 Dec 2026)

The PM asked for every part of the PRD to be checked against the new design, from both the details and the design point of view. Each difference was then decided one by one, as listed below.
Where this request and the 30 Nov request disagree, this request wins.
Where the design and this request disagree, this request wins. The design will be updated to match.

## Decisions

1. **Share roles.** Keep Edit, Review and View. The design shows only Owner, Editor and Viewer; the Review role stays, because assigning rows needs it.
2. **General access.** Keep Restricted, or Everyone in Legal. Review tables stay Legal-only; there is no "Anyone at the company".
3. **Repository and Vault.** In PM words: "Currently we have Repository (which only has signed docs)... in future we would also have Vault (all type of docs)... so currently we can only import from repository but cannot save it to repository. In future we would be able to import from Vault as well save to Vault."
   - So today: add documents from the Repository, and there is no save to the Repository.
   - Save to Vault and anything else about the Vault is later work, hidden until the Vault exists.
4. **Archive.** Keep it as the PRD has it:
   - Archive and Restore are in the list's row ⋯ menu, for the owner and Legal Admins.
   - An archived table is read only.
5. **Removing rows and columns.**
   - Remove from table (one row or the ticked rows) and Delete column happen at once, with an Undo message that stays 10 seconds. They no longer ask first.
   - Deleting a table still asks first and is for good (dec.2026-11-30.a-review-table-delete-is-for-good stands).
6. **Preview on 5 stays** as the PRD has it. The updated design for preview comes on 3 Dec 2026; leave the preview rules as they are until then.
7. **No table versions.** A change made by chat is not "saved as a new version"; there is no Versions list.
8. **Start in chat is question-first.** New review table › Start in chat opens a page:
   - Its title is "What do you want to find out?", with the line "Ask a question about your contracts. Clavia finds the ones that matter, sets up the columns and answers."
   - It has one ask box. Under it is the scope, which reads **All sources**, and a few example questions to start from.
   - On Send, Clavia searches the sources and says what it found, for example "Found 6 NDAs in 2 …". It lists the documents with every one ticked, and the person can untick any of them.
   - Clavia then says "I'll add these columns to answer it", with one card per column (name and question), each with a × to remove it. Then it makes the table.
   - Start from a template keeps the Create page ("New review table", the template as a chip, the + menu, Send), as today.
9. **Review a Vault is hidden** until the Vault exists. The New review table menu has two choices: Start in chat, and Start from a template. Start from the Repository goes too, because Start in chat already searches every source.
10. **Templates are picked field by field**, in both places: New review table › Start from a template, and Add columns › From a template.
    - The picker has its templates on the left. The right side shows the open template's fields, each with its answer type and a tick box, plus Select all and "N of M fields selected".
    - In a table, a field already in the table says "Already in the table".
    - The button says Add columns.
11. **Sync replaces the watched-folder bar.**
    - A toolbar Sync control ("Sync N new documents") adds the new files from the folders the table uses, and reads the changed ones again. Verified answers are kept.
    - The "N new / N changed" bar goes.
    - The list keeps the "N new" mark beside a table's name.
12. **New things adopted from the design:**
    - The column menu has **Verify all in this column**, which verifies every answer left in that column that can be verified.
    - **The table's footer** shows:
      - a progress bar and "X of N answers verified";
      - "N documents · N columns";
      - clickable counts that filter the rows: N need review, N verified, N flagged, N comments.
      - "N assigned to you" goes from the footer.
    - **Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker.
    - A cell can be **Not run**: Clavia has not read that document for that column (for example, a column whose condition is not met).
    - Kept as the PRD has them: a re-run that differs from a verified answer still offers Accept ✓ / Reject ✕, and Save as template keeps its dialog (Name, Available to all Legal).
13. **Kept, though the design does not draw them yet:**
    - the list's status counts and its + Add filter › Last updated filter;
    - the full filter (And / Or, groups, Cell status, Assigned to);
    - Clear sort;
    - Show hidden columns, and the toolbar's "N hidden columns", once a column is hidden;
    - the role note ("Shared by … · you can edit / review / view only");
    - the Archived · read only band with Restore;
    - Full screen and × Close table;
    - "Say why you flagged it (optional)" after Flag;
    - @ mentions of a column inside a question.

    **Removed:**
    - Move left and Move right (columns move by dragging their header);
    - the table switcher (a chat's tables open from their cards in the chat);
    - the document view's Previous, Next and Done (the back arrow, and the document name ▾ to pick another document, stay);
    - Export from the selection bar (export is for the whole table, from Share › Export).

    **Editing an answer** is as the design draws it: a pencil on the answer in the cell card (Edit answer), or a double-click on the cell.
14. **The Source column is back on the list.** It lists every way the table's documents were brought in, in the order first used, for example "Uploaded, SharePoint". It never says "Mixed".
15. **Answer types:** Free text, Single select, Multi-select, Yes / No, Date, Number and Currency.
    - Single select and Multi-select replace Pick list (one) and Pick list (many).
    - Yes / No is added; this reverses the earlier "no Yes/No type".
    - Clause text goes.
16. **Option colours, exactly as the design:**
    - Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate.
    - A square beside each option (Change colour) opens the 12 colours to pick from.
    - The answer shows as a chip in its colour. This replaces the 6 colours (Grey, Blue, Green, Amber, Terracotta, Violet); the parked "colour order" question is settled.
17. **Wording from the new design, where the behaviour is unchanged:**
    - Toolbar: Filter, Add files, Add columns (a menu: With AI · Manually · From a template), Assign, Sync, View options (holding Wrap text), Review mode N.
    - Column menu: Edit question, Run again, Verify all in this column, Sort A to Z, Sort Z to A, Clear sort, Filter by this column, Hide column, Delete column.
    - Cell card: the column name with its mark, then Verify, Flag, History, Re-run and Close as icons; Answer; Reasoning with citation numbers; the comments, and Add a comment.
    - The document view's top line: ‹, the table's name / the document's name with its kind ▾, then Show chat, Download and Full screen.
    - The answers panel: Answers N ▾, Assign, and Verify all.
    - The Share box: "Add people" with the role, People with access, General access, Copy link and Done.

## Answers in chat (2 Dec 2026, round 2)

The PM answered, on question cards, the open questions the first write of this request raised.

**One-way:**
- q.legal-review-table-question-all-sources: in PM words, "Unless and until specifically mentioned for folders of external sources till then only search our vault / repository". So Start in chat searches the Repository (the Vault once it exists), and searches a SharePoint, Google Drive, OneDrive or Dropbox folder only when the question names it.
- q.legal-review-row-onedrive-and-dropbox-whose-files: only what the person may read themselves, signed in to the provider's picker, as SharePoint and Google Drive.
- q.legal-review-row-onedrive-and-dropbox-folders-watched: yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one.
- q.legal-review-answer-not-run-for-a-column-condition: no column conditions in this version (@ mentions only). A cell is Not run only where Clavia has not read it yet, for example a stopped reading or the rows outside a preview.
- q.legal-review-table-sources-kept: stored on the table. A way is added at the end the first time it brings a row in, and stays listed even when its rows are all removed. A duplicate copies the list.
- **Removing by chat:** asking Clavia in chat to remove rows or delete a column still shows a confirm card first. Only the on-screen Remove from table and Delete column act at once with Undo.

**Two-way (each the recommended option, unless said):**
- q.legal-review-table-question-how-the-table-is-made: made on a press of Build table and answer, with N documents · N columns beside it.
- q.legal-review-table-question-the-proposed-columns: the topics' columns, plus one column holding the person's own question, marked Answers your question, with no ×.
- q.legal-review-chat-question-page-opens-a-chat: Send opens a new chat with the question as its first message. Clavia's steps are its replies, and the table opens beside it.
- q.legal-review-table-question-nothing-or-too-many: as a search on Home. Nothing found says so and asks again; over 10,000 found lists nothing and asks to narrow it; with nothing ticked, the table cannot be made.
- q.legal-review-chat-question-page-examples-and-draft: an example is sent at once. Send is off with no words. What was typed is kept as a draft in the browser.
- q.legal-review-table-export-whole-table-rows: the person's own filters still narrow the export. Only ticks no longer count.
- q.legal-review-table-changed-mark-on-the-list: N new only.
- q.legal-review-table-fields-from-several-templates and q.legal-review-template-fields-from-several-templates (merged): yes. Ticks are kept per template; Add columns adds every ticked field, template by template; N of M counts the open template.
- q.legal-review-template-a-picked-field-mentions-one-not-picked: the mention becomes plain text.
- q.legal-review-column-with-ai-and-manually-in-one-dialog: yes, one dialog. The menu item only picks which part shows first.
- q.legal-review-column-select-options-start-with-yes-and-no: a new Single select or Multi-select starts with no options.
- q.legal-review-answer-type-yes-no-details: the PM had no preference, so the recommended option stands. It shows as a Yes or No chip, is edited by picking, is filtered with Is / Is not, sorts Yes before No with empty answers last, and can still be Not found or Not applicable.
- q.review-column-topic-yes-no-columns: the Yes / No type.
- q.legal-review-option-colour-after-the-twelfth: the order starts again.
- q.legal-review-answer-footer-documents-and-columns: counts what this person sees.
- q.legal-review-answer-footer-comments-count: answers with open threads only.
- q.legal-review-answer-verify-all-in-a-column-with-nothing-left: shown off.
- q.legal-review-comment-what-the-card-shows: every thread in the card, newest first, with replies folded, then Add a comment; no View comments.
- q.legal-review-row-onedrive-and-dropbox-without-a-connection: shown off, reading Connect … in Settings.
- q.legal-review-row-upload-folder-what-it-takes: the PDF, DOC and DOCX files directly in the folder. Others are left out and counted.
- q.legal-review-row-sync-words: with only changed files, "Sync N changed documents"; with nothing new or changed, Sync is not shown.
