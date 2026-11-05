---
id: book.changes
kind: front
title: Changes
status: draft
---

# Changes

One line per merged change note, newest first.

- 2026-11-05: a document's first version reads "<document name> v1" — QA ruled for the PM on LB-437 that v1 is named for its document, not the "First draft" or "Uploaded" every v1 was stored with; the request page reads it so, a name a person gave stays (legal-document.add.r.the-first-version-is-named-for-the-document), and the automation still storing the shared name is the developers' gap f.2026-11-05-first-version-stored-with-a-shared-name.
- 2026-11-05: chg.2026-11-05.lb-494-position-order — a clause's positions on the playbook page read Starting Position, Not acceptable, Fallback, Fallback 2 …, as the reference app has them (LB-494).
- 2026-11-05: chg.2026-11-05.lb-207-search-marks — a playbook search marks each place its words sit, counts the matches, and moves between them with Enter (LB-207).
- 2026-11-05: a Word session ends on the same version, after 30 idle seconds — the PM re-ruled the spec's 9.9 version-on-close line: an idle close stamps the time and makes no version, the session's edits being already on the newest version's live doc (legal-document.reclaim-as-version.r.a-session-close-makes-no-version, superseding r.a-closed-or-idle-session-becomes-a-version), and the idle drops from 10 minutes to 30 seconds (q.legal-document-editor-idle-is-30-seconds); the deployed sync's version branch and 10-minute idle are the developers' gaps (f.2026-11-05-editor-sync-still-makes-a-version, f.2026-11-05-idle-is-still-10-minutes).
- 2026-11-05: both at once — the PM answered the two concurrent-editing questions: Open in Word no longer locks the request page, both edit at once and the Word copy coming back is merged with what was typed here (legal-document.edit-in-place.r.word-and-the-page-edit-at-once, the app's lock today being the developers' gap f.2026-11-05-page-still-read-only-while-in-word); and the per-paragraph clash offer is confirmed as drafted (legal-document.edit-in-place.r.a-clash-asks-whose-words-stay, "this is fine").
- 2026-11-05: a comparison is born as tracked changes — the PM ruled the stored comparison file carries its differences as real Word tracked changes, openable and editable in Word (legal-document.r.a-comparison-is-born-as-tracked-changes, q.legal-document-a-comparison-is-tracked-changes); today's coloured ink is the developers' gap (f.2026-11-05-comparison-redline-is-ink-not-tracked-changes).
- 2026-11-04: LB-471 the counterparty's person keeps its label — legal-request.f.contact stays "Contact" on the request card and "Their contact" on Details, not "Signatory", as QA chose (q.legal-request-the-counterpartys-person-stays-contact, Aashima Chopra). No app change: both screens already read so.
- 2026-11-04: comparisons stay editable — the PM ruled against the code's read-only gate: a comparison takes new versions and is edited like any document (legal-document.add.r.a-comparison-takes-new-versions, q.legal-document-comparisons-stay-editable); the deployed refusal is the developers' gap (f.2026-11-04-comparison-still-refused-a-new-version).
- 2026-11-04: LB-481 compare shows its work — while `Legal Document | Compare` runs, a pending row with a ring is first in the
  document lists and the pane shows Comparing v<a> with v<b> and its steps; a failure clears both (screen.request-page.compare-pending).
- 2026-11-04: chg.2026-11-04.the-request-card-can-be-edited-by-hand — the person who started a Submit with AI chat can change its draft's
  card by hand; their change wins and Clavia asks first (LB-425).
- 2026-11-04: chg.2026-11-04.playbook-row-menu-all-options — a Playbooks list row's menu holds View, Edit with Chat, Rename, Share, Duplicate, Copy Link, Download and Delete again, each for whoever the same action lets in, and the list's Share dialog is a second place to choose who can view (dec.2026-11-04.playbook-row-menu-all-options, decided by Vinay Khatri, reversing Copy Link and Download only; LB-212).
- 2026-11-04: LB-286 quotes moved — the request page gained a Signatures tab, and a document's Delete is off while it is
  out for signature or signed (legal-request.r.an-envelope-out-blocks-delete-and-new-versions); two code quotes follow. The Signing export is v12 only; the book cites v12, and says the auto-move to Done is off.
- 2026-11-04: chg.2026-11-04.a-document-delete-asks-first — a document's Delete asks "Delete {title}?" first, warns when
  it is out for signature or signed, offers no Undo, and is shown only to a Legal role (LB-329).
- 2026-11-04: chg.2026-11-04.intake-asks-whose-paper — intake asks whose paper for an NDA, a Drafting request and a Privacy
  request, and asks for their document when it is theirs (LB-427).
- 2026-11-04: chg.2026-11-04.download-gives-a-non-legal-assignee-only-their-threads — a Word download gives a
  non-Legal assignee or delegate only the threads that name them (LB-330).
- 2026-11-03: chg.2026-11-03.a-document-delete-is-permanent — a document's delete is permanent and a Legal role's
  only; a request's delete is a legal admin's only on the server (LB-329).
