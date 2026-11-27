---
slice: slice.google-docs-add-on-sidebar
kind: today-check
checker: today-checker-s1-fresh
made_at: 2026-11-27T09:30:49Z
status: done
skill_version: git:37cdd11a5 files:882d9a07
---

# Today check: the Clavia sidebar in Google Docs, as the code does it today

Sample from `check.py --sample`: t.01, t.02, t.06, t.08, t.11, t.14, t.16, t.20, t.21, t.22, t.29, t.30, t.32, t.36, t.39 (15 of 38 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | Code.gs onOpen adds the one item 'Open Clavia' to the add-on menu (onInstall calls onOpen); showSidebar opens Sidebar.html titled Clavia |
| t.02 | yes | yes | yes | appsscript.json oauthScopes lists exactly documents.currentonly, script.container.ui, drive.file, documents; the README line only restates it, the manifest is the code |
| t.06 | yes | yes | yes | the config.ts quote is a comment, but the code agrees: SIDEBAR_ORIGINS_BY_MODE development and production are [], and postMessageTransport.connectToSidebar settles the hello null at once when origins is empty and drops any message whose origin is not listed; useSidebar then sets no-sidebar and the pane draws SidebarNotConnected |
| t.08 | yes | yes | yes | TOKEN_STORE_KEY 'clavia-gdocs-at' in window.localStorage (a blocked store gives null); useSidebar takes hello.token ?? tokenInFrame() and hands the frame copy back to the add-on with saveToken |
| t.11 | yes | yes | yes | readModel walks each table row and cell, tagging each paragraph with cell "start:row:col"; headers and footers are walked as place header/footer, and documentText reads bodyParagraphs, which keeps only place body |
| t.14 | yes | yes | yes | Google host source is only { title, url } (no documentId, requestRowId, version), so runSource returns {} and runFrom = 'word'; workflow _45 (the only version on disk) sets src 'word' when empty and refuses anything but word or request |
| t.16 | yes | yes | yes | runGate.onRunPressed returns 'refuse' for another playbook while one goes, and useReviewSession returns on refuse; a second Run of the same playbook gives 'show' (the going run is shown), so no second run starts either way |
| t.20 | yes | yes | yes | NO_SUGGEST_PLACES is header and footer only, and Place has no cell value; the "table cell is not on the list" quote is a comment, the Set line is the code. A suggestion can still be refused for a refused request kind (SUGGEST_REFUSED_REQUESTS), which is not about cells |
| t.21 | yes | yes | yes | apply.ts returns preflight-failed code suggest-not-allowed before batchUpdate when run.mode.track; GOOGLE_MESSAGES gives the quoted line plus "Apply it without tracking instead." Absence: suggestRefusal / NO_SUGGEST_PLACES / suggest-not-allowed are read only in the engine and unapplied.ts, and no .tsx in review or gdocs reads a paragraph's place, so nothing turns the tracked choices off beforehand |
| t.22 | yes | yes | yes | locate.checkRegion refuses (preflight-failed, unmatched-part) when any paragraph of the region differs in tabId, segmentId or cell from the first; it runs in locate, before any batchUpdate |
| t.29 | yes | yes | yes | googleDocsHost keeps copies in a Map in memory, set on settle and read by undoSettle; no localStorage or sessionStorage in the file |
| t.30 | yes | yes | yes | REFINE_PLAYBOOK_CLAUSE = WORD_ADD_IN_REFINE_CLAUSE (callables.ts); the Google pane lazy-loads the same review/PlaybookReviewScreen the Word pane uses, whose SuggestionCard holds Edit with AI |
| t.32 | yes | yes | yes | GOOGLE_CHAT_SOURCE 'GOOGLE_DOCS' is passed as chatSource and keepOnlyThisDocumentsChat(GOOGLE_CHAT_KEY, doc.url) keeps one per Doc address; the wordAsk.ts quote is a comment, but the code agrees: data/chatCase.ts LISTED_SOURCES = [undefined, NEW_CHAT_SOURCE, PLAYBOOK_CHAT_SOURCE] and History reads one list per tag |
| t.36 | yes | yes | yes | code: googleDocsHost wires apply, settle and undo through the engine, the pane draws the review screen or GoogleAsk; book: 00-about.md says "Nothing of it is built", and all 8 action pages carry ours: no-code-yet |
| t.39 | yes | yes | yes | GOOGLE_ASK_TOOLS maps ASK_TOOLS keeping each name (only two descriptions are reworded) and adds one more, verify_doc; each read is docs.get(INLINE), asked once more on failure. The claim does not name the extra verify_doc tool, a small gap, not a wrong fact |
