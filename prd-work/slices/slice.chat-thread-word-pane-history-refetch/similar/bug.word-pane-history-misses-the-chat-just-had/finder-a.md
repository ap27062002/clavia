---
slice: slice.chat-thread-word-pane-history-refetch
bug: bug.word-pane-history-misses-the-chat-just-had
finder: a
angle: by screen
kind_of_miss: a screen built in the app's code has no page or screen row in the book, so nothing says what it shows or when it reads
---

| place | why it may be the same miss |
|---|---|
| chat-thread.r.newest-first | the nearest rule for the history list; it names only the rail and the History page. The Word Ask pane's Chat History drawer (`fe:word/ask/AskScreen.tsx "<CopilotHistory key={historyMount} className=\"h-full\" />"`) is a third list of the same conversations with no screen row and no rule on when it reads or in what order |
| feat.chat-threads | scope rows cover the rail and the History page only; the Word drawer's history list (`fe:word/ask/AskScreen.tsx "<span>Chat History</span>"`) is in neither "in" nor "out" |
| feat.chat-ask | the Word Ask pane (`fe:word/ask/AskScreen.tsx "export default function AskScreen()"`) is an ask surface with no scope row; no screens file lists the pane at all (prd/screens has no `screen.word-*` row) |
| chat-thread.r.history-lists-only-the-agents-conversations | says Word chats are kept out of History (tagged EXTENSION, `fe:data/wordAsk.ts "Word chats are tagged \`EXTENSION\`"`), but the Word drawer lists exactly those chats with no row saying so |
| chat-thread.r.history-opens-expanded-every-load | the rail's open/closed state has a rule; the Word drawer's open/close, its closing when a chat is picked (`fe:word/ask/AskScreen.tsx "picking a chat in the history drawer switches to it"`) and its Close button have none |
| chat-thread.r.the-history-head-folds-the-list | rail History header is a screen row; the Word header's Chat History button (`fe:word/ask/AskScreen.tsx "<SoftIconButton label=\"Chat History\" onClick={openHistory}>"`) has no control row |
| chat-thread.r.a-history-row-opens-where-its-conversation-lives | says where a row opens in the web app; picking a row in the Word drawer switches the pane's chat in place (`fe:word/ask/AskScreen.tsx "setHistoryOpen(false)"`) and no row says that |
| chat-thread.r.a-row-menu-pins-renames-and-deletes | the Word drawer shows the SDK's own rows with whatever menu the SDK gives; no row says whether pin, rename or delete exist there |
| chat-thread.r.the-history-page-reads-thirty-at-a-time | the page's paging is a rule; the Word drawer's paging and size are the SDK's, unwritten |
| chat-thread.r.the-history-page-says-what-it-is-waiting-for | empty and error states of the History page are written; the Word drawer's empty, loading and failed-read states are not |
| chat-thread.r.a-chats-age-is-said-short | the age wording is a rule for the rail and page; the drawer's row age is the SDK's, with no row |
| chat-thread.r.a-conversation-is-kept | a chat started in the Word pane is kept (`fe:word/ask/AskScreen.tsx "saveChatId(caseId)"`) and restored from session storage on reopen, with no row for what the pane restores after a reload or tab switch |
| screen.rail.new-chat | the web New Chat has a row and an empty-chat rule (LB-485); the Word header's New Chat and the drawer's New Chat (`fe:word/ask/AskScreen.tsx "label=\"New Chat\" size=\"md\" onClick={startNewChat}"`) have none, and neither says what happens to the saved chat id or the clause cards |
| screen.composer.send | the web composer's send has rows; the Word composer (compact one-row, `fe:word/ask/copilotSettings.ts "mode: 'compact'"`) has no screen row for send, attach or Enter |
| screen.composer.enter | Enter sends on the web composer; the Word pane sets `enterKeyBehavior: 'SEND_MESSAGE'` (`fe:word/ask/copilotSettings.ts "enterKeyBehavior: 'SEND_MESSAGE'"`) with no row |
| screen.home-screen | the web chat's empty-state greeting is written; the Word greeting (`fe:word/ask/WordGreeting.tsx "Ask Clavia"`, LB-533 first message) has no row, nor a rule for when it shows and goes |
| screen.bot-turn.suggestion | web suggestions are written; the Word pane turns on follow-up prompts (`fe:word/ask/AskScreen.tsx "showFollowUpPrompts"`) with no row |
| screen.bot-turn.copy | copy on a web reply has a row; the Word reply actions copy, like, dislike and read aloud (`fe:word/ask/copilotSettings.ts "{ enabled: true, id: 'voiceOutput', type: 'voiceOutput' }"`) have none |
| screen.bot-turn.more | the web reply menu is written; the Word pane's reply actions and their off ones (sources, export) are not |
| screen.bot-turn.artifact-card | web replies carry a playbook or request card; the Word pane draws clause cards under a reply (`fe:word/ask/clauseCard/AskClauseCards.tsx`, LB-532 flag-issues cards) with no row for what they show, when they are read (`caseId`, `isGenerating`) or what Apply does |
| screen.playbook-chat.reply-card | nearest card-under-reply row; the Word clause card (`fe:word/ask/AskScreen.tsx "<AskClauseCards"`) reads the chat's messages by id after a reply and has no read-time rule |
| screen.canvas.edit-with-chat | the web has a row for chatting about a playbook; the Word pane's Ask tab chatting about the open document has no row for what it can touch |
| screen.web-review | the web Review screen has rows; the Word Playbook tab (`fe:word/review/PlaybookReviewScreen.tsx`, its clause list, run bar, accept/reject, library sheets in `fe:word/review/parts/`) has no screen rows at all, and so no rule on when its playbook list or run result is read |
| obj-lb-contract-review-clause.accept-all.r.accept-all-takes-every-open-change | the Word pane's Accept Changes button (`fe:word/review/parts/AcceptChangesButton.tsx`) and unapplied card (`fe:word/unapplied/UnappliedCard.tsx`) have no screen row naming what they start |
| obj-lb-playbook.r.the-old-chargepoint-store-goes-after-the-move | the Word Playbook tab lists playbooks from the store (`fe:word/review/logic/livePlaybooks.ts`); the Word library list (`fe:word/review/parts/LibraryList.tsx`) has no row on when it is read, so it may stay stale like the drawer |
| feat.playbooks-list | the web playbooks list has a screen and read rules; the Word Playbook tab's own list and search box (`fe:word/review/parts/SearchBox.tsx`) have none |
| feat.chat-ask | the Word selection chip (LB-534, `fe:word/ask/copilotSettings.ts "name: text.length > REFERENCE_NAME_LENGTH"`) shows the first 40 characters of Word's selection and rides on the next message; no row says what it shows, when it clears or that the selection is sent to the agent (a privacy door) |
| feat.chat-ask | the Word model picker (`fe:data/wordAsk.ts "ai_agent_llm_model"`) reads the global config record for the models; no row says it is read, when, or what the pick changes |
| feat.chat-ask | the Word system prompt added only to a new chat (`fe:word/ask/AskScreen.tsx "The Word prompt goes with a NEW chat only"`) and the `EXTENSION` chat source tag have no row, though they decide which chats the drawer lists |
| feat.chat-flows | the Word sign-in (`fe:word/WordSignIn.tsx`, `fe:word/SignedInPage.tsx`) is a screen with its own states and no row for what it shows or reads |
| screen.rail | Word tab bar (`fe:word/WordPane.tsx "aria-label=\"Word pane\""`) is a nav with Playbook and Ask Clavia tabs and no screen row; the rail is the only navigation the book lists |
| feat.settings-intake | `/settings/*` pages (`fe:clavia/settings/MembersPage.tsx`, `ChannelsPage.tsx`, `ConnectorsListPage.tsx`, `GeneralPage.tsx`, `RoutingRulesPage.tsx`, `RequestDetailsPage.tsx`) have no screens file for part-9-settings (prd/screens has parts 1,2,3,4,7 only); what each reads and when is unsaid |
| feat.chat-ask | `/agents/*` (`fe:App.tsx "path=\"/agents/*\""`) is a screen with no part-5-agents screen rows |
| feat.chat-threads | the Submit-with-AI assistant chat (`fe:clavia/assistant/AssistantScreen.tsx`) reads its own chat draft by timer (`fe:clavia/assistant/useChatDraft.ts "setInterval(refetch, artifactId ? 10000 : 2500)"`); a history list reached from it has the same read-once risk, and the assistant has no screen row for when its history is read |
| feat.chat-threads | the case chat header (`fe:clavia/chat/CaseChatHeader.tsx`) and the copilot dock (`fe:clavia/chat/CopilotDock.tsx`) show a chat's title and share/rename controls beside a playbook; no screen rows cover them, and none say when the title is read again |
| feat.intake-work | `fe:clavia/intake/RoundReview.tsx`, `CompareWork.tsx`, `SignaturesTab.tsx`, `SnapshotView.tsx`, `CommentsPane.tsx` are request-page tabs and dialogs; check each has a screen row and a read-time rule |
| feat.web-review-redline | `/review/*` (`fe:clavia/screens/ReviewScreen.tsx`) screen reads; check its list reads again after a review is run elsewhere (the Word pane writes the same review rows) |
| feat.chat-canvas | `fe:clavia/artifact/ArtifactViewer.tsx` and `fe:clavia/artifact/viewers/` draw one viewer per kind; check each kind has a screen row and says when it reads again |
| feat.templates-library | `fe:clavia/screens/TemplatesScreen.tsx` and `fe:clavia/templates/` list reads; check a template just saved appears in the list without a reload |
| feat.intake-list | `fe:clavia/intake/IntakeListScreen.tsx` list of requests; check when it reads again after a request is made elsewhere (a Word or chat draft submit) |
