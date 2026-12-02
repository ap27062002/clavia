# Review tables: open questions grouped for one clarification each (2026-11-30)

Written by rt-carry-in-3 after Hitansh Chandra's two-way answers of 2026-11-30 were carried in. It groups every Review tables question still open on the product side (engineering-only questions left out: the 17 feature load-and-cost questions and 18 others whose `who` is engineering alone) into themes where one principle from the PM would settle the whole group. Each group gives the principle to ask, the recommended principle (drawn from the questions' recommended options and from answers he already gave), and the question ids it would settle. Groups are ordered by how many questions they settle.

14 groups settle 116 of the 129 product-side open questions; 13 fit no group.

Status 30 Nov: Hitansh Chandra answered every group and the leftovers; 114 of the 129 are answered (rt-carry-in-4, `prd-work/notes/rt-carry-in-4.md`), 15 stay open (11 his group answer does not plainly settle, 1 now engineering, 3 parked).

## 1. Clavia's and the screen's words for a case the request gives no line (17 questions)

**Answered 30 Nov (rt-carry-in-4):** "Yes, model it (Rec.)": the recommended principle; all 17 carried.

**Ask:** Where the request has no message for a case (a refusal, a cancel, nothing found, an undo, an outcome), may the book write the words itself after the nearest line of the request, and must an act with no message in the request stay silent?

