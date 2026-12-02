# Coverage check 1: the Review tables request against the book

Checker: a fresh reviewer who wrote none of the pages (2026-11-30).
Input: `prd-work/pm/request-2026-11-30-review-tables.md`, lines 8–1753: Part A §1–§31, Part B §B1–§B14,
the decisions log (rounds A–H, R, round 7), the answers in chat (lines 1737–1742) and the plan-check
block (lines 1744–1753). The plain-line copy (lines 1755 on) was not read.
Book read: `prd/part-10-review-tables/` (all 143 pages), `prd/screens/part-10-review-tables.md`,
`prd/conventions/review-*.md`, `prd/decisions/dec.2026-11-30.*`, `prd/part-0-front/*`, and the rows of
parts 1, 4, 6 and 9 that name review tables.

How it was checked:
1. Index: `prd-work/plan-review-tables.md` §16 has one row per request line. Every id it names for lines
   8–1753 exists in `prd/` (checked by script against 18,656 defined ids). The one exception is the
   wildcard `chat-turn.r.question-card-*` (line 1723), which is a family name, not an id.
2. For each line, a script measured how many of the line's content words are in the text of its mapped
   ids, and whether every quoted string in the line ("…") is anywhere in the book (with tolerance for
   `<placeholder>` gaps). 140 lines fell below the threshold or had an unmatched quote. Each of those was
   then read by hand against the book text.
3. Part B was also checked by hand for every exact message, card, routing row and "never" rule (B2.1
   rows 1–12, B3.4, B4, B6.1–B6.12, B7, B8, B9, B11–B14). Part A §30 and Part B §B14 were checked
   message by message. §31 was checked item by item against the feature pages' `out` rows.
4. Lines that the script scored high were taken as held unless a hand check found otherwise. Not every
   held rule was read in full, so a meaning change hidden in a high-scoring line could have been missed.

## Counts

| verdict | lines |
|---|---|
| covered | 1,257 |
| partly | 7 |
| changed | 0 |
| missing | 0 |
| n/a (headings, table headers and dividers, lead-ins, contents list, prototype and PR answers: lines 1705, 1742) | 131 |
| **lines in range** | **1,395** |

No request line is missing, and none has its meaning changed. Seven lines are shortened. All seven are
examples or exact words. None is a rule.

## Lines that are not fully covered

| line | request words | status | nearest id | what is missing |
|---|---|---|---|---|
| 60 | Typical jobs: "which supplier agreements renew before June, and what notice do we need to give", "which NDAs let the other side assign", "what is the liability cap in every MSA" | partly | feat.review-table-screen.scope.the-grid | The scope row says only "questions asked of many contracts at once". Two of the three jobs are nowhere in the book. The NDA one survives only as an example's input (legal-review-chat.answer-on-home). Fix: put the three jobs in the scope row, or in the feature's job line. |
| 1104 | B2.1 row 5: ("When does the Kestrel agreement renew?", "What is the liability cap with Brightline?") | partly | kind.review-home-message.one-document-question | The kind row gives no examples. The first example lives only in an answer-on-home example. The second appears only as "for Brightline" in legal-review-chat.answer-from-the-table. Fix: add both examples to the kind row. |
| 1125 | The card shows the set: "<N> documents" and where they are from ("Repository", "SharePoint · Legal / NDAs", "Google Drive · Commercial / Renewals 2027", "Your computer", or one line per source when several) | partly | legal-review-table.start-from-a-search.r.a-legal-person-is-asked-with-the-card; kind.review-table-card.put-these-documents-in-a-review-table | The rule says "where they are from, one line per source". It drops the four line forms: Repository; SharePoint · <folder>; Google Drive · <folder>; Your computer. Fix: name them in the rule, or add a `.t.` row. |
| 1426 | "From my readings, three things stand out. … 35 of the 59 give us no way to end early without cause (we can walk away on notice from 15), so for most suppliers the renewal notice is our main lever. And 14 suppliers …" | partly | legal-review-chat.sum-up-after-reading.x.three-things-stand-out | The example puts "…" where the middle sentence should be. The 35-of-59 fact is kept in `given`, but the words "we can walk away on notice from 15 … our main lever" are gone. Fix: quote the message whole. |
| 1461 | Reasoning example: "… Clause 14.2 renews it for further periods of 12 months unless either party gives at least 90 days' written notice before then.[2] Counting back 90 days from 1 Mar 2027 gives 1 Dec 2026." | partly | conv.review-reading.r.reasoning-few-sentences-document-says-clavia, and its example at prd/conventions/review-reading.md line 755 | The example's reasoning stops after [2] and adds B8.3's next line ("I also checked the schedules…"). The working-out sentence "Counting back 90 days from 1 Mar 2027 gives 1 Dec 2026." is nowhere in the book. Fix: put it back in the example. |
| 1595 | B14 After reading: "From my readings, … None of these answers is verified yet, and N need review." | partly | legal-review-chat.sum-up-after-reading.t.none-verified-yet | The text row reads "…and 65 need review." That is the B7.5 sample (line 1427), not the B14 template with N. A screen-text check against this row would hold the literal 65. Fix: make the `.t.` text "…and N need review." and keep 65 in the example. |
| 1753 | Plan check Q6: "the item shows, off; its hover says the platform team connects it until Settings can" | partly | legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off; screen.review-add-files-menu.sharepoint / .google-drive; screen.review-create-page.sharepoint / .google-drive | The rule and all four screen rows say the hover tells you "the platform team connects it". "Until Settings can" is only in the rule's source quote. Fix: add "until Settings can" to the rule sentence and the four screen rows. |