- 2026-11-03: chg.2026-11-03.doc-row-pill-shows-the-version-on-screen — a document row's version pill
  says the version on screen for the open document, as the reference does (PR #281, LB-194).
- 2026-11-03: chg.2026-11-03.lb-291-a-person-with-no-name-reads-unknown-user — Unknown user for everyone with no name on Playbooks, builder accounts and deleted people alike; blank while names load; no raw ids; the Share dialog keeps nameless people (LB-291, Sujal Aggarwal).
- 2026-11-03: chg.2026-11-03.playbooks-list-not-ok-answers — the Playbooks list says what went wrong (a refused read's reason, a dash for a failed or cut clause count, a line for a cut read) and its row menu is Copy Link and Download only, the owner downloading the current draft and anyone else the published version (dec.2026-11-03.playbooks-list-honest-and-row-menu, decided by Sujal Aggarwal; LB-308, LB-309).
- 2026-11-03: chg.2026-11-03.playbook-writes-through-server — the Playbooks screens write a playbook's name, description, clauses and sections through `LB | playbook.edit`, make a blank draft through `LB | playbook.create`, and keep the playbook's chat id through `LB | playbook.save_chat_id`; who can view it and its link name are still written by the browser (LB-295..LB-302, LB-310, LB-311).
- 2026-11-03: chg.2026-11-03.playbook-archive-v4-and-chat-id — the book now quotes the newest playbook archive automation: a restore always goes to drafts, an archive of an archived playbook is refused, and the delete takes clause and version rows a page at a time. The playbook chat id field and its store are built on the server, with no screen yet (LB-301, LB-303, LB-304, LB-311).
- 2026-11-03: chg.2026-11-03.lb-319-one-upload-a-new-version — a document's ⋯ menu has one Upload a New Version, which opens the Upload v<n> dialog; Upload Their Markup and Upload Our Revision are gone from the code, their rows kept as the record (LB-319).
- 2026-11-02: chg.2026-11-02.playbook-chat-follows-part-2 — part 1 now says a playbook's chat is picked by the chat id the playbook keeps (none for a new playbook, a copy, a hand-over or a deleted chat), as part 2 decided; the two written opening turns are marked as never drawn, and deleting the chat clears the id
- 2026-11-02: chg.2026-11-02.no-member-records — no automation or screen reads member records; people are the app's platform users, legal is the app Legal role, and stored member keys were migrated to user ids (unmatched sample people cleared).
- 2026-11-02: chg.2026-11-02.review-as-their-changes — Review v<n> as <side>’s Changes is in the code and hidden: a round from two versions, the review page and the response text, with no server part; storage and compare stay open.
- 2026-11-02: chg.2026-11-02.version-popover — the version list ends, under a rule, with Upload a New Version, which names the version in a dialog as the prototype does; Compare is in the code and hidden.
- 2026-11-02: chg.2026-11-02.request-page-via — the request page's header says where the request came in, after who it is from and set off with its own dot: via the channel's logo and name, or via the quill and Manual for one made in the app.
- 2026-11-02: chg.2026-11-02.request-page-loader — the request page shows one circular loader in the middle of the page until the request is read, not the words Loading this request… at its top left; the words stay as the loader's label.
- 2026-11-02: chg.2026-11-02.playbook-comments — comments on a playbook behave as ChargePoint UAT's artifact comments do (dec.2026-11-02.playbook-comments-follow-chargepoint), stored on legal_comment with a playbook and a clause and read and written only through one gated automation (dec.2026-11-02.playbook-comments-are-legal-comments).
- 2026-11-02: chg.2026-11-02.who-may-change-a-request — status, Mark as Completed and the due date are the assignee's or a legal admin's; assigning is a legal admin's only (dec.2026-11-02.who-may-change-a-request). The screens follow it, and the server refuses everyone else from Update Field v11.
- 2026-11-02: chg.2026-11-02.intake-column-sort — a column's heading sorts the Intake list on the server, as the prototype's table does; a press keeps the rows and the column widths on screen. Also opens q.legal-activity-update-field-who-may-change-status-assignee-done for the PM.
- 2026-11-02: chg.2026-11-02.row-menu-delete — the Intake row menu's last item says Delete, as the prototype's does; the request page's own menu keeps Delete Request.
- 2026-11-02: chg.2026-11-02.in-app-source-is-manual — a request made through the form or in a chat says Manual as its source, as one made by hand does; the stored words stay `form` and `chat`, and the Source filter's one Manual choice lists all three.
- 2026-11-02: chg.2026-11-02.intake-list-scrolls — the Intake list loads as you scroll, 25 per read with one batch read ahead, no Previous or Next, no page in the address and no count line; the paging row had quoted only the code. Playbooks' half waits for part-2-playbooks (findings f.2026-11-02-playbooks-list-has-no-page).
- 2026-11-01: chg.2026-11-01.teams-roles-visibility — the PM's Teams × Roles access model lands whole: the matrix stated once on dec.2026-11-01.teams-and-roles-decide-visibility, the role layer widening the 2026-10-31 who-may-read answer in two named directions, per-role comment and message visibility (Senior Legal by marked inference), the reporting line answered and deferred, and the mention boundary at the deal team.
- 2026-11-01: chg.2026-11-01.comments-follow-who-may-read — the comment controls follow who may read and change a comment: + Comment and Comment on selected text for legal only, Reply and status only where the person may, the requester view lists the comments that mention them; legal is the Legal or Admin app role, and every gated read now lets a Default-only requester in.
- 2026-11-01: chg.2026-11-01.email-with-outlook-built — Email with Outlook is built: the dialog follows legal-email.create, Open in Outlook hands a draft with the approved versions to Outlook through Legal Email | Create, and a legal admin is told by the Admin app role.
- 2026-11-01: chg.2026-11-01.open-in-word-through-sharepoint — Open in Word is built for legal through SharePoint; one new rule on the page re-reading while Word has the file, with 1 question for the PM.
- 2026-11-01: chg.2026-11-01.web-review-redline — part-7-contracts opens with the web Review screen's redline (Accept, Reject, Accept all, Reject all, Edit, Restore original, Finish review): every control a target, every behaviour an open question, eight new questions with four one-way doors.
- 2026-11-01: chg.2026-11-01.reads-go-through-gated-automations — LB-109: reads of the legal objects go through gated automations that test the signed-in person, then direct access is taken off every role but legal's (decided by Sujal Aggarwal).
- 2026-11-01: chg.2026-11-01.download-carries-the-readers-comments — new action page legal-document.download; the Download control row and the documents feature now point at it; 2 questions for the PM.
- 2026-10-31: chg.2026-10-31.chat-history-parity — the rail's History and a new History page follow the enterprise chat: one list of the agent's conversations, newest message first (decided), a header that folds anywhere (decided), See All opening the History page (decided) and Rename as the Rename Chat dialog (decided); the chat store's conversations leave the rail, and a chat's delete for good waits on a one-way question.
- 2026-10-31: chg.2026-10-31.after-lb-85-90-95-192 — the book says what the code does after LB-85 (every document reaches the requester), LB-90 (no Follow control; Following is the deal team), LB-95 (nothing is masked) and LB-192 (only .docx is added; server half on main, screen half in #122).
- 2026-10-30: chg.2026-10-30.request-menu-clavia-items — LB-175: the request page's ⋯ menu takes the PM's items, adding Mark as Completed and Share; the Requester view already matched.
- 2026-10-30: chg.2026-10-30.one-empty-state — LB-185: one empty state for Intake and Playbooks, drawn everywhere a screen can be empty, including the places that drew nothing; a filtered list that matches nothing now says so and offers Clear filters.
- 2026-10-30: chg.2026-10-30.intake-list-clavia-look — LB-190: the Intake list takes the PM's five filters (Status, Assigned to, Submitted by, Source, Due), a count beside every view and option, and the prototype's row-menu glyphs; Type is gone as a filter and a column.
- 2026-10-29: chg.2026-10-29.submit-with-ai-opens-the-agent — LB-99 and LB-107: Submit with AI opens the Clavia Intake agent, so the conversation ends in a stored request, and Show earlier activity keeps the reader on their row
- 2026-10-29: chg.2026-10-29.masking-at-done — LB-95: a request's free text (the ask, notes, replies, message bodies) is masked when it moves to Done; names stay, and the erase for a member's name is not built because the PM has not decided one
- 2026-10-29: chg.2026-10-29.update-field-guards — LB-88 and LB-127: Update Field refuses moves off Done, stage jumps, a side outside Waiting and a change made from a stale copy, writes two lines on leaving Waiting, and every Intake control runs one call at a time
- 2026-10-29: chg.2026-10-29.create-routes-on-the-server — LB-113 and LB-93: the gated Create Request runs Route Request on every submission, so the form no longer routes, and a submission that breaks part way is taken back
- 2026-10-29: chg.2026-10-29.intake-moves-to-legal-objects — Intake reads and writes the legal_* records; the OBJ_lb_request pages are kept as removed history (LB-102)
- 2026-10-29: chg.2026-10-29.request-page-clavia-look — the request page took the prototype's look (PRs #48, #50); 25 quotes re-pointed, and the Deal Team add and remove and the composer's kind switch say what the code now does.
- 2026-10-29: chg.2026-10-29.reads-have-no-server-gate — LB-109 found that no read of a request asks
  who is reading and that the app's general data sources let anybody signed in read and write the
  legal objects by hand, so a new `unknown` rule waits on two one-way questions (who may read, and
  object permissions), and the requester view's clause is no longer called a server boundary.
- 2026-10-29: chg.2026-10-29.requester-view-authority — LB-85 gave the requester view the authority
  test it never had and moved the internal-note boundary from the browser into the read, so one
  `today` rule was re-written under a new id; and K26's two open-screen cases were answered for
  the nine part-4 action pages that owed them.
- 2026-10-28: book started. The PM team is the reference. No pages yet.
