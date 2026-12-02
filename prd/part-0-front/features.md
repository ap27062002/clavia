---
id: book.features
kind: front
title: Features
status: draft
old_ids: [obj-lb-request-activity.lb-review-complete]
---

# Features

Every feature of the app, with its depth and whether it is in. Depth: small (the happy path), medium (plus refusals and links), full (every case answered for every action).

All sixty features are in, across eight parts. The newest are the seven chat-flow features of part-1-chat, written from Apoorva Ankit's PRD of 2026-12-02 (prd-work/pm/request-2026-12-02-chat-flows.md), which records the 58 flows as the prototype ran them on 2 December and specifies one more that is not built. She set every one of the seven to full depth in chat the same day. The newest are Review tables' seventeen, in part-10-review-tables, a new part in the rail after the Repository for Legal roles only: Hitansh Chandra asked for them on 2026-11-30 for the PM team (pm:request-2026-11-30-review-tables.md), and chose full depth for all seventeen ([dec.2026-11-30.review-tables-depth](../decisions/dec.2026-11-30.review-tables-depth.md), q.review-tables-depth below): ask the same questions (columns) of many documents (rows), each answer with its clause, verified or flagged by a person, beside a chat with Clavia. Nothing of it is built, and each feature's load and cost are still asked of engineering. Before them, the chat composer, prompt library and pickers (feat.chat-composer, part-1-chat), which Apoorva Ankit handed over as a written PRD on 2026-11-28 (pm:request-2026-11-28-chat-composer-and-prompts.md): the ask box with its Add menu, its Repository and source pickers, inline @ tagging, Improve Prompt, and a prompt library a person can keep, pin, share and delete from. She chose full depth for it the same day ([dec.2026-11-28.a-prompt-is-one-record-with-an-audience](../decisions/dec.2026-11-28.a-prompt-is-one-record-with-an-audience.md) is the first of its four decisions), and answered nine of its ten questions in one sitting, so only the load and the cost are still out and those are engineering's. Two things a reader should carry: the page is **written at medium and owes its full depth**, the same debt Ask, Threads and Canvas hold; and a saved prompt is now its own stored thing with no thing page yet, so that page and its actions are owed before any of the library can be built past its screens (f.2026-11-28-the-prompt-thing-page-is-owed). The same sitting replaced the old ask box: the model picker and the Apps menu come out with it. Before it, reviewing a contract inside its editor (feat.contract-review-in-editor, part-7-contracts), came in on 2026-11-26 from Vinay Khatri on Atlas LB-1077: a Clavia sidebar in Google Docs, as the Word add-in's pane is in Word. He chose the part, depth small first, and the Playbook pane first; Ask Clavia came in the same night from his words; every behaviour is a question for the PM. The ten before it are Templates', in part-3-templates: Hitansh Chandra asked for them on 2026-11-26 for the PM team, and chose full depth for all ten ([dec.2026-11-26.templates-depth](../decisions/dec.2026-11-26.templates-depth.md), q.templates-full-run below); feat.templates-library kept its id and became the library job. Before them, the four Repository features, in part-6-vault, which replaces the Vault: Hitansh Chandra asked for them on 2026-11-12 for the PM team, and chose full depth for every one of them the same day: [dec.2026-11-12.repository-depth](../decisions/dec.2026-11-12.repository-depth.md), with q.repository-depth below. Before them, Playbook and Ask Clavia beside a request's document, came in on 2026-11-10 from a developer's request (LB-541), at medium depth by [dec.2026-11-10.request-doc-playbook-ask-depth](../decisions/dec.2026-11-10.request-doc-playbook-ask-depth.md); Apoorva Ankit settled where it appears, its behaviours and its load and cost on 2026-11-10 (LB-542), and his confirmation of what Apply does on a document that cannot be typed into (dec.2026-11-10.apply-only-on-older-versions) left two new questions on it, since answered. The nineteenth, every version of a document is editable, came in on 2026-11-10 from the PM's own words on LB-542 (feat.every-version-editable, chg.2026-11-10.every-version-editable); he answered its ten questions the same day, below, and Sujal Aggarwal chose full depth on 2026-11-11 ([dec.2026-11-11.every-version-editable-depth](../decisions/dec.2026-11-11.every-version-editable-depth.md)). part-2's four came in on 2026-11-02, all at full depth, under q.playbook-depth below. part-7's first, the web Review screen's redline, came in on 2026-11-01 from a request, with its depth still open under q.web-review-redline-depth below. part-4's six were settled on 2026-10-28: their depths by [dec.2026-10-28.intake-depth](../decisions/dec.2026-10-28.intake-depth.md), and documents put out by [dec.2026-10-28.intake-documents-out](../decisions/dec.2026-10-28.intake-documents-out.md) — which [dec.2026-10-30.intake-documents-back-in](../decisions/dec.2026-10-30.intake-documents-back-in.md) replaced on 2026-10-30, so documents are in and the pages the feature needs are owed by a pass of their own. part-1's four were settled on 2026-10-29: the PM chose **full for all four**, under q.chat-depth below. Three of the three written at medium — Ask, Threads and Canvas — still owe that depth; the scope of what it adds is in prd-work/notes/front-pages.md.

An ask becomes a request from a channel came in on 2026-11-18 from the PM's own words
naming the second part of Intake, and was written before it reached this list at all — which is why
a developer reading it on 2026-11-19 found an unknown depth on a page whose questions were almost
all answered. The depth was the one question nobody had put to her. She chose **full** the same day:
q.intake-channels-depth below.

Intake settings came in on 2026-10-29 with the Intake re-point rather than with a run of its own, and that is why it carries an unknown depth and a question: the re-point needed the stored settings row written down so the Legal automations had somewhere to point. The template library came in the same way, and the Templates run of 2026-11-26 rewrote it with the rest of part-3-templates.

