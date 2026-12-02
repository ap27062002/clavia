---
slice: slice.chat-thread-attach-context
kind: questions
made_by: make-decisions
date: 2026-11-29
skill_version: git:37cdd11a5 files:882d9a07
---

# Questions for the person: slice.chat-thread-attach-context

Eight one-way questions (maker-attach-a, the main session for the one the makers found, and the Projects box question from review finding rv1.02). The four two-way questions of this slice were decided as book decision pages (maker-attach-b). They block who gets the bar's controls, the figures behind every limit, who sees the Repository row, who may read a Repository copy, when a file is stored, and which cloud origins the Add menu offers. Until each is answered its rows stay `unknown`, and nothing is built on them.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.chat-composer-who-may-use-the-bar-controls | chat-thread.attach-context.k.who-may-the-bar (and the who-may-the-bar rows of the improve-an-ask and tag-in-an-ask slices) | the controls show in every box the composer draws, requesters included, as built | wait |
| 1 | q.chat-composer-load-in-numbers | chat-thread.attach-context.k.size-ceiling, chat-thread.attach-context.k.repository-read-cap | engineering gives the numbers | wait |
| 1 | q.chat-thread-attach-context-repository-row-for-non-legal | chat-thread.attach-context.k.repository-row-for-non-legal | draw the Repository row only for people with a Legal role | wait |
| 1 | q.chat-thread-attach-context-repository-copy-readers | chat-thread.attach-context.k.repository-copy-readers | only the person who attached it and Clavia's agent may read the copy | wait |
| 1 | q.chat-thread-attach-context-upload-on-pick | chat-thread.attach-context.k.upload-on-pick | keep upload on pick, stored 15 days, sent or not | wait |
| 2 | q.chat-thread-attach-context-attachment-readers | chat-thread.attach-context.k.attachment-readers | only the person who attached it, Clavia's agent and the people the conversation is shared with | wait |
| 2 | q.chat-thread-attach-context-cloud-pickers | chat-thread.attach-context.k.cloud-pickers | keep the real SharePoint picker; Google Drive, OneDrive and Dropbox out for now | wait |
| 2 | q.chat-thread-attach-context-projects-box | chat-thread.attach-context.k.which-boxes (the Projects ask box only) | keep the Projects box's Add as built (Upload file that attaches nothing, Web/Deep research ticks, Use, Create), and the book says so | wait |

## q.chat-composer-who-may-use-the-bar-controls

```question
id: q.chat-composer-who-may-use-the-bar-controls
slice: slice.chat-thread-attach-context
cases: [chat-thread.attach-context.k.who-may-the-bar, hp.repository-row-for-non-legal]
ask: Who gets the bar's controls (Add, Tag and Improve Prompt)? Their three action pages (chat-thread.attach-context, chat-thread.tag-in-an-ask, chat-thread.improve-an-ask) name only a lawyer and a legal admin in who_may, yet their own case rows and the screens page say anybody who may write in the box. The build draws all three in every box the composer draws, so a Non-Legal requester gets them in Submit with AI and in a request's Ask Clavia. This one answer settles the who-may row of all three pages; the tag and improve slices point here.
options: [the controls show in every box the composer draws, as built: anybody who may write in the box gets Add, Tag and Improve Prompt, requesters included, and the three action pages' who_may is widened to say so; the Repository row alone follows q.chat-thread-attach-context-repository-row-for-non-legal | only lawyers and legal admins get Add, Tag and Improve Prompt, and a requester's box (Submit with AI, a request's Ask Clavia) draws none of them]
recommended: the controls show in every box the composer draws, as built: anybody who may write in the box gets Add, Tag and Improve Prompt, requesters included, and the three action pages' who_may is widened to say so; the Repository row alone follows q.chat-thread-attach-context-repository-row-for-non-legal
default_if_no_answer: wait
reference: pm:answers.md "a Non-legal person attaches from the computer"
reference_option: the controls show in every box the composer draws, as built: anybody who may write in the box gets Add, Tag and Improve Prompt, requesters included, and the three action pages' who_may is widened to say so; the Repository row alone follows q.chat-thread-attach-context-repository-row-for-non-legal
door: one-way
door_tests:
- stored data: no, who_may is a book line and no stored record changes shape under either option
- people part way: no, an unsent box is not saved, so nobody is left part way when the controls appear or go
- deletes data: no, nothing is removed under either option
- sends to real people: no, neither option sends a message; a message is sent only by Send, as today
- money: no, Improve Prompt's cost is its own question (q.chat-composer-cost-in-numbers)
- law or privacy: no, each control only reads what the person may already read; the Repository row's privacy is its own question
- permissions: yes, the three action pages' who_may names only actor.lawyer and actor.legal-admin, and the recommended pick widens it to every person who may write in the box, requesters included
blocks: [chat-thread.attach-context.k.who-may-the-bar]
who: product owner
batch: 1
status: open
answer: none
```

