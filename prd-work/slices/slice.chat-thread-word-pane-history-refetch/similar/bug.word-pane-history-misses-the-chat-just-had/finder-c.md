---
slice: slice.chat-thread-word-pane-history-refetch
bug: bug.word-pane-history-misses-the-chat-just-had
finder: c
angle: by thing
kind_of_miss: a screen built in the app's code has no page or screen row in the book, so nothing says what it shows or when it reads
---

Walked: every thing page in part-1-chat, part-2-playbooks, part-4-requests, part-7-contracts, part-9-settings, and the feature pages. `grep` finds no rule in prd/ that names the Word add-in (`app/src/word`) except one `out` row, `feat.web-review-redline.scope.word-add-in`, and a line in `screens/part-7-contracts.md` ("The Word add-in's pane is another session's, and is not indexed here"). So each thing below that the Word pane shows or changes has rules written for the web only.

| place | why it may be the same miss |
|---|---|
| chat-thread.r.history-lists-only-the-agents-conversations | says History is one list of the person's conversations with the agent, written for the rail; the Word Ask pane's drawer (`fe:word/ask/AskScreen.tsx` "const [historyOpen, setHistoryOpen] = useState(false)") lists the Word agent's conversations (own agent and chatSource) and no rule says so |
| chat-thread.r.the-lists-are-read-again | names only the web rail and History page re-reads (focus, generating change, `fe:clavia/Shell.tsx`); the Word drawer is a second list with its own reads (`fe:word/ask/historyRefresh.ts` "isCopilotHistoryQuery") and no rule says when it is read again, e.g. after a chat ends or a window comes back |
| chat-thread.r.a-row-menu-pins-renames-and-deletes | the Word drawer is the SDK's `CopilotHistory` with its own row menu (rename, star, delete); the book's row menu rule is the web's, so what the Word row menu offers is unsaid |
| chat-thread.r.deleting-a-listed-chat-is-for-ever | a one-way-door rule (delete erases for good) written for the web row menu; the same erase from the Word drawer is not named, and the drawer must also drop the row from its own cached list |
| chat-thread.r.a-history-row-opens-where-its-conversation-lives | says a row opens beside its playbook or in the home chat; a Word drawer row opens the chat inside the pane (`fe:word/ask/AskScreen.tsx` "readSavedChatId"), which no rule says |
| chat-thread.r.newest-first | the bug's own neighbour: the order rule names the rail and History page only, the Word drawer's order (SDK default) is unsaid |
| chat-thread.r.who-may | "anyone with the app open may read, rename and delete any conversation"; the Word pane signs in separately (`/word/login`, Office dialog), so who may open the pane's conversations is not said |
| chat-thread.r.a-conversation-is-kept | says a conversation survives a reload and where; the Word pane keeps its last chat id in the browser (`fe:word/ask/AskScreen.tsx` "const [startChatId] = useState(readSavedChatId)") and reopens it, which no rule covers |
| chat-thread | thing page: one conversation can now be started from a surface outside the web app (Word Ask pane, `chatSource` of the Word agent), but the fields and links never name that surface or source |
| chat-thread.playbook-thread.r.one-conversation-for-each-playbook | the web playbook chat rule; the Word pane lets a person chat while a playbook review is open and flag issues, with no rule about whether that chat belongs to any playbook |
| chat-turn | the turn thing page covers web turns (trace, cost, cards); the Word pane draws its own turns, including clause cards from the reply (`fe:word/ask/clauseCard/AskClauseCards.tsx` "useReadConversation") that no page describes (LB-532 flag-issues cards) |
| chat-turn.r.three-card-kinds-leave-the-chat | lists the card kinds a web turn can show and what they do; the Word pane's clause cards (apply, dismiss) are a fourth kind drawn in another place, so the rule reads as complete when it is not |
| chat-thread.ask.r.pills-are-flattened-into-the-text | the Ask composer's added text is a web rule; the Word pane's selected-text chip (LB-534) and first message (LB-533) also add words to a message with no rule saying what is sent |
| chat-thread.ask.r.one-typed-message-at-a-time | a guard written for the web composer; whether the Word composer refuses a second message while one runs is unsaid |
| feat.chat-threads | the feature's In and out table has no row for the Word Ask pane, even as `out`, so the surface is not scoped in or out of chat history |
| feat.chat-ask | the Ask feature has no row for the Word Ask pane (greeting, selection chip, model picker, voice) though the pane is a copy of the same chat in another place |
| feat.web-review-redline.scope.word-add-in | the only row that names the add-in, and it is `out` with "another session owns it"; the Word pane's review has no page of its own, so its reads (library, review written) have no rule either |
| feat.playbooks-list | the Word Playbook tab lists live playbooks with clause counts (`fe:word/review/session/usePlaybookLibrary.ts` "usePlaybooks('live')") and reads again (`reloadLibrary`); the list feature names only the web list and when it is read again |
| obj-lb-playbook | the Word library shows only the playbooks a reader may see (`visiblePlaybooks`, sharing on); the playbook page's who-may-see rules name the web list, not the Word pane |
| obj-lb-playbook-clause | the Word pane reads the chosen playbook's clauses to score a review (`fe:word/review/session/usePlaybookLibrary.ts` "useChosenPlaybookClauses"); the clause page does not name this reader or that the published snapshot, not the live rows, is what it uses |
| obj-lb-playbook-version | Word reads the published version's snapshot (`parseSnapshot`) to score against; the snapshot rule ("the snapshot holds the playbook as it read") does not say another surface reads it |
| feat.playbooks-publish | publishing makes the version the Word pane scores against; no row says a publish changes what the Word pane lists, and whether an open Word pane re-reads |
| obj-lb-contract-review-clause | the Word review writes a contract (`source: 'word'`) with these clause rows (`fe:data/wordPlaybooks.ts` "OBJ_lb_contract (`source: 'word'`) with its OBJ_lb_contract_review_clause rows"); the thing page has no source field value for Word and no rule on rows another surface writes |
| obj-lb-contract-review-clause.r.who-may-redline | says only someone with an app Legal role may start, decide or complete a review; the Word pane reviews with its own sign-in and no rule names its permission |
| obj-lb-contract-review-clause.r.a-stale-redline-is-refused | two-people-at-once rule for the web redline; the Word pane applies and undoes tracked changes inside the document with no rule for the same clause being decided in both places |
| obj-lb-document-version | the contract and version thing the Word review makes rows beside; no rule says the Word review creates no version, or what reads its text (the document text row, `chargepoint_document_text`) |
| legal-document | a Word document is opened in the pane (document text, `documentHash`), and the thing page covers only documents attached to a request; whether a Word-reviewed file is ever a legal_document is unsaid |
| legal-request | the Word pane could attach or flag issues on a request document; the request thing page lists no surface outside the web that changes or reads its documents |
| obj-lb-request | same as legal-request for the stored request: only web actions are named as readers and writers |
| legal-intake-settings | the Word pane's agent, starter cards and greeting come from settings (`fe:data/wordAsk.ts` "useWordAskSettings"); the settings page names only the web screens that read it |
| feat.settings-intake | no row says which surfaces read the settings; the Word Ask settings (starter cards, model list) have no home feature |