| feature | name | part | depth | in or out | chapter | one-line job | why this depth |
|---|---|---|---|---|---|---|---|
| feat.chat-ask | Ask Clavia | part-1-chat | full | in | [feature-chat-ask.md](../part-1-chat/feature-chat-ask.md) | ask a question in your own words and see what was read to answer it | mostly a read with one write, but what a reader must not take on trust is the trace, so the refusals and the links are where the work is |
| feat.chat-composer | Bring context into an ask, improve it, and reuse it as a prompt | part-1-chat | full | in | [feature-chat-composer.md](../part-1-chat/feature-chat-composer.md) | attach papers from anywhere, tag what you mean, have the question tidied, and keep it as a prompt the firm can use | all of it is in front of one person in one box, and none of it is stored or calls a model yet, so the work is in the pickers, the keyboard and the five-part rewrite |
| feat.chat-threads | Your conversations | part-1-chat | full | in | [feature-chat-threads.md](../part-1-chat/feature-chat-threads.md) | keep, find, rename and delete your conversations | only renaming and deleting do anything; every other item in its menus shows a message and changes nothing, so medium is what it takes to write which is which without writing a happy path for each stub |
| feat.chat-flows | Every AI flow starts here | part-1-chat | full | in | [feature-chat-flows.md](../part-1-chat/feature-chat-flows.md) | every AI flow starts in one surface, and the right one picks the job up | this is the PM's own sentence for the part; which flow runs turns on how a handle begins, and one flow tells a person their work is filed when nothing holds it |
| feat.chat-canvas | The canvas beside the conversation | part-1-chat | full | in | [feature-chat-canvas.md](../part-1-chat/feature-chat-canvas.md) | watch the thing a flow is working on, beside the conversation | the frame only, and three of the five things a reply can card cannot go in it, which is the one case worth the extra depth |
| feat.chat-how-it-asks | How Clavia asks, and what it shows while it works | part-1-chat | full | in | [feature-chat-how-it-asks.md](../part-1-chat/feature-chat-how-it-asks.md) | one question at a time when the answer changes what happens next, a list when it only makes sense read whole, and nothing at all when the record already answers it | her PRD measures the question card, the list card, the work log, the receipt, the connector gate, the document and field panel and the citation chip to the pixel, and every one of the 59 flows is built from them, so an unanswered state here is an unanswered state 59 times |
| feat.chat-redline-journeys | Mark up a document against a playbook, or against another document | part-1-chat | full | in | [feature-chat-redline-journeys.md](../part-1-chat/feature-chat-redline-journeys.md) | one journey with four forks: where the document came from, whether it can be read, how many there are and how they pair, and what the playbook is | twenty-one of the 58 flows, and the only group whose questions change what a redline says rather than how it is shown |
| feat.chat-drafting-and-templates | Draft from a template, make one, translate one | part-1-chat | full | in | [feature-chat-drafting-and-templates.md](../part-1-chat/feature-chat-drafting-and-templates.md) | drafting makes a document rather than an opinion, so a wrong one looks exactly like a right one | fifteen flows, and the group where never inventing a value does the most work |
| feat.chat-from-a-request | Start from a piece of work rather than a document | part-1-chat | full | in | [feature-chat-from-a-request.md](../part-1-chat/feature-chat-from-a-request.md) | read the record and everything it touches, say what it holds and what it did not read, and write nothing without a press | six flows, and the only group that writes to a shared record other people see |
| feat.chat-the-note | A note to the counterparty, in your own tone | part-1-chat | full | in | [feature-chat-the-note.md](../part-1-chat/feature-chat-the-note.md) | it drafts and never sends; the note has no recipient and nothing in it says where our fallback sits | five flows, and the group where a habit read wrongly is the whole output |
| feat.chat-outputs-from-one-analysis | Eleven things made from one redline | part-1-chat | full | in | [feature-chat-outputs-from-one-analysis.md](../part-1-chat/feature-chat-outputs-from-one-analysis.md) | each is a different reader of the same analysis, and each is a button the person presses | eleven flows, and the outward-facing half of them must carry none of our playbook |
| feat.chat-unlock-a-locked-file | A locked file is asked for its password, once | part-1-chat | full | in | [feature-chat-unlock-a-locked-file.md](../part-1-chat/feature-chat-unlock-a-locked-file.md) | a masked card outside the conversation, used once, kept nowhere, three tries and then the file is handed back | the one flow specified and not built, and a password surface, so every case is answered before anybody writes it |
| feat.intake-list | Find a request | part-4-requests | medium | in | [feature-intake-list.md](../part-4-requests/feature-intake-list.md) | find the request you need among all of them | mostly a read, but the row menu moves a status, so its refusals matter; dec.2026-10-28.intake-depth |
| feat.intake-submit | Submit a request | part-4-requests | full | in | [feature-intake-submit.md](../part-4-requests/feature-intake-submit.md) | turn an ask into a tracked request, in a conversation or on a form | it makes the record every other part of this book reads, and one of its two ways writes nothing real today; dec.2026-10-28.intake-depth |
| feat.intake-triage | Route it and chase what is missing | part-4-requests | full | in | [feature-intake-triage.md](../part-4-requests/feature-intake-triage.md) | decide who owns a request and chase what is missing | routing decides who sees confidential work, how much Clavia does alone, and when it is due; dec.2026-10-28.intake-depth. Read it knowing that this release ships with every routing rule switched off, under dec.2026-10-30.part-1-ships-with-the-rules-switched-off, so only the fallback applies and every new request arrives unassigned with three working days to run |
| feat.intake-work | Work a request | part-4-requests | full | in | [feature-intake-work.md](../part-4-requests/feature-intake-work.md) | move a request along and keep everyone told | a reply the requester can see cannot be taken back, and a status move changes what their own page says; dec.2026-10-28.intake-depth |
| feat.intake-requester-view | Requester view | part-4-requests | medium | in | [feature-intake-requester-view.md](../part-4-requests/feature-intake-requester-view.md) | show the person who asked where their request stands | read by people outside legal, so what it shows is a boundary, but it has one write; dec.2026-10-28.intake-depth |
| feat.templates-list | Find a template | part-3-templates | full | in | [feature-templates-list.md](../part-3-templates/feature-templates-list.md) | find a template among every one you may see by its status, type, owner, language or a word of its name | everyone sees the list, and its row menu archives, restores and deletes, so every refusal matters |
| feat.template-page | Read and change one template | part-3-templates | full | in | [feature-template-page.md](../part-3-templates/feature-template-page.md) | read a template as its Word file lays it out, and change its wording, fields, details and versions in place | it is where the company's approved wording changes, and who may change what differs by person |
| feat.templates-library | Publish and keep the library | part-3-templates | full | in | [feature-templates-library.md](../part-3-templates/feature-templates-library.md) | publish a template's next version, archive, restore, clone or delete one, so new documents start from approved paper | Publish decides what every new document is drafted from, and a delete is the only thing here that cannot be undone |
| feat.template-review | Share, comment and suggest | part-3-templates | full | in | [feature-template-review.md](../part-3-templates/feature-template-review.md) | share a draft as Editor or Commenter, comment, and accept or reject the suggested changes Word tracked | sharing is a permission: Editors change the draft directly, a Commenter only reads in Clavia, and only the owner and Legal Admins settle suggestions in Clavia |
| feat.template-word-and-download | Open in Word and Download | part-3-templates | full | in | [feature-template-word-and-download.md](../part-3-templates/feature-template-word-and-download.md) | change a template in Word and have it come back into the draft, or download it | a Word session writes into the draft from outside the app, its tracked changes come back as suggestions, and in Word mode the content is read only in Clavia |
| feat.use-template | Templates in Intake | part-3-templates | full | in | [feature-use-template.md](../part-3-templates/feature-use-template.md) | Intake offers every published template, and Clavia the one that fits; the Use Template page itself is the Intake part's since 2026-11-27 | Intake offers exactly what is published |
| feat.template-describe | Describe a template | part-3-templates | full | in | [feature-template-describe.md](../part-3-templates/feature-template-describe.md) | have Clavia research, plan, ask and draft a new template from your words and files | Clavia states law and market positions, and nothing it says may be made up |
| feat.template-upload | Upload templates | part-3-templates | full | in | [feature-template-upload.md](../part-3-templates/feature-template-upload.md) | bring existing template files in as they are, with their blanks marked | a file may be a signed copy full of deal values, or a new version of a template in use |
| feat.template-extract | Extract from signed contracts | part-3-templates | full | in | [feature-template-extract.md](../part-3-templates/feature-template-extract.md) | build a template from contracts the company signed, keeping what most of them agreed | it reads signed contracts, checks signatures and paper, and decides wording where they differ |
| feat.template-edit-with-chat | Edit with Chat | part-3-templates | full | in | [feature-template-edit-with-chat.md](../part-3-templates/feature-template-edit-with-chat.md) | tell Clavia what to change in a template, beside it, and see it land in the draft, whoever asks | Clavia acts with the asker's rights, and a person's words in the same paragraph always win |
| feat.settings-intake | Intake settings | part-9-settings | unknown (q.settings-depth) | in | [feature-settings-intake.md](../part-9-settings/feature-settings-intake.md) | say what Intake asks for, where asks arrive, and what every request starts out with | the screens read the live settings row and two of them say in their own words that they offer no save, so most of what there is to write is what a legal admin cannot change yet; q.settings-depth |
| feat.settings-app | The Settings modal | part-9-settings | unknown (q.settings-app-depth) | in | [feature-settings-app.md](../part-9-settings/feature-settings-app.md) | set up your own profile and the app, and let a legal admin name the company | General saves since the Atlas LB-629 follow-up of 2026-11-16; the other three tabs draw buttons that do nothing yet; q.settings-app-depth |
| feat.intake-documents | A request's documents | part-4-requests | small | in | [feature-intake-documents.md](../part-4-requests/feature-intake-documents.md) | keep the request's drafts and their versions | in since 2026-10-30 by dec.2026-10-30.intake-documents-back-in, which replaced the decision that had put it out: upload stores for real, Compare is deployed, and seven automations write the record. Depth stays small because nothing in that answer settled depth, and the seven action pages and this feature's own scope rows are owed by the documents pass |
| feat.request-doc-playbook-ask | Playbook and Ask Clavia beside a request's document | part-4-requests | medium | in | [feature-request-doc-playbook-ask.md](../part-4-requests/feature-request-doc-playbook-ask.md) | check a request's document against a playbook and fix it clause by clause, or ask Clavia about it, from the side pane beside it | asked for on 2026-11-10 by a developer (LB-541); the PM settled where it appears, its behaviours and its depth on LB-542 (dec.2026-11-10.request-doc-playbook-ask-depth); it writes into the document and sends the document to Clavia, so who may and two people at once are written |
| feat.web-review-redline | Redline a contract on the web Review screen | part-7-contracts | unknown (q.web-review-redline-depth) | in | [feature-web-review-redline.md](../part-7-contracts/feature-web-review-redline.md) | accept or reject the other side's changes, edit clauses and finish a review in the browser, without Word | asked for on 2026-11-01 so it can be built while the Doc API is down; every behaviour is an open question, so how deep to write it is the PM's call, q.web-review-redline-depth |
| feat.contract-review-in-editor | Review a contract inside its editor | part-7-contracts | small | in | [feature-contract-review-in-editor.md](../part-7-contracts/feature-contract-review-in-editor.md) | check a contract open in Google Docs against a playbook and fix it clause by clause from a Clavia sidebar beside it, as in Word | Vinay Khatri chose small first on 2026-11-26 (pm:request-2026-11-26-google-docs-add-in.md "small first"): the main path only, with edge cases opened later through the edge step; the Ask Clavia tab is out for now (pm:request-2026-11-26-google-docs-add-in.md "Playbook first, Ask later") |
| feat.every-version-editable | Every version of a document is editable | part-4-requests | full (dec.2026-11-11.every-version-editable-depth) | in | [feature-every-version-editable.md](../part-4-requests/feature-every-version-editable.md) | open any version of a request's document and work on it with every action the newest version has | asked for on 2026-11-10 by the PM (LB-542), a feature of its own built after Playbook and Ask Clavia; it changes stored data, approvals, signing and delete, so how deep to write it was asked, q.every-version-editable-depth, and Sujal Aggarwal chose full on 2026-11-11 |
| feat.intake-channels | An ask becomes a request from a channel | part-4-requests | full | in | [feature-intake-channels.md](../part-4-requests/feature-intake-channels.md) | ask legal in Slack, Teams, Outlook or Gmail and have it become a real request without opening the app | the PM chose full on 2026-11-19, under q.intake-channels-depth below. Nothing of it is built, so the whole feature is a target — and it reads the signed repository, answers the business in legal's name and keeps no record of having done so, which is not a set of behaviours to leave half written |
| feat.playbooks-list | Find a playbook | part-2-playbooks | full | in | [feature-playbooks-list.md](../part-2-playbooks/feature-playbooks-list.md) | find a playbook by its status, name or owner, and open it | the list decides who sees which playbook, and the server must enforce it; dec.2026-11-02.playbooks-depth |
| feat.playbooks-build | Build and change a playbook | part-2-playbooks | full | in | [feature-playbooks-build.md](../part-2-playbooks/feature-playbooks-build.md) | write a playbook clause by clause, by hand or with Clavia | 8 of its actions are written by the browser today and must move into checked automations; dec.2026-11-02.playbooks-depth |
| feat.playbooks-publish | Publish a playbook and choose who sees it | part-2-playbooks | full | in | [feature-playbooks-publish.md](../part-2-playbooks/feature-playbooks-publish.md) | publish a fixed version, choose who can view it, and go back to an older one | a published version is what contract reviews use, and who can view it is a privacy door; dec.2026-11-02.playbooks-depth |
| feat.playbooks-archive-and-delete | Copy, archive, delete and hand over a playbook | part-2-playbooks | full | in | [feature-playbooks-archive-and-delete.md](../part-2-playbooks/feature-playbooks-archive-and-delete.md) | copy, put away, delete or give away a playbook without breaking reviews | a real delete erases data and cannot be taken back after 6 seconds; dec.2026-11-02.playbooks-depth |
| feat.repository-list | Find a signed document | part-6-vault | full | in | [feature-repository-list.md](../part-6-vault/feature-repository-list.md) | find a signed document among all of them by its counterparty, type, status, End date, source or a word of its name | the person chose full for all four (dec.2026-11-12.repository-depth); the list is the only way in to what the company signed, and it is shown to Legal roles only |
| feat.repository-add | Add signed documents | part-6-vault | full | in | [feature-repository-add.md](../part-6-vault/feature-repository-add.md) | bring signed documents in from a computer, SharePoint, Google Drive or a DocuSign envelope from Intake, and keep out anything not fully signed | dec.2026-11-12.repository-depth; every file is checked and read by AI, a refused file keeps nothing, and a bulk upload has no limit |
| feat.repository-details | Read and correct one document | part-6-vault | full | in | [feature-repository-details.md](../part-6-vault/feature-repository-details.md) | read one signed document beside its fields, correct a field, and mark it terminated | dec.2026-11-12.repository-depth; its edits change a document's status and when it is erased, and two people may edit one document at once |
| feat.repository-download-and-delete | Download and delete | part-6-vault | full | in | [feature-repository-download-and-delete.md](../part-6-vault/feature-repository-download-and-delete.md) | download one document or a whole group, delete a document, and erase it when its retention ends | dec.2026-11-12.repository-depth; a delete and the retention erase cannot be taken back |
| feat.review-tables-list | Find a review table | part-10-review-tables | full | in | [feature-review-tables-list.md](../part-10-review-tables/feature-review-tables-list.md) | find a review table among every one you may see by its status, owner, last change or a word of its name, and open it with or without its chat | the list decides who sees which tables, and archived tables are seen only by their owner and Legal Admins; dec.2026-11-30.review-tables-depth |
| feat.review-table-start | Start a review table | part-10-review-tables | full | in | [feature-review-table-start.md](../part-10-review-tables/feature-review-table-start.md) | ask a question on Start in chat, or say what you need on Home or the Create page, from documents sent, a Repository search or a template's fields, and have Clavia make, name and fill the first columns of the table | Home routes every message, and a Non-legal person must never be offered a table; dec.2026-11-30.review-tables-depth |
| feat.review-table-access | Who may do what | part-10-review-tables | full | in | [feature-review-table-access.md](../part-10-review-tables/feature-review-table-access.md) | each person does exactly what their role on the table allows, Legal people only, checked by the server, with changes live | permissions are a one-way door (dec.2026-11-30.review-table-roles) |
| feat.review-table-screen | The table screen | part-10-review-tables | full | in | [feature-review-table-screen.md](../part-10-review-tables/feature-review-table-screen.md) | read many answers as a grid beside the table's chat, and open each answer's card, by mouse or keys | every control shows only to who may use it, on a table of up to 10,000 rows; dec.2026-11-30.review-tables-depth |
| feat.review-table-documents | Add documents and watched folders | part-10-review-tables | full | in | [feature-review-table-documents.md](../part-10-review-tables/feature-review-table-documents.md) | add documents from the computer (files or a folder), the Repository, SharePoint, Google Drive, OneDrive or Dropbox, and bring a watched folder's new and changed files in with Sync | outside files stay in the table only, and an outside connection decides what is offered; dec.2026-11-30.review-tables-depth |
| feat.review-table-columns | Columns | part-10-review-tables | full | in | [feature-review-table-columns.md](../part-10-review-tables/feature-review-table-columns.md) | add, preview, generate, edit, reorder and remove the questions asked of every document | a column change can re-read verified answers; dec.2026-11-30.review-tables-depth |
| feat.review-table-reading | How Clavia reads | part-10-review-tables | full | in | [feature-review-table-reading.md](../part-10-review-tables/feature-review-table-reading.md) | every answer read from its row's file, cited, marked when unsure, never made up, and never overwritten by a re-run without the person's say | what Clavia states about a contract must be traceable to its clause; dec.2026-11-30.review-tables-depth |
| feat.review-table-review | Review the answers | part-10-review-tables | full | in | [feature-review-table-review.md](../part-10-review-tables/feature-review-table-review.md) | verify, edit, flag and restore answers one by one or a document at a time, and work through a review queue | a verified answer is a person's word, and only a person gives it (dec.2026-11-30.clavia-never-verifies) |
| feat.review-table-filters | Filter, sort, hide and wrap | part-10-review-tables | full | in | [feature-review-table-filters.md](../part-10-review-tables/feature-review-table-filters.md) | narrow, sort and shape the table for yourself only | one person's view must never change another's; dec.2026-11-30.review-tables-depth |
| feat.review-table-comments | Comments and history | part-10-review-tables | full | in | [feature-review-table-comments.md](../part-10-review-tables/feature-review-table-comments.md) | discuss an answer, mention a Legal colleague, settle the thread, and read the answer's History | a mention may share the table, and messages go to real people (dec.2026-11-30.review-table-notices) |
| feat.review-table-assign | Assign rows | part-10-review-tables | full | in | [feature-review-table-assign.md](../part-10-review-tables/feature-review-table-assign.md) | give rows to colleagues to review, giving them Review when needed, and have each told | an assignment gives access and sends messages (dec.2026-11-30.the-daily-digest-has-a-review-table-section) |
| feat.review-table-share-and-export | Share and export | part-10-review-tables | full | in | [feature-review-table-share-and-export.md](../part-10-review-tables/feature-review-table-share-and-export.md) | share a table in the right role, and take its answers out as Excel, CSV or a PDF report | sharing is a permission and an export carries the answers out of the app; dec.2026-11-30.review-table-roles |
| feat.review-table-templates | Review table templates | part-10-review-tables | full | in | [feature-review-table-templates.md](../part-10-review-tables/feature-review-table-templates.md) | save a table's columns as a template (no instructions, dec.2026-11-30.a-review-template-holds-only-its-columns) and start or extend a table from one | a template made available to all Legal is seen by everyone in Legal; dec.2026-11-30.review-tables-depth |
| feat.review-table-lifecycle | Rename, duplicate, archive, restore, delete | part-10-review-tables | full | in | [feature-review-table-lifecycle.md](../part-10-review-tables/feature-review-table-lifecycle.md) | rename, copy, put away, bring back or delete a table for good | a delete cannot be undone (dec.2026-11-30.a-review-table-delete-is-for-good) |
| feat.review-table-chat | The table's chat | part-10-review-tables | full | in | [feature-review-table-chat.md](../part-10-review-tables/feature-review-table-chat.md) | one shared chat beside each table, where Clavia answers with the asker's role, from the documents only, and never verifies | Clavia acts for people with different roles in one chat (dec.2026-11-30.review-table-chat-lives-in-part-10) |
| feat.review-table-chat-changes | Change a table by chat | part-10-review-tables | full | in | [feature-review-table-chat-changes.md](../part-10-review-tables/feature-review-table-chat-changes.md) | ask Clavia to change documents, answers, assignments, columns and the table's instructions, confirmed first where answers or access change | a bulk edit verifies answers in the person's name; dec.2026-11-30.review-tables-depth |
| feat.review-table-chat-answers | Answers in the chat | part-10-review-tables | full | in | [feature-review-table-chat-answers.md](../part-10-review-tables/feature-review-table-chat-answers.md) | ask about the documents and get answers counted from the table, cited, with what is not verified said, and drafts to send yourself | an answer must never be made up or reach past what the asker may open; dec.2026-11-30.review-tables-depth |