### 1. Restate the case
Nora is a requester (actor.requester, Non-Legal side). She opens Submit with AI on the Intake list and types in its box; later she opens Ask Clavia on her own request. Both boxes are drawn by the one composer, and today both draw Add, Tag and Improve Prompt. The pages chat-thread.attach-context, chat-thread.improve-an-ask and chat-thread.tag-in-an-ask say `who_may: [actor.lawyer, actor.legal-admin]`, while their own k.who-may rows say "anybody who may write in the box". Row chat-thread.attach-context.k.who-may-the-bar; hard part hp.repository-row-for-non-legal. The same answer settles the who-may-the-bar rows of the improve-an-ask and tag-in-an-ask slices, which name this card and do not ask it again.

### 2. Who is hurt, and how many
Every requester who uses Submit with AI or a request's Ask Clavia: 2 boxes; the number of people is unknown, count the Non-Legal users on the tenant. Lawyers and legal admins (2 actors) lose nothing under either option. Under the narrow option every requester loses 3 controls, among them the way to bring their own NDA or draft into the intake chat.

### 3. What the reference product does
The PM is the reference. pm:answers.md "a Non-legal person attaches from the computer" was given for Use template (q.legal-template-use-template-repository-for-non-legal, Hitansh Chandra, 2026-11-27), not for the chat composer: please confirm it reaches chat too. It says a Non-legal person does attach, only not from the Repository. It says nothing of Tag or Improve Prompt. The PRD names its audience as pm:request-2026-11-28-chat-composer-and-prompts.md "Lawyers and legal operations staff working on contracts and matters", which says who the feature is for, not who is barred from the box.

### 4. What our code does today
The front matter of chat-thread.attach-context names `who_may: [actor.lawyer, actor.legal-admin]`, and chat-thread.attach-context.k.who-may says anybody who may write in the box. The code draws every control for every box, with no role check: fe:clavia/chat/Composer.tsx "{row('repo', 'Add from Repository', null, {" sits beside the upload rows, and the bar's Tag and Improve Prompt buttons are drawn whatever the person's role.

### 5. Options
1. The controls show in every box the composer draws, as built: anybody who may write in the box gets Add, Tag and Improve Prompt; who_may is widened on the three pages; the Repository row follows q.chat-thread-attach-context-repository-row-for-non-legal (the reference's way, and today's code).
2. Only lawyers and legal admins get Add, Tag and Improve Prompt; a requester's box draws none.

### 6. Cost to people part way through
An unsent box is not saved (chat-thread.keep.until-the-page-reloads), so no one is part way. Under option 2 a requester who has a file chip in the box when the change ships loses the button on the next load; the file was never sent.

### 7. Data shape and undo
Nothing is stored differently under either option. Going back is a book and screen change with no loss.

### 8. Law and privacy
n/a: neither option changes what a person may read; each control reads only what the person may already read (Tag's and the @ menu's lists are filtered to what the person may see). GDPR is not touched. The Repository row's privacy is asked apart.

### 9. Pick and why
Option 1: it is the built way, and the PM's own words say a Non-legal person attaches. Pre-mortem: three months on, a requester tags a lawyer's private resource or improves a prompt that names a Legal-only playbook. Guard: Tag's and the @ menu's lists read only what the person may read, and the Repository row is gated by its own question.

### 10. Proof that it works
Given Nora is a requester with no Legal role, and Ana is a lawyer
When each opens their own box (Nora in Submit with AI, Ana in New Chat)
Then both boxes draw Add, Tag and Improve Prompt in the bar's order, and each control opens for both of them.

## q.chat-composer-load-in-numbers