**Recommended principle:** Yes: take the nearest line of the request and name the case in it (as Verify all's singular and skip line were settled); an act the request gives no message keeps none, and gets no Undo unless it can be put back.

| question | what it asks |
|---|---|
| q.legal-review-answer-remove-flag-message | When a person removes a flag (clicks Flagged), does a message show, and is there an Undo? A flag itself shows no message; the request's message list has no row for removing one. |
| q.legal-review-answer-reject-message | After Reject under a re-run's different answer, does a message show, with an Undo that brings the new reading back to wait again? The request gives Accept a message with Undo and says nothing for Reject. |
| q.legal-review-chat-share-or-save-words-for-review | A Review person asks Clavia to share the table, or to save it as a template. They cannot see Share or Save, and B14's Not allowed by role words name only adding columns or documents and changing columns or instructions. What does Clavia reply? |
| q.legal-review-chat-restore-pointer-words | The owner of an archived table asks Clavia to restore it. The request's pointer is Use ⋯ on this table’s row in the Review Tables list: Archive or Delete., but an archived table's row offers Restore and Delete. What does Clavia say? |
| q.legal-review-chat-no-rows-assigned-words | A person with no rows assigned asks what's assigned to me? or what's left for me? What does Clavia say? |
| q.legal-review-row-add-from-chat-cancel-words | The person picks Cancel on Add N documents to <table>?. What does Clavia say? |
| q.legal-review-row-remove-from-chat-none-match | A person asks Clavia to remove documents, and no row of the table matches the words. What does Clavia say? |
| q.legal-review-instruction-change-one-it-cannot-find | A change names an instruction the table does not have. Does Clavia use the same words as for a remove? |
| q.legal-review-instruction-a-rule-it-cannot-follow | Someone asks for an instruction that would change who may do what, or make Clavia verify ("from now on, verify the ones you are sure of"). What does Clavia say? |
| q.legal-review-chat-draft-many-card-kind | The card That’s 14 drafts. … Go ahead? (Write 14 drafts, Cancel) is not in B4's list of question cards. Is it a confirm card, with Write N drafts marked Recommended, and what does Cancel say? |
| q.legal-review-chat-draft-from-a-document-not-a-cell | A draft beside a table uses a term with no column, read straight from the document. Nobody has verified it. Does the message say so? |
| q.conv-review-table-chat-deleted-table-reply | Asked about a table of the chat that was deleted, what exactly does Clavia say? |
| q.legal-review-table-template-named-not-found | A person names a template in the table's chat that matches none of the templates they may see, one they may not see, or one already added to this table. What does Clavia say? |
| q.legal-review-column-a-discard-asks-first | Does discarding a preview ask first, and does its message have Undo? The request gives Discarded the preview and Removed the preview of <name> with no ask and no Undo. |
| q.legal-review-reading-box-after-an-instruction | A re-run after an instruction reads several columns. What does its toolbar box say? |
| q.legal-review-column-skip-after-a-pick | Skip after one or two suggestions were picked: does the message still say No columns yet? |
| q.legal-review-answer-what-undo-writes-in-history | A person undoes a review act (Verify, Unverify, Edit, Use, Restore, Verify all, a bulk edit by chat, Accept) from its message. The request's History lists a line only for undoing a re-run (undid the re-run and went back to <old>). What does History show after any other Undo? |

## 2. Work in flight when its target changes or goes (14 questions)

**Answered 30 Nov (rt-carry-in-4):** "Re-check on landing (Rec.)": the recommended principle; all 14 carried.

**Ask:** When a person's act, card, reading or add lands after the thing it acts on was changed, removed or lost by someone else (or by the provider), what happens?

**Recommended principle:** Check again when it lands: act on what is still as the person saw it, leave out what is gone or changed and say how many, let the rest go on, and never write to something gone; an open card or edit closes live as its thing goes.

| question | what it asks |
|---|---|
| q.legal-review-answer-an-act-on-a-removed-answer | A person presses Verify, Flag, Edit or another review act on an answer just as someone else removes its row or column, or deletes the table. What happens to the act? |
| q.legal-review-row-removed-while-open | A row is removed while someone else has one of its answers open or is editing it, or removes it too. What do they see? |
| q.legal-review-answer-bulk-edit-changed-before-confirm | The confirm card of a bulk edit lists each answer's old and new value. Before the person presses Change N answers, someone else edits or verifies one of those answers. What does Change do with it? |
| q.legal-review-column-a-confirm-card-gone-stale | A confirm card to remove or change a column waits in the shared chat, and someone changes or removes that column another way before it is pressed. What does the card do? |
| q.legal-review-reading-a-column-or-row-goes-while-read | A column or a row a reading has not finished is removed while the reading runs. What happens to the reading? |
| q.legal-review-reading-when-the-table-is-archived | A table is archived while a reading of it runs or waits. What happens to the reading? |
| q.legal-review-row-a-new-file-gone-before-the-add | A file counted as new leaves its watched folder (or can no longer be read) before Add and read them is pressed. What happens? |
| q.legal-review-row-add-a-document-gone-before-the-add | A Repository document ticked in the picker is deleted, or unshared from the person, before Add N rows is pressed. What happens? |
| q.legal-review-reading-a-changed-file-is-gone-at-update | A file counted as changed is removed from its folder, or the folder can't be reached, before Update reads it. What does Update do with that row? |
| q.legal-review-reading-the-rest-after-changes | Read the other N is pressed some time after a Stop. Rows may have been removed or read again since, and someone may press it twice. What does it read? |
| q.legal-review-answer-edit-while-choices-wait | A person edits an answer that holds two possible answers (each with Use), or whose re-run found a different answer that waits for Accept or Reject. What happens to the two choices, or to the waiting reading, when the edit is saved? |
| q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading | A row's Repository document was deleted or erased, so the row has no file left to read. A new column is added, or a column is re-run, over the table. What does the reading do with that row? |
| q.legal-review-reading-a-kept-citation-not-found-again | Update reads a kept answer's citations again against the newest version of its file. A cited quote is no longer in the newest version. What does the kept answer show? |
| q.legal-review-chat-create-page-draft-where-kept | Where is the Create page's draft kept, and are its chips (templates, documents) kept with the words? What happens to a chip whose template or document is gone by the time the person comes back? |

## 3. Re-runs and readings: what they read, skip and show (14 questions)

**Answered 30 Nov (rt-carry-in-4):** "Read only what's needed (Rec.)": the recommended principle; all 14 carried.

**Ask:** When a re-run or reading meets something it cannot or need not read (an Unreadable row, no affected column, nothing to read, a small table, another reading already waiting), and when its outcome lines show, what is the one rule?

**Recommended principle:** A reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it.

| question | what it asks |
|---|---|
| q.legal-review-reading-rerun-an-unreadable-row | A column or row re-run reaches an Unreadable row. Is its file tried again? |
| q.legal-review-reading-nothing-to-read | An add or a re-run would read no cell (a column added to a table with no rows). Is a reading made? |
| q.legal-review-reading-no-column-is-affected | A saved or changed instruction affects no column of the table yet. Is the re-run card shown? |
| q.legal-review-instruction-a-rule-that-affects-no-column | An instruction affects no column the table has yet (a currency rule in a table with no Currency column). Is the re-run card shown? |
| q.legal-review-reading-waiting-order | Two or more readings wait on one table. In what order do they run when the running one ends? |
| q.legal-review-reading-stop-a-waiting-reading | A reading waits behind another on the same table. Can it be stopped before it starts? |
| q.legal-review-answer-whose-outcome-line | A re-run's outcome line (Answer remains same, Answer updated) stays under an answer until the card is next opened on another answer. Is that per person, or for everyone on the table? |
| q.legal-review-answer-replaced-verified-outcome-line | A person ticks Re-read the N verified answers too (or says it in the chat), and the re-run replaces every verified answer of the column, Not yet verified. The request gives outcome lines only for its three re-run cases. What does each replaced answer show under it, and can its replacement be undone? |
| q.legal-review-answer-unverify-and-needs-review | Clavia marked an answer Needs review; a person verified it, which ended the mark; then someone removes the verification. Does the Needs review mark come back, putting the answer in the review queue again? |
| q.legal-review-answer-use-counts-as-an-edit | A person picks one of two possible answers with Use. Does that count as an answer edited by hand, so that a later re-run that reads differently waits for Accept or Reject? |
| q.legal-review-chat-what-is-a-large-reading | Clavia sums up after the first columns and after a large reading. Which readings are large? |
| q.legal-review-column-the-same-5-after-a-sort | A person sorts the table differently after a preview, then presses Preview again. Which 5 rows are read? |
| q.legal-review-column-a-preview-of-a-small-table | A table has 5 rows or fewer, and a person previews a column. What happens? |
| q.legal-review-column-discard-while-the-5-are-read | While a preview's 5 rows are still being read, are × on the card and Remove on the column's menu off, as Discard is? |

## 4. Dates, amounts and names: how values are compared (10 questions)

**Answered 30 Nov (rt-carry-in-4):** "Asker's day, no FX (Rec.)": the recommended principle; all 10 carried.

**Ask:** Whose today counts in a date window, how amounts in other currencies compare, and when two names (columns, options, kinds) are the same?

**Recommended principle:** The asker's own day in their time zone and calendar quarters; amounts are never converted, so other currencies are grouped or left out and said; names compare without capitals or extra spaces, an option or column is followed by its key, not its name, and an empty name keeps the old one.

| question | what it asks |
|---|---|
| q.legal-review-table-search-window-day | A date window ("in the next 90 days", "next quarter") starts from today. Whose today, and which quarter? |
| q.legal-review-chat-which-today | Already passed, in the next 30 days and in March count from today. Whose today: the asker's time zone, or the company's? |
| q.legal-review-chat-amounts-in-another-currency | Asked for caps over $1m, some caps are in EUR or GBP. Are they compared, and how? |
| q.legal-review-view-sort-several-currencies | A Currency column holds amounts in more than one currency. Amounts compare within one currency; in what order do the currencies come? |
| q.legal-review-column-how-names-are-compared | Two column names that differ only in capitals or spaces (Governing law, governing  Law): one name or two? |
| q.legal-review-column-rename-to-nothing | In Edit column, the person clears a column's name and saves. What happens? |
| q.legal-review-answer-a-renamed-option | An option of a Pick list column is renamed in Edit column. What happens to the answers that picked it? |
| q.legal-review-column-what-mostly-means | The card suggests by what the rows mostly are (mostly NDAs, mostly DPAs). How many of the rows make "mostly"? |
| q.legal-review-chat-how-a-documents-kind-is-counted | How many NDAs are in this table? is counted from the documents. Where does a document's kind come from when the table has no type column? |
| q.legal-review-template-a-name-taken-already | A person saves a template under a name they already see in the picker (their own, or one available to all Legal). What happens? |

## 5. A person's own view of a table (9 questions)

**Answered 30 Nov (rt-carry-in-4):** "New one replaces" (after an example): a progress-line button or chat filter replaces the person's rules; the rest as recommended where the request supports it. 7 carried (progress-buttons-and-other-rules takes its second option); 2 left open (narrowest-and-widest, show-hidden-columns-from-the-column-menu: the answer and the request set no limits and do not pick the menu's behaviour).