## Not written

### Whole parts
Two of the ten parts beside this one still hold no pages: `part-5-agents` and `part-8-projects`. Each is empty because no run has reached it yet. The run of 2026-10-28 wrote part-4-requests, the run of 2026-10-29 wrote part-1-chat, the run of 2026-11-02 wrote part-2-playbooks, and the run of 2026-11-12 wrote part-6-vault, whose menu item is now the Repository in place of the Vault ([dec.2026-11-12.repository-replaces-vault](../decisions/dec.2026-11-12.repository-replaces-vault.md)). The Repository leaves the company's counterparty register, `obj-lb-counterparty`, unwritten, as its row below says; a Repository document keeps its own counterparty names as free text, with no list of names (dec.2026-11-15.counterparty-is-free-text-on-each-document).

One more part was opened on 2026-10-29 by the Intake re-point, under chg.2026-10-29.intake-moves-to-legal-objects, because a request points at a stored record the Legal automations read: `part-9-settings` holds the Intake settings row with the submit action that takes its counter. It was not opened by a run of its own, so it has nothing like the coverage of part-1 or part-4. `part-3-templates`, opened the same way, has been written in full since the Templates run of 2026-11-26 (chg.2026-11-26.templates-feature). The same re-point put one planned page into part-1-chat as well, service-hub-message, which says what the record is and nothing more. The settings feature below says what part-9 does and does not cover, and its question at the foot of this page is what the person has to settle before it becomes a part in its own right.

