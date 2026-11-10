---
slice: slice.playbook-details-page-loading
bug: bug.a-wait-draws-nothing
finder: similar-finder-b
angle: by thing
kind_of_miss: a screen waiting on a read whose book row says it draws nothing or an empty frame
---

# Places where the same miss can hide

| place | why it may be the same miss |
|---|---|
| chat-thread.r.history-lists-only-the-agents-conversations | the rule says the rail "shall draw no row until both lists and the read of their cases have answered": a wait written as drawing nothing |
| screen.rail.k.before-first-answer | points at chat-thread.x.history-lists-only-the-agents-conversations, whose expected result is "History shows no row and no line" while the read runs |
| chat-thread.r.a-history-row-opens-where-its-conversation-lives | says where a row opens, and nothing about what shows while the saved conversation is read |
| screen.title.k.before-first-answer | n/a says a conversation of the chat store has its name in the page, but the rail lists platform conversations, not store ones; a saved conversation's title has no wait row |
| chat-turn | the thing page's only wait is chat-turn.f.thinking, for a reply running; it says nothing of what shows while a reopened conversation's saved turns are read |
| canvas.r.the-frame-never-checks-what-it-points-at | the note under it says the request panel "has two outcomes and no loading state of its own" |
| screen.canvas.k.before-first-answer | after Opening… it hands the wait to "its own kind's" viewer, and the request kind has no wait of its own |
| canvas.set-version.r.an-unreadable-version-is-not-opened | says what a failed version read does, and nothing about the screen between the pick and the answer |
| obj-lb-playbook-version.r.the-snapshot-holds-the-playbook-as-it-read | an older version opens from the snapshot or says it cannot be read; no words for while it opens |
| obj-lb-playbook-version.r.the-versions-list-reads-up-to-100 | states the read and no words while it runs, though the screen's header waits on it (screen.playbook-artifact.k.loads-in-pieces) |
| obj-lb-playbook.change-owner.r.change-owner-sits-in-the-title-menu | the action has a person picker, and neither the rule nor its page says what the picker shows while people are read |
| screen.playbooks-screen.k.before-first-answer | "n/a: the routes draw nothing of their own": the same words the bug accepted, with no row for the wait while a route's page is fetched |
| screen.playbook-chat.k.before-first-answer | n/a hands the wait to the platform copilot's own view and says nothing of what shows until that view has drawn |
| conv.deleted-link.r.a-name-still-loading-shows-no-name | a person's name still being read shows "a blank": a wait written as drawing nothing, on every Playbooks screen |
| e-playbook.r.the-agent-writes-it-and-this-app-only-reads-it | the record is read when it is brought in; neither this rule nor the failure rule obj-lb-playbook.lb-playbook-import-from-eb.r.a-skipped-import-says-why says what shows during that read |
| legal-request.r.the-requester-view-waits-for-who-is-looking | once the page draws it shows "No messages yet and Nothing shared yet until they do": an empty frame, and a false empty, while the reads run |
| legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | this column is the one that reads No messages yet during its read; the rule has no wait of its own |
| legal-request.r.the-request-page-loads-the-request-first | documents and activity have Loading words, but "the comments beside a document filled when theirs does" has none: an empty pane while read |
| legal-comment.r.the-pane-beside-a-document-holds-the-version-on-screen | says what the pane lists and counts, and nothing about the pane or the count before the comments read answers |
| legal-comment.r.the-request-page-carries-a-comments-tab | the tab shows only "when any document on a request has a comment", which needs a read; no words for the tab or its list during that read |
| legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags | the gated comments read has a who-may rule and no words for the screen while it runs |
| legal-activity.r.the-thread-must-page-to-its-end | states paging and no screen words for a page still being read |
| legal-request.r.the-intake-list-counts-what-the-server-counts | before a count answers "the place says 0", faint: a number standing in for a read not yet answered |
| legal-request.r.the-send-dialog-locks-our-side-except-for-the-assignee | our side's signers come from Settings › Signing; no words for the locked list while they are read |
| screen.request-page.add-stakeholder | a searchable picker of people; the Intake list's people menu says Loading people… and this picker's row has no wait |
| legal-document.edit-in-place.r.a-failed-read-or-save-says-why | gives the failed live doc read its words; neither it nor the edit-in-place page says what the page shows while the live doc is read |
| legal-document.run-playbook.r.the-pane-shows-words-states | lists the pane's states "and no others", and none is for the playbooks or their clauses being read before a run |
| screen.request-doc-playbook.k.before-first-answer | points at legal-document.run-playbook.r.the-pane-shows-words-states, which has no before-first-answer state |
| legal-document.ask-in-pane.r.where-the-chat-is-kept | a chat is kept and reopened in its tab, so the tab must read it; no words for that read |
| screen.request-doc-ask.k.before-first-answer | "an empty chat draws its greeting and composer at once" covers only an empty chat; a reopened one would show an empty frame while read |
| screen.request-document-artifact.k.loads-in-pieces | "the editor reads the live doc as the request page's does", and the request page's rule has no words for that read |
| obj-lb-contract-review-clause.r.the-text-is-the-newest-counterparty-version | says which version's text shows; screen.web-review's wait names the contract only and not this text read |
| obj-lb-document-version | the web Review screen reads its text from here, and the page says nothing of what shows while it is read |
| legal-template | decided as the real library (stored `legal_template`), and the page has no words for a screen waiting on it |
| screen.templates-list.k.before-first-answer | "already in memory ... draws at once" holds only for the seeded browser list; a read of the real library has no wait row |
| screen.template-page.k.before-first-answer | the same "already in memory" answer for one template, with no wait once it is read from the store |
| legal-intake-settings | the Settings screens read this row, and there is no screens page, so no before-first-answer row exists for them |
| feat.settings-intake.scope.channels-is-read-only | Channels draws from the stored row; no words for while it is read |
| feat.settings-intake.scope.request-details-is-read-only | "read from the live row", with no words for while it is read |
| feat.settings-intake.scope.routing-rules-toggle | the rules list is read and switched here; no words for while it is read |
| legal-email | the Compose and Review screens are planned, and the page has no words for a wait on what they read |
| obj-lb-request-activity.r.read-caps-at-200 | the first read of a timeline has no words on this rule; only a later press keeps the old thread on screen |