**Ask:** How do a person's own view controls behave: what is the plain view, does a new filter (a progress button, a chat ask) join or replace what they have, and does the view stay theirs on an archived table?

**Recommended principle:** The plain view is the table as it is (no wrap, sort, filter or hidden column, standard widths); a new filter joins the person's rules as one more rule that can be taken off alone; Clear all only empties the builder until Apply; a view is the person's own on any table they can open, archived included, and counts only what it shows.

| question | what it asks |
|---|---|
| q.legal-review-view-clear-all-applies-at-once | Clear all in the filter builder: does it clear the filters at once, or only empty the builder until Apply? |
| q.legal-review-view-progress-buttons-and-other-rules | A person with filter rules clicks N need review (or N flagged, N assigned to you) on the progress line. Does the click replace their rules, or join them? |
| q.legal-review-view-chat-filter-replaces | A person with filter rules asks the chat to filter by a value or to named documents. Does the chat's rule replace their rules, or join them? |
| q.legal-review-view-defaults | What does a person's view show before they change anything? |
| q.legal-review-view-on-an-archived-table | An archived table is read only for its owner and Legal Admins. May they still sort, filter, hide columns, wrap and resize on it for themselves? |
| q.legal-review-view-narrowest-and-widest | How narrow and how wide may a person drag a column, the Name column included? |
| q.legal-review-view-show-hidden-columns-from-the-column-menu | A column's menu offers Show hidden columns (N). Does it show all N at once, or open the list of hidden columns to pick from? |
| q.legal-review-answer-verify-all-hidden-columns | A person hid a column and presses Verify all in the document view. Does Verify all also verify that row's answers in the hidden column, which the answers panel does not show them? |
| q.legal-review-answer-progress-line-when-t-is-0 | A column is shown, but no answer is counted for the person (every row is Unreadable, the table has no rows yet, or a Review person has no row assigned to them). What does the progress line under the grid show? |