A part name is not an inventory id, so no part — empty or open — has a row in the table below.

### Things and actions
Things and actions the code has that this book leaves out on purpose. The build copies this table into generated/coverage.md, and the inventory check accepts each row in place of a page.

| inventory id | what | reason |
|---|---|---|
| obj-lb-routing-rule | the ordered rules that decide owner, handling and due date | not-written: the rule record belongs to Settings; this run writes only the action that runs the rules over a request |
| obj-lb-connector | the channels asks arrive on, and whether each is listening | not-written: the channel record belongs to Settings, with the five steps that happen to every ask |
| obj-lb-workspace | the one row that holds the workspace's own defaults | not-written: a Settings record; nothing in this run writes it |
| obj-lb-member | a person in the company, in legal or in the business | not-written: a Settings record; this run reads it to name a submitter and an assignee, and never writes it |
| obj-lb-counterparty | the other side of a request, with its registered details | not-written: the Details tab reads it; its own page waits for the part that owns parties |
| obj-lb-deal | the opportunity a request hangs off | not-written: it arrives from Salesforce and nothing in this run writes it |
| obj-lb-request-document | a document on a request, with its versions | not-written: the retired document layer. Documents came back into scope on 2026-10-30 under [dec.2026-10-30.intake-documents-back-in](../decisions/dec.2026-10-30.intake-documents-back-in.md), and what came back is `legal_document`; this object and its version object (written since 2026-11-01 on [part-7-contracts/obj-lb-document-version](../part-7-contracts/obj-lb-document-version/00-about.md), because Contracts still read it) are the superseded OBJ_lb_* pair the re-point replaced, which only the contract automation still writes. The table is still written: `LB \| intake.create_request` inserts one row of it per attachment, which is described on [obj-lb-request/lb-intake-create-request.md](../part-4-requests/obj-lb-request/lb-intake-create-request.md) |
| obj-lb-contract | a contract once a request turns into one | not-written: a Contracts record, outside this run |
| service-hub-case | the platform's own stored chat conversation, the case a draft request is made in | not-written: it is the other chat surface's, not the master chat's. Nothing in this app's code names it; `Legal Intake \| Update Draft` writes its subject, renaming the case after the draft request it belongs to, and legal-request.l.draft-case is the link to it. The master chat has no stored conversation of any kind, which is q.chat-is-not-stored |
| e-ai-agent-conversation-state | the platform's record of which agent is answering in a chat | not-written: `Legal Intake \| Update Draft` and `Legal Document \| Save Version` read one field of it to ask whether the agent is in that chat, and nothing in the app writes the row. The master chat answers under a name with nothing behind it |
| e-artifact-detail | the platform's stored canvas record, for a document editor and a playbook viewer | not-written: it belongs to the platform's own chat, and neither part owns it. Part-4's `Legal Intake \| Show Request` writes it. The playbook import reads it only to reach the agent's `e_playbook`, and `OBJ_lb_playbook.source_eb_artifact_id` keeps its id. The master chat's own canvas stores nothing |
| legal-document.change | rename a document or one of its versions, delete a document, or restore a deleted one | not-written: the page is owed under [dec.2026-10-30.intake-documents-back-in](../decisions/dec.2026-10-30.intake-documents-back-in.md), and nothing reaches this action from any screen. Its delete sets a flag the readers stop showing and its restore turns the same flag off, so the one erasure story this book has written — a person pressing Delete, and nothing else — does not reach a document at all |
| legal-document.compare | a redline between any two versions, kept as its own document — which then takes new versions like any document (legal-document.add.r.a-comparison-takes-new-versions) — or as a new version with its PDF | not-written: the page is owed under [dec.2026-10-30.intake-documents-back-in](../decisions/dec.2026-10-30.intake-documents-back-in.md). The automation is deployed and unreachable: the compare dialog on the request page is wired to nothing, so the comparison row it would write — the second value on [kinds-legal-document-kind.md](../part-4-requests/kinds-legal-document-kind.md) — is a shape in the store that nothing in the app can produce |
| legal-document.approval | the approvals on one version: ask, approve, ask for changes, remind, reassign, cancel, withdraw, and being replaced by a newer version | not-written: the page is owed under [dec.2026-10-30.intake-documents-back-in](../decisions/dec.2026-10-30.intake-documents-back-in.md). No screen in the app asks for an approval or answers one, and the activity lines this action writes — who was asked, who answered — would be the book's only record of a decision nobody can currently make |
| legal-document.save-version | name the document's editable doc as it stands as the next version, and list that version on the request | not-written: the page is owed under [dec.2026-10-30.intake-documents-back-in](../decisions/dec.2026-10-30.intake-documents-back-in.md). It is the only way a version is ever cut, and both the things that would call it are outside this run too: the doc editor inside the platform's own chat, and the end of one of Clavia's turns |
| legal-document.legal-intake-after-turn | after one of Clavia's turns, list on the request the versions it named and the documents it made during that turn | not-written: the page is owed under [dec.2026-10-30.intake-documents-back-in](../decisions/dec.2026-10-30.intake-documents-back-in.md). It is the Intake agent's own hook on the end of a turn, so the surface that would start it is the master chat, where nothing answers at all — which is the first row of feat.chat-ask |
| legal-document.legal-intake-signing | send an envelope for signature, record a signature or a decline, void an envelope, remind, resend, or change a signer | not-written: the page is owed under [dec.2026-10-30.intake-documents-back-in](../decisions/dec.2026-10-30.intake-documents-back-in.md). It also writes the request — it moves the status to Negotiation, Out for signature or Signed, moves the stage with it, and keeps the request's signature requests and signed count — and those fields are not lost with this row: legal-request.f.signed-count and legal-request.f.envelopes name them on [legal-request/00-about.md](../part-4-requests/legal-request/00-about.md). Signature is one of the seven request types, so a request can be raised for exactly this and find nothing that does it |
| legal-comment.legal-intake-change-comment | start a comment thread on words in a document, or reply to, resolve, reopen, edit or delete one | not-written: in scope, and **the door this row waited for is now open** — the page is owed, not refused. LB-162 built the comments pane on the request page, and all three of the reasons recorded here have stopped being true: `6add009cf14ba609d4f88640` is a registered callable (fe:data/callables.ts "// >>> callable 6add009cf14ba609d4f88640" · fe:data/callables.ts "export const LEGAL_CHANGE_COMMENT = {") and is described in the app's own contract table (fe:data/automationTypes.ts "6add009cf14ba609d4f88640 · no parameter is required, but `op` decides everything"); `legal_comment` is read, not merely named, through a data source (fe:data/intakeRecords.ts "object: requestRowId ? ENTITY.legalComment : ''") and refreshed after a write (fe:clavia/intake/CommentsPane.tsx "refresh(ENTITY.legalComment"); so K13 no longer refuses a page here, because the action now has a starter. What the store still lacks is a page for the eight operations this one automation owns — start, reply, edit, status, resolve, reopen, assign and delete — and the app reaches only some of them: edit and delete are declared in the contract table and called from no screen. The reading is still held in `prd-work/notes/uncalled-legal-automations.md`, 1,430 lines of it, and now goes in rather than waits, the way the deal-team automation beside it did, now [legal-activity/legal-intake-change-deal-team.md](../part-4-requests/legal-activity/legal-intake-change-deal-team.md). That page is this row's remaining debt and is too large to fold into the change that opened the door. `f.the-whole-comment-store-has-no-caller` in `prd-work/findings.md` recorded the gap and no longer holds, and [legal-comment/00-about.md](../part-4-requests/legal-comment/00-about.md) is what the gap is measured against |
| legal-intake-settings.update | save one named part of the settings window's `design` column | not-written: in scope, and out of reach twice over, re-read against the merged code on 2026-10-30. `Legal Intake \| Settings` is deployed and its id `6adde3a9fabd1f57db8a6177` is in no file of `app/src`, so no callable names it, and the two Settings screens that show these values carry no control that could write — every switch on them is disabled and every box read-only. Reached, it would still write `design.<part>` while the create run reads the row's own columns, so the save would look as though it had worked and nothing Intake does would change. The Actions table on [legal-intake-settings/00-about.md](../part-9-settings/legal-intake-settings/00-about.md) says so in place of a page, and legal-intake-settings.conflict.switches-reach-nothing is where the screens half of it sits |
| legal-intake-settings.legal-intake-save-settings | save one Settings › General field: the company name, or the signed-in person's full name, alias or instructions | not-written: one automation, `Legal Intake \| Save Settings` (`6afa18a6e8190f4d6232ac95`), does two jobs on two records, so the book writes it as two pages: legal-intake-settings.save-company for the company name on the settings row, and ai-agent-user-setting.save-profile-field for the profile on the person's own `ai_agent_user_setting` row |
| ai-agent-user-setting.legal-intake-save-profile | save the signed-in person's profile | not-written: `Legal Intake \| Save Profile` (`6afab75de73a62468def1807`) is exported but nothing calls it; `Legal Intake \| Save Settings` saves the profile instead (ai-agent-user-setting.save-profile-field). Finding F-2026-11-16-329320 asks to retire it or give it a use |
| obj-lb-contract.lb-contract-open-from-request | open a contract from a request | not-written: it writes a Contracts record, outside this run. It also writes the request: it refuses a request whose `contractId` is set, and stores the new contract's key in it; see legal-request.l.contract |
| obj-lb-contract.lb-playbook-match-contract | match a contract to a playbook | not-written: it writes a Contracts record, so it is part-7-contracts' page to write. It reads `OBJ_lb_playbook`: only live playbooks, and in auto mode their `applies_to` |
| chargepoint-legal-playbook-final | an older playbook store from the ChargePoint app | not-written: it has no link to Legal Brain's playbooks, and no app code reads it. Only the saved, not deployed, Ask Clavia v3 did. The PM decided to remove it once the Word add-in's agent reads Legal Brain's playbooks, under obj-lb-playbook.r.the-old-chargepoint-store-goes-after-the-move |
| ms-addin-contract-review | the Word add-in's own review record | not-written: its one writer belongs to the dead `playbookanalysis` page, which nothing links to, and it reads Enterprise Brain's `e_playbook`, not ours |
| ms-addin-contract-review.playbook-analyse-document | analyse a document against a playbook in the Word add-in | not-written: it is started only by the dead `playbookanalysis` page, so no screen a customer can reach starts it |
| chargepoint-document-text | the text of a document, kept by the older ChargePoint legal app | not-written: no app code reads or writes it. Only the old `Chargepoint \| Legal Use Case \| Sending Agreement for Analysis` automation reads it, beside the agent's `e_playbook`, and no screen of this app starts that automation |
| e-asset | the platform's own stored file record | not-written: it belongs to the platform, not to a part of this book. `Legal Document \| Word Comments` writes one when it builds a Word file to download, which is part-4's legal-document.download; that page says what the file holds |
| obj-lb-contract-review-clause.lb-review-start | start a clause-by-clause review | not-written: a Contracts action, outside this run |
| obj-lb-contract-review-clause.lb-review-decide-clause | accept or reject one clause | not-written: a Contracts action, outside this run |
| obj-lb-contract.lb-review-complete | record that a review finished | not-written: it writes a part-4 table from a part-7 job, and since LB-72 the table it writes is the live one. The action was renamed — it was obj-lb-request-activity.lb-review-complete until the re-point — and it now writes the contract as well as one ordinary activity row, of a kind on [kinds-legal-activity-ev.md](../part-4-requests/kinds-legal-activity-ev.md). What the action itself does belongs with the contract review it closes, which is outside this run. The planner raised this as a must-ask and named this as the default, and the default was taken on 2026-10-28 rather than spent as a PM question |