## Notes on lines judged covered (no verdict changed)

- **Superseded log lines.** These are held as replaced by the later word, and the book says so in each place:
  - E3 "Flag is not available on a verified answer" is replaced by S8 (legal-review-answer/00-about.md).
  - D4 "A re-run skips verified answers: N verified answers were kept." and Default #7 are replaced by S7 (legal-review-column/edit.md, legal-review-column/00-about.md).
  - E10 ‹ › in the document view is replaced by S9 (feat.review-table-review.scope.document-switcher).
  - F4 "Templates view on the list" is replaced by S11 (feat.review-table-templates.scope.templates-view, out).
  - P5's own chat is replaced by R1.
  - P11's ask-box words ("Describe what you want to review, and add the documents") are replaced by A9.1's "Add the documents, and say what you need to know from them" (screen.review-create-page.ask-box).
  - B6's row ⋯ list and its optional "Columns and Verified (N of M)" list columns are replaced by S3 and A7.1/§31 (feat.review-tables-list.scope.columns-menu-and-group-by, out).
  - D3's dropped "Over 200 docs read 5 first" needs no row. legal-review-column.preview.r.preview-only-from-add-column-and-add-columns holds what replaced it.
- **Placeholders.** Screen rows write a placeholder as "(for example …)" where the request says "e.g. …". Examples: line 507, "e.g. Liability cap" → screen.review-column-card.name; line 510, the prompt hint. Where a `.t.` row exists, it keeps "e.g." exactly (legal-review-column.generate-drafts.t.box-hint; the prompt hint in legal-review-column/add.md). Held as the book's convention, but the column-name placeholder has no `.t.` row.
- **"/" alternatives.** Alternatives joined by "/" in request messages are written with "or" in kinds rows. For example, line 1070, "· N results / No results", becomes kind.review-thoughts-step.searched-the-repository "· N results, or No results". Held.
- **Inputs paraphrased.** Example inputs in routing lines are paraphrased in rules but kept in source quotes or examples. This covers lines 1279, 1299, 1303, 1304, 1317, 1334, 1337, 1347, 1350, 1411, 1505 and 1506, for example "remove / delete <column>" → "remove <column>" or "delete <column>". Held: every output message on those lines is exact.
- **§31 Planned for later.** All nine bullets have `out` rows:
  - feat.review-table-start.scope.review-a-vault
  - feat.review-table-lifecycle.scope.save-to-vault
  - feat.review-table-documents.scope.repository-folders-watched
  - feat.review-table-start.scope.review-in-a-table-from-the-repository-list, plus part-6 feat.repository-list.scope.review-in-a-table
  - feat.review-table-documents.scope.intake-documents-and-more-sources
  - feat.review-table-documents.scope.grouping-amendments
  - feat.review-table-templates.scope.manage-templates and .templates-with-playbooks
  - feat.review-table-columns.scope.playbooks
  - feat.review-table-share-and-export.scope.comments-and-history-in-exports and .document-source
  - feat.review-tables-list.scope.columns-menu-and-group-by

  The request's own "no"s have `out` rows too: Source column, Lock, Yes/No type, calculated columns, Repository columns, watched-folder list, Draft/Publish, comments in the document view, confidence numbers, zoom, and a verified-only role.
- **Plan-check answers Q1–Q6.** Each has its decision page and the rules plan §A names:
  - Q1: dec.2026-11-30.review-table-chat-lives-in-part-10.
  - Q2: dec.2026-11-30.home-adds-the-review-table-paths; chat-thread.ask.r.review-table-paths-join-home-for-legal-people; legal-review-chat.home-small-talk.r.cant-help-only-when-nothing-else-fits and .r.a-non-legal-greeting-leaves-out-review-tables.
  - Q3: dec.2026-11-30.only-pdf-doc-and-docx-become-rows; legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows.
  - Q4: dec.2026-11-30.the-daily-digest-has-a-review-table-section; legal-request.send-daily-digest.r.a-section-for-review-table-rows and the rewritten .r.lists-the-requests-assigned-to-them.
  - Q5: dec.2026-11-30.a-review-table-chat-waits-as-every-chat; conv.review-table-chat.r.one-message-is-answered-at-a-time.
  - Q6: dec.2026-11-30.an-unconnected-folder-source-shows-off; see line 1753 above.

  The part-9 rule ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets carries the review-table point in its prose, waiting on q.legal-review-notices-and-the-switches.
- **Unknown rules.** About 60 part-10 rules are `status: unknown` with a question. Those sampled are true gaps or clashes in the request. For example, legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view: a View or Review person may comment, but only owner, Edit or Legal Admin may share. They are held-with-question, not faults, and are not counted above.
- **Exact messages.** Every quoted message in §30 and §B14, and in B1–B13, is in the book word for word, placeholders aside, except lines 1426, 1461 and 1595 above.