## 6. Errors and retries (9 questions)

**Answered 30 Nov (rt-carry-in-4):** "Same everywhere (Rec.)": the recommended principle; all 9 carried.

**Ask:** A step fails or its answer is lost (a start from the Create page, a duplicate, a template save, a cell read, Generate, a chat title, the Share save). Is the start-of-table answer the rule everywhere?

**Recommended principle:** Yes, as the start's answer settled it: keep showing the work while it looks again briefly, keep what was made and offer Try again for the step that failed (or take away a half-made copy), end with one short error in place, keep the person's words, and never make a second copy on a retry.

| question | what it asks |
|---|---|
| q.legal-review-template-saved-twice-or-lost | Save template is pressed twice, or its answer is lost (a timeout) while the save may still land. What happens? |
| q.legal-review-table-duplicate-stops-part-way | A duplicate has made the new table but fails while copying its rows, columns or instructions. What is left? |
| q.legal-review-chat-create-page-send-stops-part-way | Send has made the new chat with its first message, but the table start it begins is refused or fails (or never answers). What does the person see, and is the Create page's draft still kept? |
| q.legal-review-answer-read-call-fails | While a reading runs, Clavia's call for one cell fails or never answers (the file is fine; the model or the network is not). What does the cell show, and what does the reading do? |
| q.legal-review-reading-a-cell-fails | The model's read of one cell fails or times out during a reading. What happens to that cell and the reading? |
| q.legal-review-column-generate-fails | Clavia's drafting fails or does not answer after Generate. What does the dialog show? |
| q.legal-review-table-rename-and-the-chat-title-apart | A rename saves the table's name, but the chat's title can't follow (the chat is gone, or its save fails). What is left? |
| q.legal-review-table-share-box-while-saving | What does the Share box do while Done's save is still running? |
| q.legal-review-table-export-while-reading | A person exports while a reading is still filling cells, or while someone else is changing answers, or presses Export again before the first file is ready. What goes in the file? |

## 7. Limits, sizes and how much is shown (8 questions)

**Answered 30 Nov (rt-carry-in-4):** "Do what fits": past a limit do as much as fits and say what was left out. 5 carried (several-past-100 takes its second option: 3 added at 97, 2 left out); 3 left open (how-many-templates-the-picker-lists, do-preview-columns-count, a-draft-named-as-a-table-column: not settled by a limit rule).

