---
slice: slice.chat-thread-word-pane-history-refetch
bug: bug.word-pane-history-misses-the-chat-just-had
finder: b
angle: by code
kind_of_miss: a screen built in the app's code has no page or screen row in the book, so nothing says what it shows or when it reads
---

| place | why it may be the same miss |
|---|---|
| chat-thread.r.newest-first | the Word Ask pane's Chat History drawer is a second history list (`fe:word/ask/AskScreen.tsx "<CopilotHistory key={historyMount} className=\"h-full\" />"`); the rule covers only the Clavia rail and names no Word list, and the drawer's read-once-then-stale behaviour is the bug itself |
| feat.chat-threads.scope.the-list | the scope row says "the rail's History" only (`fe:clavia/Shell.tsx "aria-expanded={historyOpen}"`); no row says the Word pane has its own conversation list, nor which agent and chat source it shows |
| chat-thread | the Word pane's starred-chats list is read by the same SDK history (`fe:word/ask/historyRefresh.ts "case list or starred cases"`); no rule says when a pin or star made in the pane shows in its drawer |
| screen.rail.history | the Clavia fold has a screens row; the Word drawer, opened by a pane button and slid in and out (`fe:word/ask/AskScreen.tsx "const [historyOpen, setHistoryOpen] = useState(false)"`), has none, so no row says its control, words or when it reads |
| chat-thread.r.history-lists-only-the-agents-conversations | the Word pane passes its own agent and chat source to the provider (`fe:word/ask/historyRefresh.ts "aiAgentId"`); nothing says the drawer lists only this agent's conversations or which source it uses |
| chat-thread.r.a-history-row-opens-where-its-conversation-lives | in the Word drawer a row resumes the chat in the pane itself; the book rule routes a row to /chat/c/<case> or a playbook screen and is silent on the pane |
| chat-turn | the pane resumes the last chat on reopen from session storage (`fe:word/ask/AskScreen.tsx "window.sessionStorage.getItem(CHAT_ID_KEY)"`); no chat-turn row says which chat the Word pane opens on or when it starts empty |
| chat-turn | the Ask pane's clause cards keep applied, undone and dismissed state in memory only (`fe:word/ask/clauseCard/cardStore.ts "Nothing is saved: reloading the pane starts clean"`); no chat-turn row for the card or what a reopened chat shows of earlier cards |
| feat.web-review-redline.scope.word-add-in | the row marks the Word review pane "out" and says only that another session owns it; the pane's playbook picker is a one-time live read with a manual Reload (`fe:word/review/session/usePlaybookLibrary.ts "refetch: live.refetch"`), so nothing says when it re-reads after a playbook is published or archived |
| feat.playbooks-archive-and-delete | an archive or publish in the app leaves the Word pane's playbook list stale until Reload (`fe:word/review/session/useReviewSession.ts "reloadLibrary: library.refetch"`); the feature's ripple says nothing of the Word pane list |
| obj-lb-playbook.f.source-eb-artifact-id | the book names `fe:word/review/logic/livePlaybooks.ts` only as a source for one field; the pane's own visible-playbook filter (`visiblePlaybooks(live.playbooks, me.userId, sharingOn())`) and clause counts have no book row saying who sees which playbook in Word |
| feat.web-review-redline.scope.history | the Word review pane reads the chosen playbook's published version snapshot, falling back to clause rows (`fe:word/review/session/usePlaybookLibrary.ts "const published = versions.find"`); nothing says which version the pane scores against or when it re-reads |
| feat.web-review-redline.scope.suggestion-cards | the Ask pane's clause cards with Apply, Undo and a three-strength switch (`fe:word/ask/clauseCard/ClauseCard.tsx`) are a screen with no book row for the controls or the cases |
| feat.intake-documents.scope.open-in-word | the book describes only the web side of Open in Word; the Word pane's own sign-in, tab bar (Playbook and Ask) and selection chip (`fe:word/WordPane.tsx "A tab bar at the foot of the pane"`, `fe:word/WordSignIn.tsx`) have no screen rows (LB-534 selected-text chip, LB-533 first message, LB-532 flag-issues cards look the same) |
| chat-thread.r.history-opens-expanded-every-load | the rail's open-or-shut state at load is decided; the Word drawer's state on open, and whether it keeps a scroll or search, is undecided in code and book alike (`fe:word/ask/AskScreen.tsx "setHistoryMount((n) => n + 1)"` remounts it each open) |
