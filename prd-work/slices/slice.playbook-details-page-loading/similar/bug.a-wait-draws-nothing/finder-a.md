---
slice: slice.playbook-details-page-loading
bug: bug.a-wait-draws-nothing
finder: similar-finder-a
angle: by screen
kind_of_miss: a screen waiting on a read whose book row says it draws nothing or an empty frame
---

# Places where the same miss can hide

| place | why it may be the same miss |
|---|---|
| screen.rail.k.before-first-answer | points at an example only, and its rule says History draws no row until both lists are read; no loading sign in the book or the code: fe:clavia/Shell.tsx "{!conversations.loading && conversations.recent.map(row)}" |
| screen.rail.k.loads-in-pieces | answered by chat-thread.r.history-lists-only-the-agents-conversations, which names what is read and no words for the wait; the History section stands empty under its heading |
| screen.rail.k.partly-loaded | says outright "History draws no row until both lists and their playbooks have been read", the same accepted answer the bug names |
| screen.rail.k.piece-fails | "History shows no rows and no empty line" when the read fails, so a wait that ends badly is an empty section for good |
| chat-thread.r.history-lists-only-the-agents-conversations | the rule behind the rail: "It shall draw no row until both lists and the read of their cases have answered", where the History page's own rule says Loading your chats… |
| conv.deleted-link.r.a-name-still-loading-shows-no-name | a decided rule that a Playbooks screen shows a blank while the users read is out; a wait drawn as nothing on every owner, author and people cell |
| conv.deleted-link.x.names-still-loading | the example fixes the same blank: the Owner cell stays empty until the names come |
| screen.share-playbook-dialog.publish | row says only that it opens the Publish dialog; the code reads the whole playbook first and draws nothing meanwhile: fe:clavia/playbooks/playbookRowDialogs.tsx "if (!editor.playbook // !editor.row) return null" |
| screen.publish-playbook-dialog.k.before-first-answer | says the dialog opens on the playbook the canvas already read, which is false from the Share dialog on the list, where the read is still out and nothing is drawn |
| screen.request-page.select-docs-for-signature | row does not say what shows while the counterparty's requests are read; no dialog is drawn until they answer: fe:clavia/intake/RequestPage.tsx "{sigOpen != null && !cpLoading && (" |
| screen.requester-portal.k.loads-in-pieces | answered by a rule that fills the wait with empty states; the book draws an empty page where the code says Loading the messages… |
| legal-request.r.the-requester-view-waits-for-who-is-looking | "showing No messages yet and Nothing shared yet until they do": a wait written as an empty answer, while fe:clavia/intake/RequesterPortal.tsx "Loading the messages…" says otherwise |
| screen.request-page.k.loads-in-pieces | its rule gives words for documents and activity but says only that the comments are "filled when theirs does"; once the comments answer the pane is empty until the roles do: fe:clavia/intake/CommentsPane.tsx "!loading && !error && rolesKnown && total === 0" |
| screen.request-page.ask-clavia | corrected by PR #471, but still a control row: the ask screen has no screen of its own, so no before-first-answer row and no K72 check holds the wait |
| screen.intake-list.new-with-ai | Submit with AI (/assistant) has no screen row and no before-first-answer case; the book never says what shows while its lazy code loads, and the code draws plain words unlike the loader: fe:App.tsx "Opening the assistant…" |
| legal-request.legal-intake-update-draft.r.one-draft-per-chat | nearest id for the draft canvas page /assistant/draft/<id>, which has no screen row; the wait is written nowhere in the book: fe:clavia/assistant/DraftCanvas.tsx "Loading the draft…" |
| screen.request-artifact.k.before-first-answer | says it reads nothing and draws at once, yet one part of the panel draws nothing with no draft: fe:clavia/intake/RequestArtifact.tsx "if (!st) return null" |
| canvas.r.the-frame-never-checks-what-it-points-at | its text says the request panel has "two outcomes and no loading state of its own", the wait left out by design |
| screen.request-document-artifact.k.before-first-answer | "says Opening…, and draws nothing of the document": words only, unlike the circular loader the six corrected rows settled on |
| screen.request-document-artifact.k.loads-in-pieces | "read before the document is drawn", and hands the live doc's read to the request page's editor without saying what the panel shows during it |
| screen.request-doc-ask.k.before-first-answer | "draws its greeting and composer at once", but the tab waits on lazy code: fe:clavia/intake/DocAsk.tsx "Opening Ask Clavia…" |
| screen.request-doc-playbook.k.before-first-answer | its rule lists the pane's states "and no others" and none is the wait: fe:clavia/intake/DocPlaybook.tsx "Opening the playbook review…" |
| legal-document.run-playbook.r.the-pane-shows-words-states | the rule closes the list of states with no state for the pane's code or the playbook's clauses being read |
| screen.playbook-chat.k.before-first-answer | hands the wait to the platform's copilot and says nothing of what shows while the config, the playbook row and the latest case are read (fe:clavia/playbooks/PlaybookAgentThread.tsx "configLoading // (!isNew && !playbook)") |
| screen.home-screen.k.loads-in-pieces | "the copilot is the platform's": the corrected row covers the code load, and nothing covers the copilot's own read before the greeting appears |
| screen.thread-screen.k.loads-in-pieces | a playbook's conversation reads its older turns as the top comes near, "which this book does not describe yet", so that wait has no words |
| screen.title.k.before-first-answer | covers only a conversation of the chat store; a playbook's or agent's conversation reads its case, and the row is silent on what the name shows meanwhile |
| screen.composer.k.before-first-answer | "the box reads nothing", but it reads the agent's tools and SharePoint: fe:clavia/chat/Composer.tsx "toolsOffered(useAgentStandardTools(copilot?.agentId))"; the menu's wait is not written |
| screen.bot-turn.k.before-first-answer | answered by chat-thread.ask.r.appends-and-runs, which adds an empty reply; the row names no words or sign for it before the first step lands |
| screen.trace.k.before-first-answer | same answer as the reply: an empty running reply, with nothing said about what the fold shows before its first step |
| chat-thread.ask.r.appends-and-runs | "add an empty reply after it marked as running": the book's wait is an empty frame |
| screen.playbook-artifact.k.loads-in-pieces | "waits for the playbook, its clauses, its versions and the names of its people, and then draws once": no words for that wait in the row |
| screen.playbook-view.k.loads-in-pieces | "held back until the versions have answered too": the row says the sheet is held back and not what stands there, though the clause rule's wait covers only the clause read |
| screen.artifact-blocked.k.before-first-answer | "drawn only after the read that blocks it has answered" leaves the wait to each host; the host pages were the bug, and any host not corrected keeps it |
| screen.playbooks-screen.k.before-first-answer | "the routes draw nothing of their own": the exact wording the bug says was accepted; the routed key page redirects on a read with no state of its own |
| screen.web-review.k.loads-in-pieces | points at a rule about which text is shown, with no wait; while the text is out and the clauses have answered the pane says no loading words: fe:clavia/screens/ReviewScreen.tsx "text.loading && !text.version && clausesLoading" |
| feat.settings-intake.scope.channels-is-read-only | Settings has no screens page, so no before-first-answer row; the Channels wait lives only in the code: fe:clavia/settings/ChannelsPage.tsx "Loading the channels…" |
| feat.settings-intake.scope.request-details-is-read-only | same gap: no screens page and no wait row: fe:clavia/settings/RequestDetailsPage.tsx "Loading these settings…" |
| feat.settings-intake.scope.routing-rules-toggle | same gap: the Routing rules page passes a loading flag to its table and the book never says what the table shows during it: fe:clavia/settings/RoutingRulesPage.tsx "loading={loading}" |
| feat.web-review-redline.scope.contracts-with-text-only | nearest id for the Contracts list and contract page (/requests/*), which have no screen rows on screens/part-7-contracts.md; their waits are only in the code: fe:clavia/requests/RequestsListScreen.tsx "Loading contracts…" |