**Ask:** When a request or a list is bigger than a limit or a screenful (100 columns, 6 drafts, a long list in the chat, the template picker, an empty export), is the rule always to refuse the whole step with the limit's words, or to do part and say the rest?

**Recommended principle:** Refuse the whole step with the limit's words when it would pass a hard limit (the person picks what to leave out); show the first part and say how many more when it is only a long list; turn a control off, with its reason on hover, when it has nothing to act on.

| question | what it asks |
|---|---|
| q.legal-review-column-several-past-100 | A table has 97 columns and the person adds 5 at once (Add N columns, Preview on 5, a template, the chat). What happens? |
| q.legal-review-column-do-preview-columns-count | Do columns still in preview count toward a table's 100 columns? |
| q.legal-review-column-more-than-6-drafts | The words name topics that need more than 6 columns ("renewal, liability, termination and data protection"). What does Generate do? |
| q.legal-review-chat-how-long-a-list | A person picks List them for 900 matches. Does the message list all 900? |
| q.legal-review-chat-non-legal-plain-table-size | A Non-legal person asks to compare many documents (say 40). How many rows may the plain table in the chat message hold, and what is said past that? |
| q.legal-review-column-how-many-templates-the-picker-lists | How many templates does the picker list before the person searches? |
| q.legal-review-table-export-with-no-rows | A person's filters leave no row in view (or a Review person has no rows assigned) and nothing is ticked. What does Export do? |
| q.legal-review-column-a-draft-named-as-a-table-column | A Generate draft keeps the name of a column the table already has (Governing law), and the person presses Add N columns or Preview on 5 without renaming it. What happens? |

## 8. Who may do what on someone else's work, and what a person takes with them (7 questions)

**Answered 30 Nov (rt-carry-in-4):** "Only what the role allows (Rec.)": the recommended principle; all 7 carried.

**Ask:** When a person's role changes or they lose the table some way the request does not name, or they act on rows, readings or instructions that are not theirs, what follows?

**Recommended principle:** A person keeps only what their new role allows: losing Review (or the table) unassigns their rows, as a removal does; Undo puts back exactly what the act did, role included; anyone who may run a thing may stop it; a Review person may read what everyone may read and change only their own rows, the rest refused with the role line.

| question | what it asks |
|---|---|
| q.legal-review-table-review-role-changed | A Review person's role is changed to View or to Edit, not removed. What happens to the rows assigned to them? |
| q.legal-review-row-assignee-loses-access | The request unassigns rows only when a Review person is removed, but the owner, an Edit person or a Legal Admin may hold rows too. A person with assigned rows can no longer open the table some other way (an Edit person or Legal Admin taken off the share list, a Legal Admin who is no longer one and is not shared, or a person whose side changes to Non-legal). What happens to their rows? |
| q.legal-review-row-assign-undo | An assign is undone within its 10 seconds. Does Undo also take back the Review the assign gave, and the notice already sent? |
| q.legal-review-reading-who-may-stop | Who may press Stop on a reading another person started? |
| q.legal-review-chat-who-may-list-instructions | B9.2 says only the owner, Edit and Legal Admins may change instructions. May a Review person ask to list them? |
| q.conv-review-table-chat-review-asks-for-mixed-rows | A Review person asks Clavia to change answers on some rows that are theirs and some that are not. Does Clavia change their own rows and refuse the rest, or refuse the whole request? |
| q.legal-review-row-assign-from-chat-which-person | A person asks Clavia to assign rows to a name that fits several Legal people, or none. What does Clavia do? |

## 9. Watched folders: what counts, and what follows a file (6 questions)

**Answered 30 Nov (rt-carry-in-4):** "Count rows-to-be, remember (Rec.)": the recommended principle; all 6 carried.

**Ask:** What does a watched folder count, and what does a table remember of each file in it (another type, a subfolder, picked twice, removed, back again, changed while paused, the folder gone)?

**Recommended principle:** Count only what could become a row, the PDF, DOC and DOCX files directly in the folder, once each; the table remembers each file's row through removal, return and pauses, and catches up once on Restore; a gone folder changes nothing already in the table.