```question
id: q.chat-composer-load-in-numbers
slice: slice.chat-thread-attach-context
cases: [chat-thread.attach-context.k.size-ceiling, chat-thread.attach-context.k.repository-read-cap, hp.size-ceiling, hp.repository-read-cap]
ask: How many people compose an ask at once, how many prompts does one person's library hold, how many does the firm's shared set hold, and how big may one attachment set be? Nothing can be read off the prototype, whose lists are all mock. The PM named prompts saved per active user as a metric she wants, which needs a number to size against.
options: [engineering gives the numbers | the PM names a ceiling first and engineering builds to it]
recommended: engineering gives the numbers
default_if_no_answer: wait
reference: pm:answers.md "she named no figure for the ceiling, so the number goes to engineering with the load question"
reference_option: engineering gives the numbers
door: one-way
door_tests:
- stored data: no, a figure is a check on the way in and changes no stored shape
- people part way: no, an unsent box is not saved, so nobody holds a set that a new figure would cut part way
- deletes data: no, a ceiling refuses a file at the pick and removes nothing already stored
- sends to real people: no, no figure sends a message
- money: no, storage cost is not asked here; the cost of a rewrite is q.chat-composer-cost-in-numbers
- law or privacy: no, a figure decides how much, not whose data
- permissions: yes, every figure is a new limit that stops people: a file ceiling, a files-a-message cap, and a read cap on the Repository picker and the @ menu
blocks: [chat-thread.attach-context.k.size-ceiling, chat-thread.attach-context.k.repository-read-cap, feat.chat-composer]
who: engineering
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana attaches 31 files, or one 60 MB contract, or opens the Repository picker on a workspace with 450 documents, or types @ with 260 playbooks. Today the build refuses the 31st file and the 60 MB file, reads the Repository 25 rows a page up to 200, and the @ menu reads 200 playbooks. The book names no figure. Rows chat-thread.attach-context.k.size-ceiling and chat-thread.attach-context.k.repository-read-cap; hard parts hp.size-ceiling and hp.repository-read-cap.

### 2. Who is hurt, and how many
A person with a large contract (over 50 MB) or a scan over 7 MB is refused. A counterparty past document 200 is missing from the picker and its group heading counts short. Count: unknown, count the Repository documents and the playbooks on the tenant.

### 3. What the reference product does
pm:answers.md "she named no figure for the ceiling, so the number goes to engineering with the load question" (q.chat-composer-which-file-types-upload-accepts, Apoorva Ankit, 2026-11-28). The PM handed the figures to engineering, so the reference's option is that engineering gives them.

### 4. What our code does today
fe:data/composerAttachments.ts "export const MAX_FILES = 30", with 50 MB a file and 7 MB a picture beside it; fe:clavia/chat/repositoryPickerModel.ts "export const READ_CAP = 200"; fe:data/repository.ts "export const REPOSITORY_PAGE_SIZE = 25"; fe:data/playbooks.ts "export const PLAYBOOKS_LIMIT = 200". dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling decided a ceiling with no figure.

### 5. Options
1. Engineering gives the numbers (the reference's way). Until then the build's 50 MB, 7 MB and 30 files, the Repository picker's 25-row pages up to 200, and the @ menu's 200 playbooks stand as today's code, not as a book rule.
2. The PM names a ceiling first and engineering builds to it.

### 6. Cost to people part way through
None: a box is not saved, so a new figure meets only the next pick. A file already attached in an open tab under the old figure is sent as it is.

### 7. Data shape and undo
No stored shape changes. A figure can be raised or lowered by a release with no loss; a file refused under a low figure was never stored.

### 8. Law and privacy
n/a: the figures decide how much is read and stored, not whose data or for how long; the 15-day keep is q.chat-thread-attach-context-upload-on-pick.

### 9. Pick and why
Option 1, as the PM said. The build's figures stand only until engineering answers. Pre-mortem: engineering confirms 200 as the Repository cap and a firm with 2,000 contracts cannot find a counterparty's papers. Guard: the answer must say what the picker does past the cap (a server search, or a line that says more exist), not only the number.

### 10. Proof that it works
Given engineering has given a file ceiling F MB, a cap of N files a message and a Repository read cap R, and a seeded test Repository holds R + 5 documents
When Ana picks a file of F + 1 MB, then N + 1 files, then opens the Repository picker and searches for a document past the R-th
Then the big file and the extra file are refused with a line naming the figure, and the search finds the document past the R-th.

## q.chat-thread-attach-context-repository-row-for-non-legal

```question
id: q.chat-thread-attach-context-repository-row-for-non-legal
slice: slice.chat-thread-attach-context
cases: [chat-thread.attach-context.k.repository-row-for-non-legal, hp.repository-row-for-non-legal]
ask: The Add menu shows Add from Repository in every box Clavia answers, Submit with AI included, where a Non-Legal requester types. The Repository's own rule says the Non-Legal side never sees the Repository. Should the Repository row be drawn only for people with a Legal role?
options: [draw the Repository row only for people with a Legal role, everywhere the Add menu is drawn | draw it for everyone and let the Repository's own read refuse a Non-Legal person, as built]
recommended: draw the Repository row only for people with a Legal role, everywhere the Add menu is drawn
default_if_no_answer: wait
reference: pm:answers.md "the Repository is offered to Legal roles only; a Non-legal person attaches from the computer"
reference_option: draw the Repository row only for people with a Legal role, everywhere the Add menu is drawn
door: one-way
door_tests:
- stored data: no, the pick changes which row is drawn, not what is stored
- people part way: no, an unsent box is not saved, so no requester is part way through a Repository add when the row goes
- deletes data: no, nothing is removed
- sends to real people: no, nothing is sent
- money: no, nothing is charged
- law or privacy: no, under both options a Non-Legal person reads no Repository document, since the Repository's gated read refuses them; only the row on screen differs
- permissions: yes, who is offered a way into the Repository is a permission, and legal-repository-document.r.only-legal-roles-use-the-repository is the rule it touches
blocks: [chat-thread.attach-context.k.repository-row-for-non-legal]
who: product owner
batch: 1
status: open
answer: none
```

### 1. Restate the case
Nora (requester, Non-Legal) presses Add in Submit with AI. The menu draws Add from Repository. If she presses it, the picker's read is refused and she sees a failed or empty list. Row chat-thread.attach-context.k.repository-row-for-non-legal; hard part hp.repository-row-for-non-legal.

### 2. Who is hurt, and how many
Every Non-Legal person who opens the Add menu: unknown, count the Non-Legal users on the tenant. 1 row of the menu's 7 origin rows is affected. Each meets a row that cannot work for them.

### 3. What the reference product does
pm:answers.md "the Repository is offered to Legal roles only; a Non-legal person attaches from the computer" (q.legal-template-use-template-repository-for-non-legal, Hitansh Chandra, 2026-11-27). The ruling was given for Use template, not for the chat Add menu: please confirm it reaches chat too. Its words are general, naming no screen. legal-repository-document.r.only-legal-roles-use-the-repository says the same: not shown "in the rail or anywhere else".

### 4. What our code does today
fe:clavia/chat/Composer.tsx "{row('repo', 'Add from Repository', null, {" draws the row in every box, gated only by the files left (`disabled: files.slotsLeft <= 0`), with no role check.

### 5. Options
1. Draw the row only for Legal roles, everywhere the Add menu is drawn (the reference's way).
2. Draw it for everyone and let the Repository's own read refuse a Non-Legal person (today).

### 6. Cost to people part way through
None: a box is not saved. A requester with the picker open when the change ships keeps it until the next load, and its read still refuses.

### 7. Data shape and undo
Nothing stored changes. Drawing the row again is a release with no loss.

### 8. Law and privacy
n/a: under both options no Repository document reaches a Non-Legal person, because the read is gated (pm:answers.md q.legal-repository-document-reads-are-gated). Showing a dead row is a screen fault, not a disclosure.

### 9. Pick and why
Option 1, the PM's rule. Pre-mortem: a person on the Legal side with a Non-Legal team mixed in (side and level access) sees no row because the check reads the wrong role. Guard: the check uses the same side test the rail uses for the Repository, so the row and the rail never disagree.

### 10. Proof that it works
Given Nora is on the Non-Legal side and Ana is on the Legal side
When each presses Add (Nora in Submit with AI, Ana in New Chat)
Then Ana's menu shows Add from Repository and Nora's menu shows the upload rows without it.

## q.chat-thread-attach-context-repository-copy-readers

```question
id: q.chat-thread-attach-context-repository-copy-readers
slice: slice.chat-thread-attach-context
cases: [chat-thread.attach-context.k.repository-copy-readers, hp.repository-copy-readers]
ask: Add from Repository downloads the contract and uploads a copy into the chat under the scope every chat attachment uses today, which any user of the app may fetch, and every reader of the conversation sees it. In the Repository the same contract is seen only by its owner, its Viewers and Legal Admin. Who may read the copy once it is attached?
options: [the copy is readable only by the person who attached it and Clavia's agent, and a shared conversation shows the chip without opening the file to others | the copy follows the chat: whoever may read the conversation may read the file, as built | only Repository documents the conversation's readers may already see can be attached]
recommended: the copy is readable only by the person who attached it and Clavia's agent, and a shared conversation shows the chip without opening the file to others
default_if_no_answer: wait
reference: silent: who may read a copy of a Repository document once it is attached to a chat
searched: [attach, repository, copy, reader, scope, ALL_USERS, viewers, who sees]
read:
- pm:request-2026-11-28-chat-composer-and-prompts.md
- pm:answers.md
- pm:request-2026-11-15-repository-share.md
- pm:request-2026-11-19-repository-no-access-to-the-request.md
reference_option: none
door: one-way
door_tests:
- stored data: yes, the uploaded copy is saved with a read scope, and the pick changes that stored scope from ALL_USERS to the attaching person
- people part way: no, copies already attached age out in 15 days, and the change meets only new attaches
- deletes data: no, no option removes a stored copy
- sends to real people: no, no option sends a message; the copy goes to the app's own storage
- money: no, nothing is charged
- law or privacy: yes, a signed contract with personal data and privileged terms becomes readable by every app user under today's scope, wider than the Repository allows
- permissions: yes, who may read the copy is an access right that today is wider than legal-repository-document.r.access-by-source-and-share gives
blocks: [chat-thread.attach-context.k.repository-copy-readers]
who: product owner
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana (lawyer) is a Viewer of contract C1, which Ben (lawyer) is not. Ana adds C1 from the Repository to her chat. The build downloads C1 and uploads a copy under the chat's ALL_USERS scope, so Ben, or any app user who learns the file's id, may fetch it. Row chat-thread.attach-context.k.repository-copy-readers; hard part hp.repository-copy-readers.

### 2. Who is hurt, and how many
The owner and counterparty of every contract attached: unknown, count chat attachments from the Repository on the tenant. The risk falls on contracts kept to a narrow Viewers list. Each attach makes 1 copy per document, and today each copy is open to every app user, not to the 3 kinds of reader the Repository allows (Legal Admin, owner, Viewers).

### 3. What the reference product does
silent. The PRD covers what the picker shows and how a pick lands as a chip, not who reads the result. The nearest line is pm:request-2026-11-28-chat-composer-and-prompts.md "Readers' own permissions still apply, and the UI doesn't say so.", but it is about a shared prompt's links, not an attached file. answers.md, the Repository share request and the no-access-to-the-request request say who sees a document in the Repository, never a copy outside it.

### 4. What our code does today
fe:data/composerAttachments.ts "export const ATTACHMENT_SCOPE = 'ALL_USERS' as const". Repository Download saves its file with a USER scope (findings.6), and the composer uploads it again under ALL_USERS. legal-repository-document.r.access-by-source-and-share limits the original to Legal Admin, the owner and Viewers.

### 5. Options
1. Only the person who attached it and Clavia's agent may read the copy; a shared conversation shows the chip without opening the file to others.
2. The copy follows the chat: whoever may read the conversation may read the file (today).
3. Only documents every reader of the conversation may already see can be attached.

### 6. Cost to people part way through
Copies already uploaded under ALL_USERS stay readable until they age out (15 days). The pick meets only new attaches unless a one-off rewrites old scopes, which would be a data move and its own question.

### 7. Data shape and undo
The scope is stored on each uploaded file. Option 1 saves new copies with the person's scope; going back to ALL_USERS later widens access again but loses nothing. A copy fetched by someone under today's scope cannot be taken back.

### 8. Law and privacy
GDPR Art. 5(1)(f) (integrity and confidentiality) and Art. 32 (security of processing): a copy readable by every app user is wider than the purpose. Legal privilege and client confidentiality also apply to contracts. Option 2 keeps the widening.

### 9. Pick and why
Option 1: the copy is never wider than the original. Pre-mortem: the agent cannot read the file because its run is not the person, and the answer comes back empty. Guard: the proof checks that the agent's reply quotes the attached file, and that a second user's fetch of the same id is refused.

### 10. Proof that it works
Given contract C1 in a seeded test Repository has Ana as its only Viewer, and Ben is a lawyer who cannot see C1
When Ana adds C1 from the Repository to her chat and asks Clavia to summarise it, and Ben then fetches the uploaded copy's id
Then Clavia's reply quotes C1, and Ben's fetch is refused.

## q.chat-thread-attach-context-upload-on-pick

```question
id: q.chat-thread-attach-context-upload-on-pick
slice: slice.chat-thread-attach-context
cases: [chat-thread.attach-context.k.upload-on-pick, hp.upload-on-pick]
ask: When a person picks a file in the Add menu, the build sends it up at once, before they press Send, and the workspace keeps it for 15 days, whether or not the message is ever sent. The book says nothing leaves the box until the send. Should a file go up when it is picked, or only when the message is sent? And what happens to a file taken off, or left in a box that is never sent?
options: [keep upload on pick as built, and the book's row says a picked file is stored by the workspace for 15 days from the pick, sent or not | hold every file in the browser and upload it only on Send, so a file taken off or never sent is never stored | upload on pick, and take a file off the workspace when it is removed from the box or the box is left unsent]
recommended: keep upload on pick as built, and the book's row says a picked file is stored by the workspace for 15 days from the pick, sent or not
default_if_no_answer: wait
reference: silent: when a picked file is stored, and what happens to one taken off or never sent
searched: [upload, pick, stored, 15 days, unsent, taken off, keep]
read:
- pm:request-2026-11-28-chat-composer-and-prompts.md
- pm:answers.md
- pm:request-2026-10-31-composer-plus-menu.md
reference_option: none
door: one-way
door_tests:
- stored data: yes, the pick decides whether a file is stored before Send, and the book's row changes from nothing stored to a file stored 15 days from the pick
- people part way: no, a box is not saved, so nobody is part way through a send when the rule changes
- deletes data: yes, option 3 removes a stored file when it is taken off or left unsent
- sends to real people: no, the file goes to the app's own workspace storage and no message leaves until Send
- money: no, storage is not charged per file
- law or privacy: yes, a file a person picked by mistake and never sent is kept 15 days with its personal data
- permissions: no, the file's readers are the scope question (q.chat-thread-attach-context-repository-copy-readers), not this one
blocks: [chat-thread.attach-context.k.upload-on-pick]
who: product owner
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana picks F1, a draft with a client's personal data, takes it off, and closes the tab without sending. The build already uploaded F1 at the pick, and the workspace keeps it 15 days. chat-thread.attach-context.k.outside-value says nothing leaves the box until it is sent. Row chat-thread.attach-context.k.upload-on-pick; hard part hp.upload-on-pick.

### 2. Who is hurt, and how many
Every person who picks a file and does not send it, and the people named in that file. Count: unknown, count uploads with no message on the tenant.

### 3. What the reference product does
silent. The PRD says pm:request-2026-11-28-chat-composer-and-prompts.md "Upload files and Upload folder use the native file picker." and that a pick lands as a chip; it never says when the file is stored. answers.md and the 2026-10-31 plus-menu request say nothing of a keep period for an unsent file.

### 4. What our code does today
fe:clavia/chat/useComposerAttachments.ts "if (take.length) void uppy.addFiles(take.map(renamed))" uploads at the pick. fe:data/composerAttachments.ts "Uploaded files are stored for up to 15 days." is the warning drawn in the box. The book row chat-thread.attach-context.k.outside-value says nothing is stored.

### 5. Options
1. Keep upload on pick; the book says a picked file is stored 15 days from the pick, sent or not (today).
2. Hold files in the browser and upload only on Send.
3. Upload on pick, and remove a file from the workspace when it is taken off or the box is left unsent.

### 6. Cost to people part way through
None: a box is not saved. Files uploaded before the change keep today's 15 days under every option.

### 7. Data shape and undo
Option 1 stores what today stores; the book catches up. Option 2 stores less and makes Send slower for big files; it can be undone. Option 3 deletes stored files; a delete cannot come back.

### 8. Law and privacy
GDPR Art. 5(1)(c) data minimisation and 5(1)(e) storage limitation: a file never sent is still kept 15 days. Option 1 keeps it with a visible warning; option 2 avoids it.

### 9. Pick and why
Option 1, as the lead asked: keep upload on pick as built, and write the 15 days into the book. It gives a fast Send, and the warning is already on screen. Pre-mortem: a client asks for erasure of a file a lawyer picked by mistake, and nobody can find it. Guard: the book's keep row names the 15 days and where the file lives, so an erase request has an answer.

### 10. Proof that it works
Given Ana is in New Chat with an empty box
When she picks a test file F1, sees its chip, takes it off, and leaves the box unsent
Then the box shows the 15-day warning while F1 was in it, and the workspace's upload list holds F1 with an expiry 15 days after the pick.


## q.chat-thread-attach-context-attachment-readers

```question
id: q.chat-thread-attach-context-attachment-readers
slice: slice.chat-thread-attach-context
cases: [chat-thread.attach-context.k.attachment-readers, hp.repository-copy-readers]
ask: Every file a person attaches from their disk, a folder or SharePoint goes up under the scope every chat attachment uses, which any signed-in user of the app may fetch, not only the people who may read the conversation. Who may read an attached file?
options: [only the person who attached it, Clavia's agent and the people the conversation is shared with | any signed-in user of the app, as built]
recommended: only the person who attached it, Clavia's agent and the people the conversation is shared with
default_if_no_answer: wait
reference: pm:answers.md "only the person who started a conversation may read it, and nobody else may reach it unless that person shares it with them"
reference_option: only the person who attached it, Clavia's agent and the people the conversation is shared with
door: one-way
door_tests:
- stored data: yes, each uploaded file is saved with a read scope, and the pick changes the scope new files are saved with
- people part way: no, files already attached age out in 15 days and the change meets only new attaches
- deletes data: no, no option removes a stored file
- sends to real people: no, no option sends a message; the file goes to the app's own storage
- money: no, nothing is charged
- law or privacy: yes, an attached contract or note can hold personal data and privileged terms, and today any app user may fetch it
- permissions: yes, who may read an attached file is an access right wider today than the conversation's own
blocks: [chat-thread.attach-context.k.attachment-readers]
who: product owner
batch: 2
status: open
answer: none
```

### 1. Restate the case
Ana (lawyer) attaches NDA N1 from her disk to her own conversation, which she shares with nobody. The build uploads N1 under the chat's ALL_USERS scope, so Ben (another user) may fetch N1 by its id though he may not read Ana's conversation. Row chat-thread.attach-context.k.attachment-readers; hard part hp.repository-copy-readers (its scope half, found again by the S3 maker for every origin).

### 2. Who is hurt, and how many
Every person who attaches a file in any box Clavia answers: unknown, count chat attachments on the tenant. Each file is exposed for up to 15 days to every signed-in user, against 1 reader (the starter) the conversation allows when it is not shared.

### 3. What the reference product does
pm:answers.md "only the person who started a conversation may read it, and nobody else may reach it unless that person shares it with them" (q.chat-conversation-ownership). The PM made the conversation the starter's alone; a file attached to it under a wider scope reaches people the conversation does not.

### 4. What our code does today
fe:data/composerAttachments.ts "export const ATTACHMENT_SCOPE = 'ALL_USERS' as const": every upload from the composer, whatever its origin, is saved under that scope.

### 5. Options
1. Only the person who attached it, Clavia's agent and the people the conversation is shared with may read the file (the reference's way).
2. Any signed-in user of the app may fetch it, as built.

### 6. Cost to people part way through
Files already uploaded keep their ALL_USERS scope until they age out after 15 days, unless a one-off rewrites them, which would be a data move with its own question. New attaches get the pick.

### 7. Data shape and undo
The scope is stored on each uploaded file. Option 1 saves new files with a narrower scope; widening it later loses nothing. A file another user already fetched under today's scope cannot be taken back.

### 8. Law and privacy
GDPR Art. 5(1)(f) and Art. 32: access wider than the purpose. Legal privilege and client confidentiality apply to contracts and advice attached to a legal conversation.

### 9. Pick and why
Option 1, the reference's: a file is never readable by more people than its conversation. Pre-mortem: Clavia's agent runs as a service and cannot read a file scoped to the person, so replies come back without the file. Guard: the proof checks Clavia's reply quotes the file, and engineering confirms the platform has a scope the agent can read but other users cannot.

### 10. Proof that it works
Given Ana's conversation is shared with nobody, and Ben is another signed-in test user
When Ana attaches a seeded test file F1 from her disk, asks Clavia to summarise it, and Ben then fetches F1's id
Then Clavia's reply quotes F1, and Ben's fetch is refused.

## q.chat-thread-attach-context-cloud-pickers

```question
id: q.chat-thread-attach-context-cloud-pickers
slice: slice.chat-thread-attach-context
cases: [chat-thread.attach-context.k.cloud-pickers, hp.cloud-pickers]
ask: The book says every cloud picker in the Add menu shows a written-out list and reads no account, and lists six origins. The build reads the organization's real SharePoint on its connection, and has no Google Drive, OneDrive or Dropbox row. Which should the menu offer now?
options: [keep the real SharePoint picker as built, and leave Google Drive, OneDrive and Dropbox out of the menu until the cloud pickers are written in detail (feat.chat-composer.scope.cloud-pickers-in-detail), with the book saying so | keep the real SharePoint picker and add Google Drive, OneDrive and Dropbox rows that show written-out lists | turn SharePoint into a written-out list too, so no picker reads an account]
recommended: keep the real SharePoint picker as built, and leave Google Drive, OneDrive and Dropbox out of the menu until the cloud pickers are written in detail (feat.chat-composer.scope.cloud-pickers-in-detail), with the book saying so
default_if_no_answer: wait
reference: pm:answers.md "everyone browses and imports from SharePoint, in the chat's + menu"
reference_option: keep the real SharePoint picker as built, and leave Google Drive, OneDrive and Dropbox out of the menu until the cloud pickers are written in detail (feat.chat-composer.scope.cloud-pickers-in-detail), with the book saying so
door: one-way
door_tests:
- stored data: no, a SharePoint pick lands as the same uploaded chip as a disk file, and no option adds a stored shape
- people part way: no, a box is not saved, so nobody is part way through a pick when a row comes or goes
- deletes data: no, nothing is removed
- sends to real people: yes, the kept SharePoint picker makes a call to an outside web address (the organization's SharePoint) on each open, which the book's row says never happens
- money: no, the connection is the organization's own and nothing is charged per read
- law or privacy: yes, the picker reads the organization's real documents, with personal data, where the book said it reads no account
- permissions: yes, every person who may open Add browses what the organization's one SharePoint connection may see
blocks: [chat-thread.attach-context.k.cloud-pickers]
who: product owner
batch: 2
status: open
answer: none
```

### 1. Restate the case
Ana presses Add and opens SharePoint. The build reads the organization's SharePoint through its one connection and lists real files. The book's row chat-thread.attach-context.k.outside says every cloud picker shows a written-out list and reads no account, and the page lists Google Drive, OneDrive and Dropbox, which have no row. Row chat-thread.attach-context.k.cloud-pickers; hard part hp.cloud-pickers.

### 2. Who is hurt, and how many
Every person who opens Add: unknown, count the active chat users on the tenant. Under option 2 they meet three lists that look real and are not.

### 3. What the reference product does
pm:answers.md "everyone browses and imports from SharePoint, in the chat's + menu" (q.settings-app-sharepoint-whose-connection, Harshal Kotti, 2026-11-16): a real read through the organization's one connection. The PRD lists the other three and styles them (pm:request-2026-11-28-chat-composer-and-prompts.md "Each cloud service opens a picker styled as that service, with its brand, account line, left rail and file count."), and the feature page puts their behaviour out of scope in feat.chat-composer.scope.cloud-pickers-in-detail. The answer states the rule for SharePoint; the PRD line is styling.

### 4. What our code does today
fe:clavia/chat/Composer.tsx "const sp = useSharePoint(cp && plusOpen)" reads the organization's connection when the menu opens. There is no Google Drive, OneDrive or Dropbox row in the menu.

### 5. Options
1. Keep the real SharePoint picker; Google Drive, OneDrive and Dropbox are not built now (`ours: no-code-yet`), out until feat.chat-composer.scope.cloud-pickers-in-detail, and the book says so (the reference's way, today's code).
2. Keep SharePoint real and add the three as written-out lists.
3. Turn SharePoint into a written-out list too.

### 6. Cost to people part way through
None: a box is not saved. Files already picked from SharePoint stay as uploaded chips.

### 7. Data shape and undo
No stored shape changes. Adding the three rows later is a release with no loss. A SharePoint file already read and uploaded follows the upload's 15 days.

### 8. Law and privacy
GDPR Art. 5(1)(f) confidentiality: the SharePoint read reaches real documents, so its reach must match the organization's own SharePoint rights. The outside call is to the organization's own tenant under its own connection; no message goes to a person.

### 9. Pick and why
Option 1, as the PM's answer and the lead say. Fake lists for the three would show papers that do not exist in a legal app. Pre-mortem: the organization connection lets a person browse a SharePoint site they have no right to in SharePoint itself. Guard: this is the SharePoint access question already being settled on LB-478 (a picker that reads with the person's own token); the book row names it until then.

### 10. Proof that it works
Given the organization's SharePoint connection is set on a test tenant, with a test file S1 in it
When Ana presses Add
Then the menu shows SharePoint and no Google Drive, OneDrive or Dropbox row, and picking S1 in the SharePoint picker lands it in the box as the same chip a disk file gets.

## q.chat-thread-attach-context-projects-box

```question
id: q.chat-thread-attach-context-projects-box
slice: slice.chat-thread-attach-context
cases: [hp.which-boxes]
ask: A project's page has an ask box ("Ask about this project") drawn by the same composer, with no Clavia agent behind it. Its Add menu today is the old menu of a box no agent answers: Upload file (shows a toast and attaches nothing), Web search and Deep research ticks, a Use section with Skills and Projects, and a Create section that adds pills. None of it reaches an agent, and no book page says what the Projects box's Add holds or what happens to a file added there. What should it hold?
options: [keep the Projects box's Add as built (Upload file that attaches nothing, Web search and Deep research ticks, Use with Skills and Projects, Create pills), and the book says each of these rows reaches no agent until a projects page says what the box does | the Projects box gets the full Add menu of a Clavia box, and a file added there is kept on the project for everyone on the project to read | the Projects box draws no Add at all]
recommended: keep the Projects box's Add as built (Upload file that attaches nothing, Web search and Deep research ticks, Use with Skills and Projects, Create pills), and the book says each of these rows reaches no agent until a projects page says what the box does
default_if_no_answer: wait
reference: silent: no PM answer or request names the Projects ask box or what its Add holds
searched: [Projects ask box, project files, composer in prd/part-8-projects]
read:
- pm:answers.md
- pm:request-2026-11-28-chat-composer-and-prompts.md
- pm:request-2026-10-31-composer-plus-menu.md
- pm:request-2026-11-18-chat-prd.md
reference_option: none
door: one-way
door_tests:
- stored data: yes, option 2 keeps a file on the project, a stored link from a project to a file that no book page has today
- people part way: no, an unsent box is not saved, so nobody is part way through an Add in the Projects box
- deletes data: no, nothing is removed under any option
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, option 2 lets everyone on a project read a file one member added, which may hold a client's confidential data
- permissions: yes, who may add a file to a project and who may read it there is a permission no book page names
blocks: [chat-thread.attach-context.k.which-boxes]
who: product owner
batch: 2
status: open
answer: none
```

### 1. Restate the case
Ana, a lawyer, opens a project and types in its ask box. She presses Add and sees Upload file, Web search, Deep research, Use (Skills, Projects) and Create; pressing Upload file shows "File upload comes with the Vault, in a later phase." and attaches nothing. Hard part hp.which-boxes; the decision dec.2026-11-29.the-decided-bar-reaches-every-box leaves the Projects box to this card (review finding rv1.02).

### 2. Who is hurt, and how many
Every person on a project who uses its ask box: unknown, count the projects and their members on the tenant. 1 box of the 6 the composer draws.

### 3. What the reference product does
The PM is the reference and is silent: no PM answer names the Projects ask box, and prd/part-8-projects has no row for its composer or its Add.

### 4. What our code does today
fe:clavia/projects/ProjectPage.tsx "the ask box: the composer, already holding" mounts the composer with no copilot, so it draws the no-agent menu: fe:clavia/chat/Composer.tsx "toast('File upload comes with the Vault, in a later phase.')" for Upload file, then fe:clavia/chat/Composer.tsx "{cascadeWrap('projects', 'project', 'Projects', <Arw />)}" in its Use section and the Create rows.

### 5. Options
1. Keep it as built: Upload file (attaching nothing), the Web search and Deep research ticks, Use (Skills, Projects) and Create, and the book says none of them reaches an agent yet.
2. The full Add menu, with a file kept on the project.
3. No Add in the Projects box.

### 6. Cost to people part way through
None: an unsent box is not saved, and no file has ever been added there.

### 7. Data shape and undo
Options 1 and 3 store nothing. Option 2 adds a stored link from a project to its files, which is hard to undo once files are kept.

### 8. Law and privacy
Option 2 shares a file with every project member; the firm's confidentiality duty and GDPR apply to a client file shared wider than the person who added it.

### 9. Pick and why
Option 1: it is the built way and stores nothing (rv2.01: the card now lists every built row), so it opens no door until a projects page decides where a project's files go. Pre-mortem: testers file the dead Upload file row as a bug. Guard: the book says the row attaches nothing yet.

### 10. Proof that it works
Given Ana is a lawyer on a project
When she presses Add in the project's ask box and chooses Upload file
Then a toast says file upload comes later, no chip appears in the box, and nothing is stored on the project.
