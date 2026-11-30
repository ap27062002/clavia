# Split of legal-review-table.start-from-a-search (2026-11-30)

Change note: prd/changes/open/chg.2026-11-30.split-start-from-a-search.md. Things a reviewer should look at:

1. **Split line.** The old page had two triggers: the Create page's Send of words only (started_by
   legal-review-chat.send-from-the-create-page) and the question card's option (started_from
   screen.question-card.option). The feature page has one scope row for both (search-the-repository), so the
   split follows the triggers, with the card's rules where kind.review-table-card.put-these-documents-in-a-review-table
   puts them. Counts: legal-review-table.search-for-documents 10 main rules (11 with the edge rule over-10000),
   legal-review-table.start-from-found-documents 5 main rules.
2. **The search page is at the cap (10), not under it.** The cap is "may reach 10", so R39 passes. Adding any rule
   to the search later will put it over again.
3. **Placement calls a reviewer may move** (any move must keep the search page at 10 or less):
   - a-legal-person-is-asked-with-the-card (the card is shown at the end of the search reply) sits with the card,
     as the card kind does. Moving it back to the search page gives 11 there.
   - named-sharepoint-google-drive-folder-order has two halves: the folder is opened when the words name it
     (screen text found-the-folder, on screen.composer.send) and only matching files become rows when the table
     is made (folder-files-left-out, on screen.question-card.option). It sits with the card. Its question
     q.legal-review-table-search-folder-is-watched moved with it. Moving it to the search page gives 11 there.
   - window-results-ordered-renewal-date-sorted also says the rows keep the order; it stays on the search page,
     where the reply's "Sorted them by renewal date" is.
   - msas-renewing-in-90-days (the happy path, which also lists the three card rules) sits on the search page,
     where 8 of its 11 rules are. The card rules use-these-documents and use-these-documents-table-made have
     no example on their own page; their examples list names it there.
4. **Verb `domain` for the search page**, no started_from (K12), no writes_fields and no touches: it makes no
   table. It names the chat (chat-thread.f.title, in uses of chat-named-search-contracts-renewing-jan), as the old
   page did with no field in writes_fields. Its row in legal-review-table's actions table reads "search the
   Repository from words". start-from-found-documents keeps the old page's verb create, start, writes_fields,
   touches and its ripple row.
5. **start-from-found-documents has no started_by.** Naming the search in it would need a journey running the
   search and then the card back to back (J4); the journeys write the ask and the Use these documents press as one
   step. Open: should the journeys get a separate search step before each press?
6. **Who now starts the follow-on actions.** legal-review-row.add-from-the-repository,
   legal-review-column.add-first-columns-from-the-request and legal-review-chat.open-a-table are started_by
   start-from-found-documents (the action that makes the table), as the journeys run them right after a Use
   these documents step. The removed pages legal-review-row.add and legal-review-column.add-first-columns keep
   the old id in their starts, for the record.
7. **Journeys.** Steps where Ana or Grace ask and press Use these documents run start-from-found-documents
   (kestrel-msa step 22, grace-reviews-supplier-msas step 4 and the scene words of steps 2 and 3, grace-asks-clavia
   step 14); the Create page journey's step 2 runs search-for-documents. Only action ids changed.
8. **Mentions in other pages' rule text** (send-from-the-create-page, answer-on-home, start-from-sent-documents,
   conventions/review-table-chat, add-from-chat) named the old action id; each now names the new action it
   means, with no other word changed. In send-from-the-create-page's rule "words only start
   legal-review-table.search-for-documents, which searches the Repository and asks with its card", the card is
   now start-from-found-documents' rule. kind.review-table-card.add-these-or-start-a-new-table names
   start-from-found-documents (the card answer that makes the table), not the search.
9. **Rows added, not moved.** Search page: part-way row ~legal-review-row.s.assigned (K18) reworded "a search makes
   no table, so it has no assigned rows", same answer, rule and source; case rows copy (n/a: a search makes no
   table), who-may, deleted-link and server-check copied. Card page: same-time, outside, time, empty-input and
   read-cap copied; time, empty-input and read-cap name the example or rule now on the search page.
10. The open change note chg.2026-11-30.review-tables-feature keeps the old action id in its own rows, as the
    earlier splits left it; rename_ids.py rewrote the moved ids there. prd-work/plan-review-tables.md (an old plan)
    still names the old row ids and was not touched.