## Open questions

```question
id: q.intake-depth
blocks: [feat.intake-list, feat.intake-submit, feat.intake-triage, feat.intake-work, feat.intake-requester-view]
ask: How deep should each of the five Intake features be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action).
options: [as proposed: full for Submit, Route and Work, medium for Find a request and the Requester view; full for all five; medium for all five; small for all five and come back after the first release]
recommended: as proposed: full for Submit, Route and Work, medium for Find a request and the Requester view
default_if_no_answer: as proposed: full for Submit, Route and Work, medium for Find a request and the Requester view, and every depth stays open
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: dec.2026-10-28.intake-depth
```

```question
id: q.intake-documents-in-or-out
blocks: [feat.intake-documents]
ask: Are a request's documents and their versions in scope for this book now? Today the request page can show a draft that create_request put there, but upload, Email with Outlook and Open in Word are all messages with nothing behind them, and the compare dialog is imported nowhere.
options: [out, until file storage lands, and then as its own change note; in, as a small feature covering only the draft create_request already attaches; in, as a full feature including upload, sending and compare as targets]
recommended: out, until file storage lands, and then as its own change note
default_if_no_answer: out, until file storage lands, and then as its own change note
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: dec.2026-10-28.intake-documents-out, which was itself replaced on 2026-10-30 by dec.2026-10-30.intake-documents-back-in. This question is answered either way: what it asked was settled on 2026-10-28, and q.intake-documents-back-in below is where the reversal is recorded
```

