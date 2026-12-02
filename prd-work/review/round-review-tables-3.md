# Review round 3 (the last): the Review tables book run (chg.2026-11-30.review-tables-feature)

Reviewer: a fresh agent that wrote no page of this run and did not do rounds 1 or 2. Card:
`.claude/skills/write-prd/agents/reviewer.md`, SKILL.md step 8 (round 3: each blocking finding left goes to the
person as an open `door: one-way` question on the page, with a row under `## Open findings`).
Scope: `git diff ea9db939d -- prd` on branch prd/review-tables at 90a710bd2 (fix round 2, 2c41c91fd, and the
carry-in of Hitansh's two answers, 90a710bd2), against the round-2 findings (`round-review-tables-2.md`), the fixer's
table (`fix-round-review-tables-2.md`) and the carry-in note (`prd-work/notes/rt-carry-in.md`).
Truth: `prd-work/pm/request-2026-11-30-review-tables.md` (Hitansh Chandra); the "Plan check in chat, 2026-11-30" and
"More answers in chat, 2026-11-30" blocks over the description, the description over the decisions log, round 7
over earlier rounds. Nothing is built (`ours: no-code-yet`). No check that writes files was run; the book was read
by script (every fenced block of `prd/` parsed into one list: rules, examples, questions) and by hand. The fixer's
and carry-in notes were read after the pass, only to confirm what they claim.

## Counts

- action pages checked: 0 new action pages since round 2 (no action id added or removed by fix round 2 or the
  carry-in); the pages those two commits touched were read in full where a finding or a sweep fact reached them.
- `started_from` sources opened: 1 (screen.review-toast.open on legal-review-chat.open-a-table, r2.17: present).
- automations checked for version: 0 of 0 (no code; nothing cited).
- today rows sampled: 255 of 813
  (The part has no `today` rule. As in rounds 1 and 2, the base is the 813 `decided` rules of part-10 and the two
  conventions (811 at round 2, 2 more since). Read: every rule fix round 2 and the carry-in added or changed and
  its neighbours, and, for the sweep, every decided rule stating one of the 15 facts below, each against its
  request lines; plus the 73 pairs where an open question `blocks:` a decided rule, each rule sentence read
  against the question's options.)
- cases tried: 9 Given/When/Then cases (4 answered by the book; 5 not: r3.02, r3.03, r3.04, r3.05, r3.07)
- `pm:` quotes opened: every quote of the rules the carry-in changed (the two "More answers" lines found word for
  word), and the request lines behind each sweep fact.
- eye-read controls checked: 0 (no `gaps.read_by_eye` in a request-written run)
- "silent" claims searched again: 0 new since round 2.
- other: the 11 Review-tables journeys and 4 short walks read step by step against the rules each cites (r3.09,
  r3.10, r3.11).

## 1. Round-2 findings and the carry-in

| round 2 | now | how |
|---|---|---|
| r2.01 tick's outcome line and Undo | fixed | legal-review-answer.reread.r.a-replaced-verified-answers-outcome-line (`unknown`, q.legal-review-answer-replaced-verified-outcome-line, two-way); the tick rule, the outcome-shows rule and the Undo rule name it; both tick examples wait; kinds-legal-review-rerun-outcome says it is open. Neighbours agree: legal-review-column.edit's three tick rules and examples, conv.review-reading, rerun-from-chat, journey.roger step 13 state no outcome line |
| r2.02 V of T for a Review person | superseded by the carry-in | Hitansh's "Both own rows (Recommended)" is carried: c.is-counted, r.under-grid-everyone-least-column-shown, r.counts-every-answer-columns-shown-person, r.same-counts-used-chat-export-message, x.ninas-counts-are-her-rows (9 of 21 · 10 need review · 2 flagged · 3 assigned to you; Review your 12), filter.x.nina-clicks-assigned-to-you (12 of 28), feat.review-table-review.scope.progress-line all say own rows; no page left says T is the whole table for her |
| r2.03 no file can be a row | fixed | both decided rules carry `unless` naming r.no-sent-file-can-be-a-row; the card rule quotes only A13.6's half. The Create page half of the same decision is r3.03 |
| r2.04 canvas kinds | fixed | the conflict row and q.canvas-which-card-kinds-open-beside-the-conversation say four kinds |
| r2.05 a Review person's answer count | fixed, then read with the carry-in | the not-verified note counts her cited rows; counts of what the documents say use every answer (conv.review-table-chat.r.can-ask-whole-table-clavia-may "its review counts … cover only their own rows"); the carry-in's reading of "Both own rows" as the review counts is flagged in rt-carry-in.md for the person, not a fault |
| r2.06 share and save pointers for Review | fixed in the pointers; one neighbour decides the question | who-may on both pointers, new `unknown` rule and question; conv.review-table-chat.r.cant-add-columns-documents-instructions-rename now states the outcome ("never a pointer to Share or Save"): r3.01 |
| r2.07 Non-legal greeting | answered and carried | q.legal-review-chat-what-home-says-to-a-non-legal-person `answered` ("As Home does today (Recommended)"); r.a-non-legal-persons-home-messages decided with the quote; x.helen-says-hi, kinds-review-home-message, part-1 chat-thread/ask.md prose, dec.2026-11-30.home-adds-the-review-table-paths' Why, journey.sam step 1 all agree |
| r2.08 row 8's highlight | fixed | r.after-no-documents-with-a-company `unknown`; row 8's rule says only its words; x.no-documents-with-orion waits; journey.grace-asks-clavia-on-home step 4 rests on row 10's decided rule |
| r2.09 switch mid-answer | fixed | r.a-switch-mid-answer `unknown`; the decided rule keeps only "the table open beside the chat"; the 11 changed-while-open rows name the new rule |
| r2.10 a reading writes Not yet verified | fixed | conv.review-reading.r.reviewed-like-other-answer-nothing-verified says "every new answer" and names the two reread rules |
| r2.11 Priya shares by mention | fixed in the steps | step 14 mentions Matt, step 15 Grace shares Lee through Share; the story's people list still says Lee joins "when he is mentioned" (r3.09). The rule behind the old step still decides the question elsewhere: r3.04 |
| r2.12 a search beside a table | fixed | step 14 moved to a new chat from Home; conv.review-table-chat.r.a-new-search-beside-a-table `unknown`, named by the first-fit rule; x.a-search-beside-the-zephyr-table waits |
| r2.13 to r2.18 (non-blocking) | fixed | chip words named once (r2.13); restore pointer `unknown` with its question (r2.14); r2.15 kept as chosen; decision `changes` lists the card rule (r2.16); screen.review-toast.open in `started_from` (r2.17); the named-folder rule split, its watch clause `unknown` (r2.18) |

Round 2: 12 blocking findings, 11 fixed and 1 (r2.02) superseded by the PM's answer; 6 non-blocking, all fixed.
Carry-in: both answers held, with no page left saying the old thing.

## 2. The 15 facts, side by side

| fact | pages read | agrees? |
|---|---|---|
| Roles and who may (owner, Legal Admin, Edit, Review, View; 3.3) | legal-review-table 00-about conditions c.may-* (19 rows), every who-may rule of archive, restore, delete, duplicate, rename, share, export, assign, unassign, template create, add-from-templates, comments, the screens page's who cells, journeys | yes, but the mention share (r3.04) |
| Archive / restore / delete (28.3 to 28.5) | archive.md, restore.md, delete.md, point-to-the-control, conv deleted/archived rules, legal-review-chat 00-about ripples, journeys grace-starts and priya | yes for status, Undo and who may; the deleted table's chat readers do not agree (r3.05) |
| Vault reads as the Repository (S1) | every "Vault" in part-10, the screens page, conventions, journeys, part-0 | yes |
| Re-run outcomes, unticked and ticked (15.6, S7) | reread.md (11 rules), edit.md tick rules and examples, rerun-from-chat, kinds-legal-review-rerun-outcome, conv.review-reading, update-changed-files, journey.roger 12 to 13, journey.grace-reruns | yes |
| Flag on a verified answer (S8) | flag.md, 00-about note, reread's flag rule | yes; no "unverify first" left |
| A Review person's counts (carry-in) | c.is-counted, the four count rules and their examples, filter example, feature scope row, answer-review-questions, answer-from-the-table, conv can-ask-whole-table | yes |
| Rows-only file types (Q3) | start-from-sent-documents (5 rules), legal-review-row.add (5), upload-a-better-copy, add-from-a-folder-service (4), watched-folder notice-changes, the decision | no: the Create page (r3.03) and a watched folder's new files (r3.02) |
| Watched folders (2.7, 13.5, P1) | legal-review-watched-folder 00-about (12 rules), notice-changes (6), add-from-watched-folders (4), archive and restore, list marks, journey.the-renewals-folder | yes, but r3.02 |
| Limits 10,000 / 100 / 5 / 10,000 cells (2.10) | legal-review-table.r.the-limits and its four siblings, search, add, add-from-chat, column add, conv limit rules, export and email-export, picker footer | yes (one journey citation, r3.10) |
| Non-legal in a shared chat (3.4, N6) | legal-review-chat.r.a-table-in-a-chat-shared-with-non-legal-shows-one-line, legal-review-table.r.non-legal-people-never-see-a-table, conv legal-people-only and act-beyond rules, comment Non-legal mention, assign-from-chat, journey.sam step 4 | yes |
| The busy box (Q5) | conv.review-table-chat.r.one-message-is-answered-at-a-time, answer-a-non-legal-person's input-while-busy row, readings' one-at-a-time rule (a different queue, the request's 15.8) | yes |
| Undo (30, S4) | every rule with Undo in part-10: verify, unverify, edit, choose, restore, remove row and column, hide, archive (yes), restore (no), delete (no), template save (yes), rename by chat (yes, B6), assign, unassign, comments resolve/reopen/delete | yes |
| Export (26) | export.md (13 rules), email-export, archive's export rule, point-to-the-control export pointer, journeys | yes |
| Templates (27, S11, F4) | legal-review-template 00-about and create, add-from-templates, start-from-a-template, the template feature's scope rows | yes; F4's "owner and Edit" is read as the description's owner, Edit and Legal Admins, with a note |
| The Create page (9, S2) | send-from-the-create-page (5 rules), the screens page's create-page rows, start-from-sent-documents | no: which file types it takes (r3.03) |

Last, every one of the 73 pairs where an open question blocks a decided rule was read: in four the decided rule
already says one option (r3.01, r3.04, r3.06, r3.07); two more say it only through their words for an edge
(r3.08, r3.12); r3.02 is a fifth.

## 3. Cases tried

Answered by the book: Lena (Review) asks Clavia to share the table (the `unknown` who-may-not rule, its example
waits); Grace ticks Re-read the 12 verified answers too and 10 read the same (both examples wait on the outcome
question); Helen (Non-legal) says hi on Home (part-1's reply, decided); Nina's progress line on her 3 rows (9 of 21).
Not answered: r3.02 (a .png lands in a watched folder), r3.03 (a .png dropped on the Create page), r3.04 (Sam, View,
mentions Nadia), r3.05 (Matt reloads History after Roger deletes Grace's table), r3.07 (Skip after one pick).

## Findings

| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| r3.01 | conventions/review-table-chat.md | wrong-fact | r2.06's fix left a decided neighbour saying the open question's outcome. conv.review-table-chat.r.cant-add-columns-documents-instructions-rename (decided): "asked to share, or to save the table as a template, the words are legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not, never a pointer to Share or Save." The question that blocks that rule is open and offers the pointer: q.legal-review-chat-share-or-save-words-for-review options "… \| the pointer words, as for everyone: Use Share at the top of the table to add <name>. / Use Save › Save as template at the top of the table.". Suggested fix: drop "never a pointer to Share or Save" (the named rule already holds the words), so the decided rule only routes. | fixed (blocking; rt-fixer-3) |
| r3.02 | part-10-review-tables/legal-review-watched-folder/notice-changes.md | wrong-fact | legal-review-watched-folder.notice-changes.r.a-new-file-counts-towards-n-new (decided): "**When** a file that is not a row of the table arrives in a watched folder, **the system shall** add it to the folder's new files … so it counts towards "N new"", with no file-type condition. Its own question is open and recommends the other way: q.legal-review-watched-folder-a-new-file-of-another-type "no: only PDF, DOC and DOCX count, as only they become rows (recommended) \| yes, and Add and read them says how many it left out". Given 3 PDFs and 1 .png land in Renewals 2027, the decided rule shows "4 new", while legal-review-row.add.r.only-pdf-doc-and-docx makes 3 rows and legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column "make a row of each" says nothing of the fourth; legal-review-watched-folder.f.new-files' meaning says the same "the files that arrived in the folder and are not rows yet". Suggested fix: "a PDF, DOC or DOCX file that is not a row … unless q.legal-review-watched-folder-a-new-file-of-another-type", and move the other-types clause to an `unknown` rule the question blocks; f.new-files' meaning to match. | fixed (blocking; rt-fixer-3) |
| r3.03 | part-10-review-tables/legal-review-table/start-from-sent-documents.md | missing | The plan check's choice names the Create page: dec.2026-11-30.only-pdf-doc-and-docx-become-rows chosen "the Create page and the table’s Add files refuse other types" (Q3 "the Create page and Add files refuse other types"). No rule names the Create page for it, and two decided rules give a file of another type there two outcomes. legal-review-table.start-from-sent-documents.r.documents-show-as-cards-and-only-pdf-doc-docx: "**When** a person adds documents to the ask box (from its + menu, Upload files, Repository, SharePoint or Google Drive, or by dragging them onto it), **the system shall** show each document as a card … and shall count only the PDF, DOC and DOCX ones towards a review table", and its page's section 1 says the action starts "from the Create page's Start in chat or Start from the Repository"; legal-review-row.add.r.pdf-doc-docx-only-anything-else: "**If** a person picks or drops a file that is not PDF, DOC or DOCX, **then the system shall** refuse that file before it is uploaded". Given Grace drags a .png onto the Create page's box: a card left out at Send, or refused before upload? Suggested fix: a rule that the Create page's box refuses other types before upload with legal-review-row.add.t.only-pdf-doc-and-docx (citing the decision), and scope the cards rule to Home and a chat's ask box; add the new rule to the decision's `changes`. | fixed (blocking; rt-fixer-3) |
| r3.04 | part-10-review-tables/legal-review-comment/00-about.md | wrong-fact | Two decided rules and an example state the outcome of a one-way question whose default is wait. q.legal-review-comment-who-may-share-by-mention (open, `door: one-way`, `default_if_no_answer: wait`) recommends "no: only those who may share get Share with <name>?; for View and Review, Legal people without access are listed but cannot be picked". Yet legal-review-comment.r.a-mentioned-person-may-read-the-thread (decided): "**The system shall** let every person a comment mentions read the thread … a Legal person without access is shared View when the comment is sent"; its example legal-review-comment.x.sam-comments has Sam, with View, mention Nadia and "Nadia is shared View on sending and may read it"; and legal-review-comment.add.r.at-lists-people-with-access-then-legal-people-without (decided) lets anyone "on a pick insert @Full Name". The sibling example legal-review-comment.add.x.lena-mentions-nadia says the opposite ("Nadia is listed but cannot be picked by Lena"). Suggested fix: the read rule holds for "every person a comment mentions who may open the table"; the share clause and Sam's mention of Nadia wait on the question (move Sam's mention to someone on the table, or mark it waiting); the @ list rule says the without-access part of a pick is the `unknown` rule's. | fixed (blocking; rt-fixer-3) |
| r3.05 | part-10-review-tables/legal-review-chat/00-about.md | missing | Who reads a deleted table's chat is not carried by any rule, and the ripple row says more than the rules. The request: "Then "<name> deleted." (no Undo). The table leaves every list. Its chats stay in History, with the table replaced by "This review table was deleted."" (28.5). The ripple row on legal-review-chat/00-about.md: "the chat stays in History for everyone who had it". But the read rule holds only while the table exists: legal-review-chat.r.a-review-tables-chat-is-read-by-its-tables-people "**While** a chat holds a review table, **the system shall** let the table's owner, its Edit people, every Legal Admin and its Review people read the chat and send in it"; legal-review-table.delete.r.delete-name-deletes-table-answers-comments deletes the table with its people; and once no table is left the chat falls back to chat-thread.r.only-the-starter-may-read-it ("let only the person who started a conversation read it"). Card 12b: nothing `remembers` who had the chat at the delete, or until when. Given Grace's Supplier MSAs chat, Matt (Edit) and Priya (Review) in it, and Roger deletes the table; when Matt reloads History, then does he still have the chat? This is the same gap the Templates run had (round-templates-3 r3.01). Suggested fix: say in the read rule whether it holds for a chat whose table was deleted (the request's "Its chats stay in History" reads as yes for those who had it), with `remembers: the people who could read the chat at the delete, kept on the conversation, until the conversation is deleted`, and the delete rule and its ripple row naming it; or a one-way question to the person if the request is not plain enough. | yes |
| r3.06 | part-10-review-tables/legal-review-view/change-from-chat.md | wrong-fact | The r2.09 pattern. legal-review-view.change-from-chat.r.filter-value-show-only-ones-days (decided): "**the system shall** set their filters to that rule, in place of the ones they had". Its blocking question is open and asks exactly that: q.legal-review-view-chat-filter-replaces "Does the chat's rule replace their rules, or join them?" options "it replaces them, and Undo puts the old rules back \| it joins them as one more rule". Suggested fix: move "in place of the ones they had" into an `unknown` rule the question blocks, with its example waiting. | fixed (blocking; rt-fixer-3) |
| r3.07 | part-10-review-tables/legal-review-column/add-first-columns.md | wrong-fact | legal-review-column.add-first-columns.r.the-card-asks-again-until-skip-or-3 (decided): "until the person presses Skip, which closes it with legal-review-column.add-first-columns.t.skipped" (t.skipped "No columns yet. Ask a question, or use + Add column or Add columns in the table."), every time. Its blocking question is open and recommends the other option: q.legal-review-column-skip-after-a-pick "no: after a pick, Skip only closes the card with no message, since the table has columns (recommended) \| yes: the same words every time". Given Grace picks one suggestion, then presses Skip (journey.grace-asks-clavia-on-home step 7), the table has a column and the decided rule says "No columns yet". Suggested fix: Skip with no pick closes with t.skipped; Skip after a pick is an `unknown` rule the question blocks. | fixed (blocking; rt-fixer-3) |
| r3.08 | part-10-review-tables/legal-review-table/share.md | unclear | legal-review-table.share.r.done-saves-people-roles-and-general-access: "show … shared-with-n-more when people were added or legal-review-table.share.t.sharing-updated otherwise"; "otherwise" covers Done with nothing changed, which q.legal-review-table-share-closed-without-done (open) recommends shows no message. The text row t.sharing-updated already narrows it ("Done saved a role change, a removal or General access"). Suggested fix: "or Sharing updated when a role, a removal or General access changed". | no |
| r3.09 | journeys.md | unclear | The Review tables people list still says "Lee (Legal Junior) is on no table until he is mentioned." After r2.11's fix Grace shares Lee through Share (journey.priya-reviews-her-rows-while-the-table-is-archived step 15). Suggested fix: "until Grace shares him". | no |
| r3.10 | journeys.md | unclear | journey.roger-adds-columns-on-a-table-he-is-not-shared step 15: "2,600 documents with 6 columns … over 10,000 cells (legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over)" cites the up-to-10,000 rule for a 15,600-cell export. Suggested fix: cite legal-review-table.r.an-export-over-10000-cells-is-emailed. | no |
| r3.11 | journeys.md | unclear | journey.dana-views-and-priya-asks-beyond-review step 11: "Clavia says only the owner or a Legal Admin archives, from the list row's ⋯". The words Priya gets are legal-review-chat.point-to-the-control.t.only-owner-or-admin "Only <owner> or a Legal Admin can archive or delete this table.", which name no list row. Suggested fix: "Clavia says only Grace or a Legal Admin can archive or delete this table". | no |
| r3.12 | part-10-review-tables/legal-review-chat/answer-review-questions.md | unclear | legal-review-chat.answer-review-questions.r.assigned-me-left-me-rows-answers (decided) replies with t.you-have-n-rows ("You have 12 rows; 7 answers in them still need review.") for any person, which for 0 rows is the non-recommended option of q.legal-review-chat-no-rows-assigned-words ("You have 0 rows; nothing needs review."). Suggested fix: "for a person with at least one row assigned", naming the question for none. | no |

Totals: 12 findings; blocking 7 (wrong-fact 5: r3.01, r3.02, r3.04, r3.06, r3.07; missing 2: r3.03, r3.05);
non-blocking 5 (unclear: r3.08 to r3.12).

## Open findings

Filled by rt-fixer-3 (`prd-work/review/fix-round-review-tables-3.md`). r3.01, r3.02, r3.03, r3.04, r3.06 and r3.07
were fixed after this round (their blocking cell above reads "fixed"); r3.08 to r3.12 (non-blocking) were fixed too.
One blocking finding is left for the person:

| finding | what | why left open |
|---|---|---|
| r3.05 | q.legal-review-chat-who-reads-a-deleted-tables-chat: who reads and sends in a chat whose review table was deleted (legal-review-chat.r.a-deleted-tables-chat-is-read-by-the-people-who-had-it, unknown, with a `remembers:` of the people who had it at the delete; the delete rule and both ripple rows name it) | the request says only "Its chats stay in History" (28.5), not for whom; the table's people are deleted with it, so who keeps the chat is a permission and privacy door a person decides (one-way, default wait) |