| question | what it asks |
|---|---|
| q.legal-review-watched-folder-picked-twice | The same SharePoint or Google Drive folder is picked again for a table that already watches it. Is it watched twice? |
| q.legal-review-watched-folder-changes-while-paused | While a table is archived its folders are not watched. On Restore the request says only that files that arrived meanwhile show as new. What about a row's file that got a new version, or was removed from the folder, in that time? |
| q.legal-review-watched-folder-the-folder-is-gone | A watched folder is deleted in SharePoint or Google Drive, or the company connection loses access to it. What does the table do? |
| q.legal-review-row-a-removed-file-comes-back | A watched file was removed from its folder (its row reads No longer in the folder) and is then put back. What happens? |
| q.legal-review-row-a-removed-watched-file | A row that came from a watched folder is removed from the table, and its file is still in the folder. Does the file then count as N new? |
| q.legal-review-row-folder-subfolders | A picked folder has subfolders. Are their files added and watched too? |

## 10. What a copy or a template carries (5 questions)

**Answered 30 Nov (rt-carry-in-4):** "Template save only carries the question", then "Keep the old rule" for the duplicate. 3 carried (a template holds only its columns, dec.2026-11-30.a-review-template-holds-only-its-columns, overriding the request's template-instructions lines; a preview column is saved and copied as a column); 2 left open (duplicate-an-archived-table, who-reads-made-by-and-from-template).

**Ask:** Now that a duplicate keeps the templates used, the watched folders and the instructions but no one's view, what of a preview column, a template's instructions and an archived table does a copy or a template carry?

**Recommended principle:** A copy or a template carries the table's set-up as it is (a preview column becomes an ordinary column, a template's instructions join the table's) and nothing of anyone's review; Duplicate is offered wherever the table can be seen.

| question | what it asks |
|---|---|
| q.legal-review-column-a-preview-column-in-a-duplicate | A table is duplicated while one of its columns is still in preview. What does the copy hold? |
| q.legal-review-template-a-preview-column | A table holds a preview column (read on 5 documents, not yet run on all) when it is saved as a template. Does the template keep it? |
| q.legal-review-column-a-templates-instructions-in-the-table | A template keeps instructions as well as columns. When it is added in a table (Add template), do its instructions join the table's? |
| q.legal-review-table-duplicate-an-archived-table | Is Duplicate offered on an archived table's row menu (for its owner and Legal Admins, the only ones who see it)? |
| q.legal-review-column-who-reads-made-by-and-from-template | Nothing on the table screen shows who made a column or which template it came from. Keep these two fields, and who reads them? |

## 11. Home: which path answers a message (5 questions)

**Answered 30 Nov (rt-carry-in-4):** "It always depends on Clavia, it should always clarify when confused": Clavia takes the path that clearly fits, asks when unsure. 2 carried (both-fit, where-a-new-search-sits); 3 left open (after-no-documents-with-a-company, home-no-counterparty-to-suggest, which-3-documents-first: not routing questions).

**Ask:** On Home, when words fit both a Home job and a review-table path, or Clavia has asked for documents, or a suggestion has nothing to point at, which way does Clavia go?

**Recommended principle:** Home's own job wins where it fits (Home keeps its jobs, as the plan check said); a review-table path answers only a plain ask about many documents; after Clavia asks for documents the next documents sent carry on the ask; a suggestion with nothing real to name is left out.

| question | what it asks |
|---|---|
| q.chat-thread-ask-a-home-job-and-a-review-table-path-both-fit | On Home, Home keeps its own chat jobs and the review-table paths are added. Some words fit both, such as a summary of one contract or a draft to one counterparty, which are Home jobs and also rows 5 to 7 of the review-table list. Which one answers? |
| q.conv-review-table-chat-where-a-new-search-sits | B5.3 says a new search in a chat that has a table asks Add these to <table>, or start a new table?, but B6's order of thirteen rows has no search row, and a question is row 12 (answered from the table, or the offer card). Beside a table, when is a message a new search? |
| q.legal-review-chat-after-no-documents-with-a-company | On Home a Legal person names a company with no documents in the Repository (B2.1 row 8), and Clavia says so and asks for the documents. Row 10 highlights the + until used and lets the next documents sent carry on with the request; row 8 says neither. Do both happen after row 8 too? |
| q.legal-review-chat-home-no-counterparty-to-suggest | The Home greeting suggests Summarise the <counterparty> agreement with a real counterparty the person can open. When they can open no Repository document, what is offered? |
| q.legal-review-chat-which-3-documents-first | A counterparty has more than 3 documents. Which up to 3 does Clavia answer from on Home, and which is its main document in a comparison? |

## 12. A shared chat: whose table, whose suggestions (4 questions)

**Answered 30 Nov (rt-carry-in-4):** "If the agent is confused then it should ask, otherwise it should do it according to the latest message and context" (after an example). 3 carried (open-table-per-person, no-table-open, switch-mid-answer); 1 left open (whose-suggestions: the answer does not say who sees suggestions).

**Ask:** Several people share one chat beside several tables. Is the open table, a reply's suggestions and the table a message acts on each person's own?

**Recommended principle:** Each person's own: the table open for them when they sent the message, which reopens if they closed it; suggestions show only to the person who asked.

| question | what it asks |
|---|---|
| q.legal-review-chat-open-table-per-person | Several people share one chat that holds several tables. Is the table open beside the chat each person's own, so Clavia acts on the asker's open table? |
| q.legal-review-chat-no-table-open | A chat holds tables, but the person closed the table with × Close table. They ask a question about it. Which table does Clavia act on? |
| q.legal-review-chat-switch-mid-answer | A person switches tables in the switcher while Clavia is still answering their question. Which table does the answer use? |
| q.legal-review-chat-whose-suggestions | In a shared table chat, Matt asks and gets 3 suggestions. Does Lena, reading the same chat, see Matt's suggestions, and may she press them? |

## 13. Two people act on the same thing at once (4 questions)

**Answered 30 Nov (rt-carry-in-4):** "Yes, everywhere (Rec.)": the recommended principle; all 4 carried.

**Ask:** Two people (or two presses) act on the same table, column or answer at the same moment. Is the rename and Share answer, the later save wins and is shown live, the rule everywhere?

**Recommended principle:** Yes, as for rename and Share: the later save wins and both see it live; each act writes its own History line; two presses of the same thing do it once, except Duplicate, where each press makes its own numbered copy.

| question | what it asks |
|---|---|
| q.legal-review-table-two-people-change-columns | Two people move, edit, run or remove the same columns at the same moment (Grace drags Notice deadline while Matt removes it). What happens? |
| q.legal-review-answer-two-review-acts-at-once | Two people act on the same answer a moment apart, for example one presses Verify and the other Flag, or both press Verify. Which act stands, and what does History show? |
| q.legal-review-table-duplicate-twice | A person presses Duplicate twice quickly, or two people duplicate one table at once. How many copies, and what are they named? |
| q.legal-review-column-an-offer-card-taken-twice | In the shared chat, Grace and Matt both press Add column on the same offer card, or someone adds the column by another way while the card waits. What happens? |

## 14. Files that cannot be rows (4 questions)

**Answered 30 Nov (rt-carry-in-4):** "Same as Home (Rec.)": the recommended principle; all 4 carried.

**Ask:** When files that are not PDF, DOC or DOCX come in with others, or alone, through any way in (Home, a chat, Add files, a picked folder, a watched folder), what is the one rule?

**Recommended principle:** As the plan check's rows-only answer and the N weren't added words settled for Home: the PDF, DOC and DOCX files are taken, the rest are left out and counted in those words; when none can be a row, nothing is made and Clavia asks for PDF, DOC or DOCX; other types never count as new in a folder.

| question | what it asks |
|---|---|
| q.legal-review-table-no-sent-file-can-be-a-row | A Legal person sends only files that cannot be rows (say a .pptx and a .png), on Home or in a chat that holds a table. B2.6 makes a table at once, but rows-only leaves it no row. What happens? |
| q.legal-review-row-add-a-mixed-pick | One pick or drop holds PDF, DOC or DOCX files and files of other types. Are the PDF, DOC and DOCX files still added? |
| q.legal-review-row-folder-other-files | A picked folder holds files that are not PDF, DOC or DOCX (or none at all that are). What is the person told? |
| q.legal-review-watched-folder-a-new-file-of-another-type | A new file that is not a PDF, DOC or DOCX (an image, a spreadsheet) lands in a watched folder. Does it count towards "N new"? |

## Leftovers that fit no group (13)

**Answered 30 Nov (rt-carry-in-4):** 9 carried one by one (undo-and-the-mentions, which-suggestion-is-recommended, cancel-the-share-ask, mention-yourself, reply-to-a-resolved-thread (reopens), which-count, instruction-numbers-after-a-remove, row-download-is-recorded, table-share-closed-without-done); reading-how-long-kept stays open for engineering ("Dev team to decide", `seen:`); the three parked ones stay open.

| question | what it asks | note |
|---|---|---|
| q.legal-request-digest-what-the-review-table-section-shows | The daily digest gains a section for the review-table rows assigned to the person, after their requests. The request names the section, not its lines. What does it show, and which rows does it list? | deferred by the PM until the daily digest is designed; `seen:` on the question |
| q.legal-review-column-undo-and-the-mentions | A removed column was mentioned by other columns, whose mentions turned to plain text. Does Undo turn them back into mentions? |  |
| q.legal-review-column-which-suggestion-is-recommended | Which of the card's suggestions is marked Recommended? |  |
| q.legal-review-comment-cancel-the-share-ask | A person presses Cancel on Share with <name>? after mentioning a Legal person without access. What happens to the comment? |  |
| q.legal-review-comment-mention-yourself | A person mentions themselves in their own comment. Are they told? |  |
| q.legal-review-comment-reply-to-a-resolved-thread | Someone replies to a Resolved thread. Does the reply reopen it? |  |
| q.legal-review-comment-which-count | The panel's Comments tab shows a count. Does it count the answer's open threads, as the cell's comment mark does, or every thread, as All N does? |  |
| q.legal-review-instruction-numbers-after-a-remove | A table has three instructions and instruction 2 is removed. What is the old instruction 3 called after that? |  |
| q.legal-review-notices-and-the-switches | Do a person's notification switches cover review-table notices (assignment, mention, share)? | deferred by the PM ("This part we would cover later"); `seen:` on the question |
| q.legal-review-option-colour-the-turn | New options of a Pick list take the next colour in turn. The request lists the six colours as Grey, Blue, Green, Amber, Terracotta, Violet but does not say which colour the first option (Yes) takes, or what the seventh option takes. The prototype (prototype/review-tables/src/zzzzzzzzzzzzzzz-rerun.js, its TG_ORDER) gives Blue, Green, Amber, Violet, Terracotta, Grey and then starts again at Blue. Which turn is it, and so which colours do Yes and No start with? | waits on the new prototype the PM will upload; `seen:` on the question |
| q.legal-review-reading-how-long-kept | How long is a finished or stopped reading kept, with who started it? |  |
| q.legal-review-row-download-is-recorded | A person downloads a row's document from the document view (Download, for who may open it). Is the download written in the answer's History? |  |
| q.legal-review-table-share-closed-without-done | The Share box is closed without Done (or Done is pressed with nothing changed). What is saved? |  |

## Last answers, 30 Nov (rt-carry-in-5)

Hitansh Chandra answered the eleven product questions the groups left open, one by one ("Last answers in chat,
2026-11-30" in the request), and kept the three parked ones parked. All eleven are carried in:

- group 5: narrowest-and-widest (suitable limits; coordinator's choice: no narrower than the header's type icon and
  three letters, no wider than the grid); show-hidden-columns-from-the-column-menu (opens the same list as the
  toolbar's N hidden columns).
- group 7: how-many-templates-the-picker-lists (the first 50, newest first; search reaches the rest);
  do-preview-columns-count (yes); a-draft-named-as-a-table-column (blocked until renamed).
- group 10: duplicate-an-archived-table (no Duplicate on an archived table: restore first);
  who-reads-made-by-and-from-template (keep both, hidden).
- group 11: after-no-documents-with-a-company (no: row 8 only says it); home-no-counterparty-to-suggest (leave it
  out); which-3-documents-first (best fit, by Clavia's reading).
- group 12: whose-suggestions (everyone in the chat sees them; a press is answered with the presser's role). The
  group's recommended principle said suggestions show only to the asker; that part no longer holds.
- Parked again: the digest's review-table section, the notices and the switches, the option colour turn.