```question
id: q.intake-documents-back-in
blocks: [feat.intake-documents]
ask: Documents were put out of the book on 2026-10-28 because every control the feature offered was a message with nothing behind it. That ground has almost entirely gone: upload puts the file into platform storage for real, Compare is a deployed automation, seven automations write the document record with real refusals, and the only clause of the original reason still standing is that Email with Outlook sends nothing. The one condition dec.2026-10-28.intake-documents-out wrote into its own may_change_if, that file storage lands, has happened. One thing is still broken: the single door into the store, `Legal Document | Add`, is answered 404 by its own call to the Doc API (LB-70), so a feature written today has a broken happy path. Are documents in scope now?
options: [back in, and the documents feature is written: the seven legal-document actions become pages and the one-way doors on the document record are answered now; still out, because the one door into the store refuses on a 404 and a feature written today would be a page about a broken call; back in at small depth only, covering the draft a request arrives with and nothing that a person has to start]
recommended: back in, and the documents feature is written: the seven legal-document actions become pages and the one-way doors on the document record are answered now
default_if_no_answer: still out, because the one door into the store refuses on a 404 and a feature written today would be a page about a broken call
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: back in, the recommended option — pm:answers.md "documents come back into scope, reversing dec.2026-10-28.intake-documents-out", because pm:answers.md "Upload stores for real, Compare is a deployed automation, and seven automations write the object with real refusals". What follows is pm:answers.md "the seven legal-document actions stop being not-written rows and become pages" and pm:answers.md "the five one-way doors on the document record are live and to be answered now". Carried by dec.2026-10-30.intake-documents-back-in: the doors on the record were answered in this pass, and the seven pages are owed by a pass of their own, which each of the seven rows in the table above now says
```

```question
id: q.intake-part-1-ships-with-the-rules-switched-off
blocks: [feat.intake-triage]
ask: Intake asks Settings for every routing, approval and signing decision. The new Intake spec specifies all three as rule engines and then fixes every rule to off for the release being built now, so that only the fallback applies to each: a request arrives unassigned with three working days to run, no approval is ever asked for, and every envelope goes to the fallback signer. Are legal approvals in this release at all, and is that baseline the configuration that actually ships?
options: [approvals are phase 2, and Part 1 ships with approvals, routing and signing rules all switched off, so only the fallback rule applies to each; approvals are in this release, and Part 1 ships with all three rule engines on; the baseline is a description for the spec only, and what ships with each engine on or off is settled per engine nearer the release]
recommended: approvals are phase 2, and Part 1 ships with approvals, routing and signing rules all switched off, so only the fallback rule applies to each
default_if_no_answer: approvals are phase 2, and Part 1 ships with approvals, routing and signing rules all switched off, so only the fallback rule applies to each
door: two-way
who: the senior lead, Abhishek Singh
status: answered
answer: the first option — pm:answers.md "legal approvals are to be built but that is phase 2", and pm:answers.md "Part 1 ships with all approvals, routing and signing rules switched off so that we can achieve the happy path". He settled it as the sixteenth item of his ruling of 2026-10-30, in those words: pm:ruling-2026-10-30-abhishek.md "that would be part of phase 2". It is the shipping configuration and not a convenience the spec adopted — pm:answers.md "That confirms the spec's section 3 baseline as the shipping configuration" — and dec.2026-10-30.part-1-ships-with-the-rules-switched-off carries it. The fact frames all of Intake, so it is written where a reader meets Intake, on [overview.md](overview.md) beside the main flow, and the one feature row whose behaviour it lands on is feat.intake-triage. Approvals and signing rules have no row to change because neither has a page: legal-document.approval and legal-document.legal-intake-signing are both not-written rows in the table above
```

```question
id: q.intake-prototype-is-the-target
blocks: [feat.intake-list.scope.prototype-controls, feat.intake-work.scope.prototype-controls, feat.intake-requester-view.scope.progress-tracker, feat.intake-triage.scope.clavia-first-pass, actor.clavia]
ask: The prototype you walked through is ahead of the live app. Should the book write the prototype's way as the target for each of these, or drop them? They are Follow on a row, Delete a request, a Cancelled status, an assignee picker, the "Needs My Approval" view, the Due filter, "Add a stakeholder" on the Deal Team tab, the five-step progress tracker on the requester view, and Clavia doing its first pass with nobody clicking anything.
options: [all of them are targets, written as rules marked ours no-code-yet; only the ones that change who sees or owns a request are targets, and the rest are dropped: the assignee picker, Delete, Cancelled and Clavia's own first pass; none of them are targets, and the book writes only what the code does today]
recommended: all of them are targets, written as rules marked ours no-code-yet
default_if_no_answer: none of them are targets, and the book writes only what the code does today
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: dec.2026-10-28.prototype-is-the-target
```

```question
id: q.chat-depth
blocks: [feat.chat-ask, feat.chat-threads, feat.chat-flows, feat.chat-canvas]
ask: How deep should each of the four Chat features be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). One thing is worth knowing before answering: the conversation itself reaches nothing — no model, no automation, nothing stored — so for three of the four features most of what there is to write is what the surface does not do yet. The fourth is not like that: the canvas frames a panel that does call real automations and does write records, so what is open there is how much of the frame's own behaviour to write down.
options: [as proposed: full for Every AI flow starts here, medium for the other three; full for all four; medium for all four; small for all four, because nothing behind the surface is built yet]
recommended: as proposed: full for Every AI flow starts here, medium for the other three
default_if_no_answer: as proposed: full for Every AI flow starts here, medium for the other three, and every depth stays open
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "full for all four Chat features" — every case answered for every action, across Ask, Threads, Flows and Canvas. Not the option as proposed: three of the four were written at medium and owe the difference
```

```question
id: q.intake-channels-depth
blocks: [feat.intake-channels]
ask: How deep should an ask becomes a request from a channel be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). Nothing of it is built, so the whole feature is a target rather than a description.
options: [full - every case answered for every action; medium - the happy path plus refusals and links; small - the happy path only, because nothing behind it is built yet]
recommended: full - every case answered for every action
default_if_no_answer: full - every case answered for every action, and the depth stays open
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: full - pm:answers.md "full depth for an ask becomes a request from a channel". The same depth she chose for Chat and that Saumya Pandey chose for Playbooks. This feature reads the signed repository, answers the business in legal's name and keeps no record of the answer, so the cases where it goes wrong are the ones worth writing
```

```question
id: q.playbook-depth
blocks: [feat.playbooks-list, feat.playbooks-build, feat.playbooks-publish, feat.playbooks-archive-and-delete]
ask: How deep should each of the four Playbooks features be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). Delete and publish cannot be taken back once a contract review uses a playbook.
options: [full for all four; full for build, publish and delete, medium for the list; medium for all four]
recommended: full for all four
default_if_no_answer: full for all four, and every depth stays open
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "full for all Playbooks features, so every action answers every case". All four are in. dec.2026-11-02.playbooks-depth carries it
```

```question
id: q.dec-playbook-sharing-follows-the-enterprise-chat-replaced
blocks: [dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat]
ask: dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat says the owner alone changes a playbook and the platform does not enforce who sees it. Harshal Kotti's answers of the same day say the opposite on both points, and no row names it any more. Should it be marked old?
options: [yes, mark it old: keep it for its history, with a line on top pointing to dec.2026-10-31.playbook-publish-follows-chargepoint; leave it as it is]
recommended: yes, mark it old: keep it for its history, with a line on top pointing to dec.2026-10-31.playbook-publish-follows-chargepoint
default_if_no_answer: leave it as it is
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "yes, mark it old". Nothing in the app changes
```

