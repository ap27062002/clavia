---
slice: slice.legal-repository-import-another-sign-in-sees-no-card
bug: bug.another-sign-in-false-cancel
finder: finder-a
angle: by thing
kind_of_miss: a page reads a server answer from one sign-in's view only, with no rule for a browser now signed in as someone else
---

In my own words: a tab keeps watching, polling or holding something for the person who started it
(an upload, a run, a draft, a thread, an undo, a card), and the book never says what that tab shows
or does when the browser is now signed in as another person, so whatever an empty or refused answer
means for "the starter" becomes the only reading.

Walked: every thing page in prd/ (26). A place is listed when the page watches, polls, caches or keeps
per tab or session for its owner, and its rules say nothing of a later sign-in as someone else.

| place | why it may be the same miss |
|---|---|
| legal-repository-import.r.the-upload-notice | the notice "lives in the page that started the batch and watches it" and a reloaded page "watches the uploader's running batch again"; nothing says whether a reload now signed in as Ravi raises Priya's "Upload process completed" notice |
| legal-repository-import.r.the-finished-card | a notice closed with × leaves the finished card "to show the next time the uploader is on the Repository list"; no rule for the same browser opening the list signed in as someone else |
| legal-repository-import.r.hiding-the-card | a hide is kept across a reload of the page that watches the batch; no rule for a reload whose sign-in is now another person |
| legal-repository-import.r.where-a-not-added-line-is-held | failed lines and the file itself for Retry are held "in the page's memory" of the uploader's tab; no rule for that tab once the browser is signed in as someone else, who could Retry the uploader's file |
| legal-repository-import.retry.r.only-the-uploader-retries | "only the uploader sees the card and Upload details" is said from the uploader's sign-in only; Retry from a held card after a sign-in switch sends as the new person, with no rule |
| legal-repository-import.retry.r.retry-all | the footer Retry starts a new batch in the corner card from the page's held files; no rule if the signed-in person changed since the files were held |
| legal-repository-import.r.cancel-adds-nothing | Cancel acts on the batch the tab watches; no rule for a Cancel pressed in a tab whose browser is now signed in as someone else (the same false "Upload cancelled" reading, the other way round) |
| legal-document.add.r.an-upload-shows-the-working-card | the request page's working card waits on the upload "until it answers", Try again on failure; no rule for an answer read under another sign-in (refused or empty taken as a failure) |
| legal-request.r.every-wait-shows-the-working-card | every wait shows one working card, red with Try again when it fails; a refused read after a sign-in switch has no rule of its own and reads as a plain failure |
| legal-request.r.a-send-shows-the-working-card | the send-for-signature dialog waits for the answer in the tab; no rule for an answer that comes back while the browser is now another person |
| legal-request.r.the-first-read-shows-the-working-card | Clavia's first read shows the working card until the answer; same one-sign-in reading of the answer |
| canvas.open-request.r.building-the-request-shows-the-working-card | the request canvas waits while Clavia reads the first message; the draft is the starter's, no rule for a sign-in switch mid-wait |
| canvas.l.request-draft | the request draft is a row of `useDraftStore` in the browser's memory, with no owner; another person signed in in the same tab sees and may submit it |
| canvas.r.nothing-stores-it | the canvas lives in the browser's memory "so a reload, a new tab and a second person each start with nothing"; a second person in the same tab without a reload is not covered |
| legal-document.edit-in-place.r.others-saved-words-reach-the-page | the open page takes in other people's saved words "about every 5 seconds" while in view; no rule for the poll's answer once the browser is signed in as someone without access |
| legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open | asks for a sync every 2 seconds while open; a refused answer under a new sign-in has no rule (could read as "Word closed" or a failure) |
| legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | the request page re-reads while Word has the file; one sign-in's reading only |
| legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds | the pane compares Word's comments with Clavia's threads every 2 seconds; no rule if the app sign-in behind the pane changes, so an empty thread list could read as "all deleted" |
| legal-document.reconnect-editor.r.the-band-reopens-the-popup | the "Word sync paused" band and popup reflect a read of the session state; no rule for what a new sign-in in the same tab sees of the old one's band |
| legal-document.edit-in-place.r.restart-approval-after-a-closed-tab | asks to restart an approval for "a person who closes the tab or reloads after editing"; no rule if the reload is now signed in as someone else, who would be asked about the first person's edit |
| legal-document.run-playbook.r.the-list-lasts-for-the-pane | a run's list lasts while the pane does; no rule for the pane after a sign-in switch, where a non-legal person would see legal's results (legal-document.run-playbook.r.no-results-for-non-legal) |
| legal-document.ask-in-pane.r.where-the-chat-is-kept | a document's pane chat is kept per pane; no rule for a new sign-in seeing the previous person's pane chat |
| obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat | the brief-sent mark sits in "this tab's `sessionStorage`" (fe:clavia/playbooks/PlaybookAgentThread.tsx "whether this navigation's brief has gone already (this tab's session; a reload keeps it)"); not keyed to the person, so a new sign-in's send could be skipped or resent |
| chat-thread.playbook-thread.r.today-each-browser-finds-the-chat | opens "the chat this browser last used for the playbook"; kept per browser, not per person, so a new sign-in may be sent into the last person's chat |
| chat-thread.r.a-conversation-is-kept | a conversation must survive a reload and the store is the developers' choice (a browser store included); no rule that a browser store is per person when another signs in |
| chat-thread.r.only-the-starter-may-read-it | only the starter may read a conversation, but conversations still held in the browser (chat-thread.r.nothing-is-stored) are shown to whoever is signed in next |
| chat-thread.r.the-lists-are-read-again | History is read again when a conversation may have moved; no rule for a list read under a new sign-in while the old rows are on screen |
| chat-thread.ask.r.one-typed-message-at-a-time | a reply still running in the tab blocks typing; no rule for a running reply whose sign-in changed (whose answer it is, whether it finishes) |
| chat-turn.draw-a-reply.r.a-running-reply-shows-its-steps-as-they-run | the tab draws a running reply's steps as they stream; one sign-in's view only |
| obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo | the 6-second Undo lives in the browser's queue and "a sign out waits for its answer"; no rule for the delete then sent after a sign-in as someone else (as whom, and what a refusal shows) |
| obj-lb-playbook-clause.r.typing-saves-after-700-ms | typing not yet saved is kept in the page for 700 ms; a save sent after the browser changed sign-in has no rule (saved as the new person, or refused and shown as a failure) |
| legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand | only the chat's starter changes the draft card; the card stays on screen in the tab with no rule for a hand change once another person is signed in |
| legal-request.r.the-requester-view-waits-for-who-is-looking | the requester view waits for "the signed-in session" once, then draws; no rule if the session changes while the view is open |
| legal-email.create.r.a-second-handoff-at-once-is-refused | the in-flight handoff is kept by the tab; no rule for a handoff still in flight when the browser is signed in as another person (whose Outlook draft it is) |
| ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving | a changed box saves on leaving into "the person's own row"; a box typed by one person and left after a sign-in switch saves into the new person's row, with no rule |
