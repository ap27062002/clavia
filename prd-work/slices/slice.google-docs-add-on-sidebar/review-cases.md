---
slice: slice.google-docs-add-on-sidebar
round: 1
status: done
checked: [google-docs-add-on.apply-suggestion.k.google-writes-skip-the-role-check, google-docs-add-on.run-playbook.k.source-google-in-four-places, google-docs-add-on.erase-a-run.k.runs-already-stored-as-word, google-docs-add-on.erase-a-run.k.more-than-one-page, google-docs-add-on.apply-suggestion.k.write-unconfirmed, google-docs-add-on.apply-suggestion.k.comment-refused-after-the-suggestion, google-docs-add-on.sign-in.k.a-token-copy-in-the-frame, google-docs-add-on.ask-clavia.k.a-chat-outlives-the-run-erase, google-docs-add-on.ask-clavia.k.back-to-an-earlier-doc, google-docs-add-on.run-playbook.k.two-people-on-one-doc, google-docs-add-on.ask-clavia.k.selection-polled-all-day]
skill_version: git:37cdd11a5 files:882d9a07
---

# Review of cases: slice.google-docs-add-on-sidebar

Rows checked: 11. One-way rows checked: 9 of 9. Section 1 has no "no one is part way through" line. Sample of the other rows (sections 3 to 7, in file order, 4 history rows then the two-way other rows): number 5 `google-docs-add-on.run-playbook.k.two-people-on-one-doc` and number 10 `google-docs-add-on.ask-clavia.k.selection-polled-all-day`.

What was checked, in short:
- No one-way door is decided by an agent. The 5 one-way `unknown` rows each name an open question in section 8 with door one-way. The 4 one-way build-task rows (source-google-in-four-places, more-than-one-page, a-token-copy-in-the-frame, back-to-an-earlier-doc) each follow an agreed decision with `decided_by: Vinay Khatri` from a pm:answers.md quote, and the answer says what that decision says.
- Code quotes found again: fe2:Code.gs "function claviaBatchUpdate(requests, writeControl) {" (no token or role read in it), be:_45 "if (src.isEmpty()) src = 'word'", be:_45 "storage_by_unifyapps_delete_records" (one delete), fe:gdocs/engine/apply.ts "if (failure === 'unanswered')" and "if (run.mode.wantComment && region.length) {", fe:gdocs/useSidebar.ts "const kept = hello.token ?? tokenInFrame()", fe:gdocs/ask/GoogleAsk.tsx "keepOnlyThisDocumentsChat(GOOGLE_CHAT_KEY, doc.url)", fe:gdocs/GoogleDocsPane.tsx "const SELECTION_EVERY_MS = 2000".
- Door words (C09): no two-way row changes sends, people inside, stored shape or deletes data.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | google-docs-add-on.sign-in.k.a-token-copy-in-the-frame | unclear | book:part-7-contracts/google-docs-add-on/sign-in.md "Sign in is a pop-up, then a token the add-on keeps"; slice:hard-parts.md "hp.token-copy-in-frame" offers two ways (the frame copy goes, or sign-out clears both) and the answer picks the first. Both follow the decision, so this is a two-way build choice inside a decided rule, not a new door; the reason could say why the frame copy goes rather than sign-out clearing both | no | open |