```question
id: q.templates-depth
blocks: [feat.templates-library]
ask: How deep should the template library be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). One fact decides most of the answer: nothing anywhere in this app writes a template. The stored object has nine columns and three readers, and the Templates screens a person actually uses keep their own list inside the browser and never touch it, so there is no write to describe and no refusal to describe either. Who owns the library is a separate and prior matter, q.legal-template-who-writes-one on the Template page, which the PM deferred on 2026-10-30 to the Templates chapter itself; whatever that chapter settles will change what this part has to cover. This question is only how much to write in the meantime.
options: [small, covering the stored template and the three automations that read it, and come back once the Templates chapter has settled who owns the library; medium, adding what each reader refuses and how a template reaches a draft; full, which would mean writing the library the screens imply rather than the one the store holds; out this run, leaving the thing page as the whole of part-3-templates until a run reaches it]
recommended: small, covering the stored template and the three automations that read it, and come back once the Templates chapter has settled who owns the library
default_if_no_answer: small, covering the stored template and the three automations that read it, and come back once the Templates chapter has settled who owns the library, with the depth staying open
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, in the PM's own words — pm:answers.md "leave it, revisit with the rest of Templates". Small depth stands, to be revisited once the rest of part-3-templates is written. Replaced by q.templates-full-run on 2026-11-26, when the rest of part-3-templates was asked for
```

```question
id: q.templates-full-run
blocks: [feat.templates-list, feat.template-page, feat.templates-library, feat.template-review, feat.template-word-and-download, feat.use-template, feat.template-describe, feat.template-upload, feat.template-extract, feat.template-edit-with-chat]
ask: How thorough should the Templates run be, now the request describes the whole part? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action), for the ten Templates features.
options: [full for all ten; full for the list, page, library and Clavia flows, medium for review, Word and Use Template; medium for all ten]
recommended: full for all ten
default_if_no_answer: full for all ten, and every depth stays open
door: two-way
level: main
who: [product]
status: answered
answer: the first option — pm:request-2026-11-26-templates.md "Full run (Recommended)", confirmed at the plan check, pm:request-2026-11-26-templates.md "Yes, as listed (Recommended)". Hitansh Chandra, for the PM team. dec.2026-11-26.templates-depth carries it; it replaces q.templates-depth
```

```question
id: q.settings-depth
blocks: [feat.settings-intake]
ask: How deep should Intake settings be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). What is worth knowing before answering: the settings row is read live by the Channels, Request details and Routing rules screens, and Channels and Request details each say in their own code that they offer no Save, because the one save that exists writes a column Intake never reads. So a feature written at any depth is mostly a record of settings a legal admin can see and cannot change. The two things that do write — the request-number counter the create run raises, and the one routing-rule toggle — belong to two different objects, only one of which is this part's.
options: [small, covering what the settings row holds and the one save that exists; medium, adding why two screens offer no save and what the one save does not reach; full, which would mean writing every one of the row's 22 columns as something a person can set, most of which nothing sets; out this run, leaving the thing page and its two action pages as the whole of part-9-settings until a run reaches it]
recommended: medium, adding why two screens offer no save and what the one save does not reach
default_if_no_answer: small, covering what the settings row holds and the one save that exists, with the depth staying open
door: two-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.settings-app-depth
blocks: [feat.settings-app]
ask: How deep should the Settings modal be built? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). Worth knowing: General's two saves are built and their main rules decided on 2026-11-16; the cases left for them are a box typed into while a save runs, two saves landing out of order, closing the modal with a change, and a failed profile read; the other three tabs save nothing yet.
options: [small, the two saves' happy paths only; medium, adding the refusals and the four open cases of the two saves; full, every case of every action, the other three tabs too once they save]
recommended: medium, adding the refusals and the four open cases of the two saves
default_if_no_answer: small, the two saves' happy paths only, with the depth staying open
door: two-way
level: main
who: the PM team, Harshal Kotti
status: open
answer: none
```

```question
id: q.web-review-redline-depth
blocks: [feat.web-review-redline]
ask: How deep should the web Review redline be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). Every action page is written today with all its cases named, but every behaviour waits on a PM question.
options: [medium: the happy path, the refusals, two people at once and the history, with the rest answered as the questions close (recommended); full for every action; small, the happy path only, until the Doc API answers]
recommended: medium: the happy path, the refusals, two people at once and the history, with the rest answered as the questions close
default_if_no_answer: medium: the happy path, the refusals, two people at once and the history, with the rest answered as the questions close
door: two-way
who: the PM team
status: open
answer: none
```

```question
id: q.request-doc-playbook-ask-depth
blocks: [feat.request-doc-playbook-ask]
ask: How deep should Playbook and Ask Clavia beside a request's document be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). It writes into the document and sends the document to Clavia, so who may and two people at once matter.
options: [medium: the happy path, who may, a clause changed since, and what is kept, with the rest answered as the questions close (recommended); full for every action; small, the happy path only]
recommended: medium: the happy path, who may, a clause changed since, and what is kept, with the rest answered as the questions close
default_if_no_answer: medium: the happy path, who may, a clause changed since, and what is kept, with the rest answered as the questions close
door: two-way
level: main
who: [product]
status: answered
answer: medium, the recommended option — pm:answers.md "medium, option A: the happy path, who may, a clause changed since, and what is kept". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af2ef89fca19c09b4bf55d3, "11 A"). Recorded as dec.2026-11-10.request-doc-playbook-ask-depth.
```

```question
id: q.request-doc-playbook-ask-where
blocks: [feat.request-doc-playbook-ask.scope.other-places]
ask: Where do the working Playbook and Ask Clavia tabs appear? The request proposes the request page's Documents tab only, for now.
options: [only in the side pane beside a document on the request page's Documents tab, where the comments are (recommended); there, and also in the document panel beside a chat]
recommended: only in the side pane beside a document on the request page's Documents tab, where the comments are
default_if_no_answer: only in the side pane beside a document on the request page's Documents tab, where the comments are
door: two-way
level: main
who: [product]
status: answered
answer: only in the side pane beside a document on the request page's Documents tab, where the comments are, the recommended option — pm:answers.md "no this is inside the right side panel of the document where the comments are displayed". Apoorva Ankit, Atlas LB-542, 2026-11-10, with a screenshot of the side pane's tabs Playbook, Ask Clavia and Comments. Recorded as dec.2026-11-10.doc-tabs-only-in-the-request-document-pane.
```

```question
id: q.request-doc-playbook-ask-load-and-cost
blocks: [feat.request-doc-playbook-ask]
ask: How many people use the document side pane's Playbook and Ask Clavia at once, how many runs and questions a day, and what may one playbook run or one answer cost?
options: [20 people at once, 200 runs and 500 questions a day, under 10 cents a run and 2 cents an answer (recommended); 100 people at once, 2,000 runs a day, under 25 cents a run; no target yet: measure the first month]
recommended: 20 people at once, 200 runs and 500 questions a day, under 10 cents a run and 2 cents an answer
default_if_no_answer: 20 people at once, 200 runs and 500 questions a day, under 10 cents a run and 2 cents an answer
door: two-way
level: main
who: [product, engineering]
status: answered
answer: the recommended option, in his words — pm:answers.md "20 people at once, 200 runs and 500 questions a day, under 10 cents a run and 2 cents an answer". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af2ef89fca19c09b4bf55d3). Recorded as dec.2026-11-10.request-doc-playbook-ask-load-and-cost, and written as target.request-doc-pane-load, cost.request-doc-playbook-run and cost.request-doc-ask-answer on goals-duties-cost.md.
```

```question
id: q.every-version-editable-depth
blocks: [feat.every-version-editable]
ask: How deep should every version of a document is editable be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). It changes stored data, approvals, signing and delete.
options: [full for every action it changes (recommended); medium: the happy path, who may, signing and approvals, with the rest answered as the questions close; small, the happy path only]
recommended: full for every action it changes
default_if_no_answer: full for every action it changes
door: two-way
level: main
who: [product]
status: answered
answer: full for every action it changes, the recommended option — pm:answers.md "full for every action it changes". Sujal Aggarwal, in chat, 2026-11-11. Recorded as dec.2026-11-11.every-version-editable-depth.
```

```question
id: q.every-version-editable-storage
blocks: [feat.every-version-editable.scope.storage]
ask: Each version needs its own editable copy. Asked of Apoorva Ankit in Atlas LB-542 comment e_6af318082a78505607d04675 (2026-11-10), question 1.
options: [every version gets one; versions stored today get theirs the first time they are opened (recommended); only versions added from now on are editable]
recommended: every version gets one; versions stored today get theirs the first time they are opened
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: only versions added from now on are editable, option B, not the recommended one — pm:answers.md "only versions added from now on are editable". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying to e_6af318082a78505607d04675, "1B"). Recorded as dec.2026-11-10.only-new-versions-get-an-editable-copy. Overruled by the PM on 2026-11-09: every version is editable, the stored-before ones included (dec.2026-11-09.every-version-is-editable-the-stored-before-included).
```

```question
id: q.every-version-editable-saving
blocks: [feat.every-version-editable.scope.saving]
ask: Saving, once every version can change. Asked in the same comment, question 2.
options: [every version stays editable, and Save version still adds the next version from the newest (recommended); editing an older version saves the result as a new version]
recommended: every version stays editable, and Save version still adds the next version from the newest
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: every version stays editable and Save version still adds the next version from the newest, option A, the recommended option, taken as the default — pm:answers.md "every version stays editable, and Save version still adds the next version from the newest". She skipped question 2 in her reply (comment e_6af31a50fca19c09b4c26217); the asking comment e_6af318082a78505607d04675 said a skipped question goes with the recommended option. Not her own words. Recorded as dec.2026-11-10.every-version-stays-editable-when-saved.
```

```question
id: q.every-version-editable-track-changes
blocks: [feat.every-version-editable.scope.track-changes]
ask: Track changes, once every version can change. Asked in the same comment, question 3.
options: [each version keeps its own tracked changes, accepted or rejected on that version (recommended); tracked changes are shared across versions]
recommended: each version keeps its own tracked changes, accepted or rejected on that version
default_if_no_answer: each version keeps its own tracked changes, accepted or rejected on that version
door: two-way
level: edge
who: [product]
status: answered
answer: each version keeps its own tracked changes, option A, the recommended option — pm:answers.md "each version keeps its own tracked changes, accepted or rejected on that version". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying to e_6af318082a78505607d04675, "3A").
```

```question
id: q.every-version-editable-compare
blocks: [feat.every-version-editable.scope.compare]
ask: Compare, once both versions can still change. Asked in the same comment, question 4.
options: [a comparison keeps the words as they were when it was made (recommended); it updates when either version is edited later]
recommended: a comparison keeps the words as they were when it was made
default_if_no_answer: a comparison keeps the words as they were when it was made
door: two-way
level: edge
who: [product]
status: answered
answer: a comparison follows later edits, in his own words, the meaning of option B — pm:answers.md "comapre always takes the present state of the doc". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying to e_6af318082a78505607d04675). So a comparison is not frozen when made: it shows each version as it stands when looked at.
```

```question
id: q.every-version-editable-comments
blocks: [feat.every-version-editable.scope.comments]
ask: Comments, once an older version can be edited. Asked in the same comment, question 5.
options: [a thread stays on its version, on its words (recommended); threads move to the newest version]
recommended: a thread stays on its version, on its words
default_if_no_answer: a thread stays on its version, on its words
door: two-way
level: edge
who: [product]
status: answered
answer: a thread stays on its version, on its words, option A, the recommended option — pm:answers.md "a thread stays on its version, on its words". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying to e_6af318082a78505607d04675, "5 A").
```

```question
id: q.every-version-editable-open-in-word
blocks: [feat.every-version-editable.scope.open-in-word]
ask: Open in Word, once every version can be edited. Asked in the same comment, question 6.
options: [each version opens as its own working Word file, and edits come back into that version (recommended); only the newest version is edited in Word, older ones open read only]
recommended: each version opens as its own working Word file, and edits come back into that version
default_if_no_answer: each version opens as its own working Word file, and edits come back into that version
door: two-way
level: edge
who: [product]
status: answered
answer: each version opens as its own working Word file, option A, the recommended option — pm:answers.md "each version opens as its own working Word file, and edits come back into that version". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying to e_6af318082a78505607d04675, "6 A").
```

```question
id: q.every-version-editable-approvals
blocks: [feat.every-version-editable.scope.approvals]
ask: Approvals, once an approved version can be edited. Asked in the same comment, question 7.
options: [editing an approved version clears its approval, and a waiting approval asks to restart (recommended); the approval stays]
recommended: editing an approved version clears its approval, and a waiting approval asks to restart
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: editing an approved version clears its approval, option A, the recommended option — pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying to e_6af318082a78505607d04675, "7 A"). Recorded as dec.2026-11-10.an-edit-clears-a-versions-approval.
```

```question
id: q.every-version-editable-signing
blocks: [feat.every-version-editable.scope.signing]
ask: Signing, once every version can be edited. Asked in the same comment, question 8.
options: [while any version is out for signature or signed, every version of that document is locked (recommended); only the version sent for signature is locked]
recommended: while any version is out for signature or signed, every version of that document is locked
default_if_no_answer: while any version is out for signature or signed, every version of that document is locked
door: two-way
level: edge
who: [product]
status: answered
answer: every version is locked while any is out for signature or signed, option A, the recommended option — pm:answers.md "while any version is out for signature or signed, every version of that document is locked". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying to e_6af318082a78505607d04675, "8 A"). Overruled by the PM on 2026-11-09: only the version sent is locked (dec.2026-11-09.the-signing-lock-covers-the-version-sent).
```

```question
id: q.every-version-editable-playbook-and-ask
blocks: [feat.every-version-editable.scope.playbook-and-ask]
ask: Playbook and Ask Clavia in the document's side pane, once every version can be edited. Asked in the same comment, question 9.
options: [a run, Apply and Undo work on the version on show (recommended); they always work on the newest version]
recommended: a run, Apply and Undo work on the version on show
default_if_no_answer: a run, Apply and Undo work on the version on show
door: two-way
level: edge
who: [product]
status: answered
answer: a run, Apply and Undo work on the version on show, once every version is editable, option A, the recommended option — pm:answers.md "a run, Apply and Undo work on the version on show". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying to e_6af318082a78505607d04675, "9 A"). Recorded as dec.2026-11-10.the-side-pane-works-on-the-version-on-show, which replaces the interim rule that kept Apply off on every older version until then.
```

```question
id: q.every-version-editable-history-and-delete
blocks: [feat.every-version-editable.scope.history-and-delete]
ask: History and delete, once every version has its own copy. Asked in the same comment, question 10.
options: [an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy (recommended); something else]
recommended: an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: option A, the recommended option — pm:answers.md "an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy". Apoorva Ankit, Atlas LB-542, 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying to e_6af318082a78505607d04675, "10 A"). Recorded as dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy.
```

```question
id: q.repository-depth
blocks: [feat.repository-list, feat.repository-add, feat.repository-details, feat.repository-download-and-delete]
ask: How deep should each of the four Repository features be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). A delete and the retention erase cannot be taken back, and every incoming file is read by AI.
options: [full for all four; full for Add and Download-and-delete, medium for Find and Details; medium for all four]
recommended: full for all four
default_if_no_answer: full for all four, and every depth stays open
door: two-way
level: main
who: [product]
status: answered
answer: the first option — pm:request-2026-11-12-repository.md "Full for all four". Hitansh Chandra, for the PM team, at the plan check in chat on 2026-11-12. All four are in. dec.2026-11-12.repository-depth carries it
```

```question
id: q.review-tables-depth
blocks: [feat.review-tables-list, feat.review-table-start, feat.review-table-access, feat.review-table-screen, feat.review-table-documents, feat.review-table-columns, feat.review-table-reading, feat.review-table-review, feat.review-table-filters, feat.review-table-comments, feat.review-table-assign, feat.review-table-share-and-export, feat.review-table-templates, feat.review-table-lifecycle, feat.review-table-chat, feat.review-table-chat-changes, feat.review-table-chat-answers]
ask: How thorough should the Review tables run be? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action), for the seventeen Review tables features.
options: [full for all seventeen; full for the table, reading, review and chat flows, medium for the rest; medium for all seventeen]
recommended: full for all seventeen
default_if_no_answer: full for all seventeen, and every depth stays open
door: two-way
level: main
who: [product]
status: answered
answer: the first option — pm:request-2026-11-30-review-tables.md "Full book run (Recommended)", confirmed at the plan check, pm:request-2026-11-30-review-tables.md "Keep all in part-10". Hitansh Chandra, for the PM team. dec.2026-11-30.review-tables-depth carries it
```
