---
who: Apoorva Ankit
date: 2026-10-30
kind: spec
part: part-4-requests
source: given in chat as "the complete spec of requests", superseding the earlier walkthroughs
---

# Clavia Intake — Product Requirements

> **How to read this file.** This is the PM's text as given, in full and unedited, so a rule may
> quote it by line. It arrived on 2026-10-30 and is the **complete** spec for Requests, replacing
> `request-2026-10-28.md` as the reference for Intake. `request-2026-10-29-chat.md` still stands for
> Chat: the PM said the concepts of chat remain the same.
>
> **Two warnings before anything is written from this file.**
>
> 1. **"Works today" in this spec does not mean what `status: today` means in the book.** Several
>    items marked "Works today" cannot be true of the shipped `legal_*` layer — withdrawing a
>    pending approval, Send disabled until approved — because no approval concept exists in those
>    objects or automations at all. The spec's "today" appears to mean *the prototype*; the book's
>    `today` means the deployed `Legal Intake | …` automations. Put to the senior lead as question 1.
> 2. **This spec contradicts eight answers already recorded in `../pm/answers.md`.** The PM has
>    ruled that the senior lead's answers override hers where they differ and are final. Until he
>    replies, **do not rewrite a rule on the strength of this file alone** where it touches: delete
>    being permanent, documents being shared, one message becoming one request, which due date wins,
>    whether a requester may see a comment, retention, routing rules, or the template library.

Intake is where every legal request starts. It gets routed, approved, signed and closed from here. This PRD has two parts. Part 1 covers the Intake flow we're building now, running on a fixed set of Settings (see section 3). Part 2 is the full spec for Settings, which we build next. Because the flow reads everything from Settings, Part 2 plugs in without us having to touch Intake again.

## 1. Overview

We want Intake to replace email and chat as the way the business asks Legal for help. One ask becomes one request, it goes to the right lawyer, and its documents, approvals and signatures all live in one place.

### The problem

Today requests come in over email, Slack and in passing. Legal has no view of its queue, requesters can't see where things are, approvals happen in side threads, and signed contracts lose their history. Nobody can answer "where is my contract?" without asking someone.

### Goals

- Every legal ask becomes a request with an owner, a due date and a visible status within a minute of being submitted.
- Routing, approvals and signing follow rules an admin sets up in Settings, not whatever someone remembers.
- Requesters can follow their own requests without having to message Legal.
- Nothing irreversible (sending for signature, cancelling, deleting) can happen while something else on the same request is still pending.
- Every action shows up in the request's Activity, with who did it and when.

### Not in this release

- Matter management and billing.
- Negotiating outside Clavia's document view. Redlines that arrive by email get uploaded as new versions.
- Any workflow builder beyond routing, approval and signing rules.

### How we'll measure it

| Metric | Target | Where it comes from |
|---|---|---|
| Requests with an assignee within a minute of submitting | 95% or more | Activity: submitted to assigned |
| Median time to Legal's first response | Under 1 business day | Activity: submitted to first Legal action |
| Approvals answered by their due date | 85% or more | Approval due date vs decision date |
| Requests sent for signature with an approval still open | 0 | The send check |
| "Where is it?" messages from requesters to Legal | Down 50% from today | Support survey |

## 2. Roles

There are six roles on a request. One person can hold more than one (a lawyer can also be an approver, for example), and what someone can do depends on their role on that particular request, not their job title.

| Role | Who it is | What they see | What they can do |
|---|---|---|---|
| Requester | Anyone in the business who submits a request | Their own requests in a simpler view: status, next step, documents shared with them, messages | Submit, add detail and files, answer questions, withdraw before work starts |
| Legal assignee | The lawyer the request is routed to | Every request, with the full request page | Change the stage, edit documents, upload versions, compare, ask for approval, send for signature, reassign, cancel, close |
| Legal team member | Anyone in Legal who isn't the assignee | Every request, with the full request page | Comment, take over (this is logged), cover as a backup |
| Approver | A person or team named in an approval rule | The request, plus the document and version they're asked to approve | Approve, reject or ask for changes, with a note; delegate where that's allowed |
| Signer | Our signatory (from the Signing rules) or someone at the counterparty | Only the documents in their envelope | Sign or decline |
| Admin | Legal ops | Settings | Set up request types, fields, routing, approval and signing rules, members and teams |

There's also a virtual signer, Clavia, which can sign for our side when a Signing rule says "Clavia signs by itself" (standard NDAs on our paper, for example). Clavia never approves anything.

# Part 1: The Intake flow (building now)

## 3. Settings baseline for Part 1

For Part 1 we ship the whole Intake flow with Settings fixed in one configuration. Every routing rule is off, every approval rule is off, and every signing rule is off, so the fallback rule (Everything else) handles signing through DocuSign. Intake still reads each of these from Settings rather than hard-coding them. That's deliberate: when we turn rules on in Part 2, behaviour changes without any change to the flow.

| Settings page | How it's set in Part 1 | What that means for the flow |
|---|---|---|
| Routing rules | All rules off. Only Everything else applies: assign to no one, handled by a lawyer, due in 3 working days | Every new request comes in unassigned, due in 3 working days, and Legal assigns it by hand (see 6) |
| Approvals | All rules off. Everything else means no OK is needed | We never ask for approval, so every version can go straight to signing. The My Approvals view, the Approval filter and the Approval pill are hidden |
| Signing | All rules off. Everything else uses our default signer(s) and signs with DocuSign | Every envelope goes through DocuSign (see 11). Our side is signed by the Everything else signer(s), after the counterparty |
| Types and fields | Default types and fields | These drive the form, the Details tab and the request types (see 5) |
| Members and teams | Admin, Lawyer and Member teams | These fill the Assign to and signer pickers |
| General | Notifications on, sent in Clavia and by email | The bell and email (see 12) |
| Connectors | DocuSign connected (required). SharePoint Word or Google Docs connected (optional) | Signing (see 11) and Open in Word (see 9.9) |

Requirements for the baseline:

- **BL-1.** Intake makes routing, approval and signing decisions only through the Settings rules, even when they're all off. No code path should assume the baseline.
- **BL-2.** In Part 1 nobody can send for signature until DocuSign is connected. The Send dialog says "Connect DocuSign in Settings › Signing to send", and admins get a Connect button.
- **BL-3.** Admins can see the baseline on the Settings pages in read-only form, with a note that rules switch on in a later release.

## 4. Request lifecycle

Every request has a status and a path. The status is what's happening right now and shows up everywhere. The path is the set of stages for that kind of work, and we pick it from the request type. Legal moves the status by hand, but once anything has gone out for signature, the documents drive it automatically.

### 4.1 Statuses

| Status | Meaning | Closed? |
|---|---|---|
| New | Submitted, nobody has started on it | No |
| Drafting | Legal is drafting or reviewing | No |
| Negotiation | Versions are going back and forth with the counterparty | No |
| Waiting | Paused on someone outside Legal (the requester or the counterparty) | No |
| Out for signature | Every relevant document is out for signature | No |
| Signed | Done. On the advice path this reads Answered, and on the notice path it reads Sent | Yes |
| Cancelled | Stopped, nothing more will happen | Yes |

### 4.2 Paths

| Path | When we use it | Stages |
|---|---|---|
| Draft | The default | Intake, Drafting, Negotiation, Signing, Signed |
| Review | Type is Contract review, or it's their paper, or the counterparty already has a contract under review | Intake, Review, Negotiation, Signing, Signed |
| Advice | Type is Advice | Intake, Research, Answered |
| Notice | Type is Termination | Intake, Drafting, Notice Sent |
| Sign | Type is Signature | Intake, Signing, Signed |

The advice path never offers Negotiation or Out for signature, and the notice path never offers Negotiation.

### 4.3 What moves a request

| From | To | What triggers it | Checks |
|---|---|---|---|
| (none) | New | Submitted through the form, the AI chat or a channel | The form needs a title and at least one document or template |
| New | Drafting | Legal picks the status or starts work | None |
| Any open status | Waiting | Legal picks Waiting, or messages the requester with a question | None |
| Waiting | Back to the previous status | The requester answers from their view | None |
| Any open status | Negotiation | An envelope is declined or voided, or a version from their side comes in | None |
| Any open status | Out for signature | Every relevant document is out for signature | Automatic once an envelope exists |
| Out for signature | Signed | Every relevant document is signed | Automatic |
| Any open status | Signed (by hand) | Legal picks Signed | If documents are still unsigned we ask "Mark as signed?" first (not on the advice path) |
| Any open status | Cancelled | Legal picks Cancelled | The busy check runs: after a confirm, anything out for signature is voided and pending approvals are withdrawn |
| Closed | Any open status | Legal picks a status | LC-1: reopening has to log a reason and re-notify the assignee |

When someone picks Signed or Cancelled, the toast has an Undo button that puts the old status back and removes the log entry.

### 4.4 Status driven by the documents

Once a request has an envelope, its status follows whichever relevant document is furthest behind. Comparisons don't count unless they were actually sent. If everything is signed, the request is Signed. If everything is out, it's Out for signature. Otherwise it's in Negotiation, or stays in Waiting if it was already waiting. Clavia logs each of these moves. A cancelled request never gets moved automatically.

### 4.5 Whose move is it

Every open request shows who it's waiting on:

- The requester, when Legal has asked them something.
- The counterparty, when every round of their changes has been answered and the ball is in their court.
- Legal, in every other case.

This feeds the Waiting on filter and the "Legal needs something from you" box on the requester's view.

### 4.6 Still to build

| ID | What we need | How it works today |
|---|---|---|
| LC-1 | Reopening a closed request asks for a reason and notifies the assignee | Allowed without any prompt |
| LC-2 | Changing the status by hand also moves the stage to match | The status changes but the stage doesn't |
| LC-3 | Show the stage stepper on the request page | Built but not shown |

## 5. Submitting a request

There are three ways in: a form, a conversation with Clavia, or a message in a connected channel. All three create the same kind of record and go through the same routing.

### 5.1 Request types

The types are NDA, Contract review, Drafting, Advice, Termination, Privacy and Signature. The type decides the path (see 4.2) and, through Settings › Fields, which extra details we ask for.

### 5.2 The form (New Request, then Fill in a form)

| Field | Required? | Notes |
|---|---|---|
| Request title | Yes | |
| Documents | Yes, at least one template or one file | Pick one or more live templates, upload their paper (.docx, .doc, .pdf, .rtf, .txt), or both |
| Counterparty name | No | |
| Counterparty address | No | |

Submit stays disabled until the required fields are filled in. **IN-1:** we should say which field is missing next to the button.

We work out the type: no template means Contract review, NDA templates only with no files means NDA, and anything else is Drafting.

The due date defaults to 5 calendar days out at 17:00. **IN-2:** it should use working days and the routing rule's due days (see 15).

On submit we create the request as New and unassigned, run routing, turn each file into a document and each template into a first draft, and tell the requester "{RQ} is submitted".

### 5.3 Submit with AI

The requester just describes what they need. Clavia picks out the type, counterparty, deal, team, urgency, due date ("by Friday", "in 2 weeks") and a title. It looks the counterparty up in the register and the deal up in the CRM. Then it only asks about what's missing, one question at a time, in this order: the file, who it's with, their legal name, the kind of NDA, the purpose, whose paper, the deal, and the due date.

A type is always required. Contract review, Privacy or anything on their paper also needs their file: "Attach {counterparty}'s draft first. It's the one thing legal needs before it can start."

Defaults: due in 5 days (1 day if urgent), team Sales.

Self-serve NDAs: if it's a mutual NDA on our paper, the counterparty is already in the register, there are no files, and the routing rule lets Clavia finish, we draft it from the template and send it for signature straight away. The request is marked as resolved by Clavia.

### 5.4 Channels

Requests can come in from Slack, Microsoft Teams, Outlook, Gmail, Jira, ServiceNow or Salesforce. We keep the channel and where it came from (#legal-help, for example) as the Source, and routing rules can use it. The requester gets an acknowledgement with a link to follow the request.

**IN-3:** if one message asks for two things, split it into two linked requests and route each one separately.

**IN-4:** respect the toggles in Settings › Intake channel (acknowledge, split, ask for missing details, send updates).

### 5.5 Validation and duplicates

| Case | What happens |
|---|---|
| Title but no document | The form keeps Submit disabled. The AI asks for the file or a template |
| File type we don't support | Kept as a file with no preview. It's still a document |
| File we can't read | Kept as a file with no preview. The requester isn't blocked |
| Same counterparty and type submitted twice within 7 days | IN-5: warn them that RQ-x looks the same and offer to add to it instead |
| Counterparty not in the register | Accepted, and flagged as new so Legal can check the entity |

## 6. Assignment

With every routing rule off (see 3), each new request comes in unassigned and Legal assigns it by hand. Routing rules are covered in section 15. They switch on later and don't change anything about this flow.

### 6.1 With routing rules off

- Clavia applies Everything else: no assignee, handled by a lawyer, due in 3 working days at 17:00, unless the requester asked for something sooner.
- It logs "left this unassigned: no routing rule is on", and the request appears in the Unassigned view.
- Legal picks it up with Assign to me, or assigns someone else, from the list or the Details tab. The new assignee gets notified.
- **AS-1:** send the Legal team a daily nudge about anything that's been unassigned for more than one working day.

### 6.2 Reassigning

- From the list (the Assigned to cell) or Details › Assignee, pick a person or choose Remove assignee. The list offers Undo.
- **RT-2:** every reassignment should be logged and should notify the new assignee, including changes made from the list cell. Today only Details logs it.
- Removing the assignee from the Deal Team also clears the assignee, and that's logged too.

## 7. The Intake list

The list opens on Open requests, newest first. Legal can slice it, act on requests and export them without opening each one.

### 7.1 Views

| View | What it shows | When it's empty |
|---|---|---|
| Open (default) | Everything that isn't Signed or Cancelled | "Nothing under Open." |
| Unassigned | Open requests with no assignee that Clavia hasn't resolved | "Every open request has someone on it." |
| Assigned to Me | Open requests assigned to me | "No open requests are assigned to you." |
| My Approvals (pinned button) | Versions waiting on me at their current level | "Nothing is waiting on your approval." |
| Following | Open requests I follow but don't own | (no message) |
| All | Everything | "No open requests. Everything the business asked for is done." |

### 7.2 Columns

The columns are Request #, Request, Status, Assigned to, Submitted by, Created on and Due date.

- Status is a button that opens the status menu (see 4.3). While a request is partly signed it adds "{n}/{m} signed", and while any document is waiting for approval it adds an Approval pill.
- Assigned to is a picker (you first, a tick next to whoever has it now, and Remove assignee), with Undo.
- Due date reads Today, Tomorrow, Yesterday or a date. It turns red once it's past and the request is open, and amber when it's due within a day.
- On narrow screens we hide the least important columns first.

### 7.3 Filters, search and sorting

| Filter | Values |
|---|---|
| Type | The request types |
| Assigned to | Unassigned, You, then each person |
| Submitted by | People |
| Source | The channel, or Manual |
| Status | The statuses for the request's path |
| Approval | Waiting for approval, Approved, No approval |
| Due | Overdue, Today, This week, Next week, Later, or a date range |
| Waiting on | Legal, Requester, Counterparty |

Picking several values in one filter matches any of them, and different filters combine. Search looks at the number, title, deal, counterparty, type, team, submitter and assignee. Clicking a column header sorts by it, and clicking again reverses it. **LS-1:** sort Status in pipeline order (New, Drafting, Negotiation, Waiting, Out for signature, Signed, Cancelled). Right now the statuses in the middle all sort as equal.

When nothing comes back we say why: "Nothing matches “{search}”." or "Nothing matches the {n} filters on. Clear them to see more."

### 7.4 Bulk actions

Ticking rows brings up a bar with the count and four actions.

| Action | What it does | Skips | Undo? |
|---|---|---|---|
| Assign to | Sets the assignee and logs it on each request | Rows that already have that person | Yes |
| Change status | Only offers statuses every selected request can take. Cancelling with anything busy asks "Void and cancel" first. Marking Signed with unsigned documents asks "Mark as done" first | Rows already in that status | No |
| Export | A CSV of the selected rows | (none) | (n/a) |
| Delete | Confirms first. Busy rows have their signing voided and approvals withdrawn before they go | (none) | Yes |

### 7.5 Export

The export button downloads "Intake {date}.csv" with these columns: Request #, Request, Type, Counterparty, Status, Approval, Assigned to, Submitted by, Created on, Due date, Source. If rows are ticked it exports those; otherwise it exports exactly what's on screen with the current view, filters, search and sort. Afterwards it says "Exported {n} rows".

### 7.6 Row menu

Each row has Open and Delete. Delete goes through the busy check and then shows a toast with Undo.

## 8. The request page

The request page is split in two: the request itself on the left (header, tabs and the Ask box) and the open document on the right (see 9). Legal can read and act without leaving the page.

### 8.1 Header

A breadcrumb (Intake / {RQ}), an editable title and the status button (see 4.3).

While the request is Out for signature, there's a Select docs for signature button.

The More menu has Message {requester} (hidden if you are the requester), Open Requester View, Copy Link and Delete Request. Delete runs the busy check; otherwise it confirms with "its documents and its history are deleted. {requester} is not told."

### 8.2 Tabs

| Tab | What's on it |
|---|---|
| Overview | The AI summary (what's being asked, timing, signing, negotiation, what's needed, the last word), the 3 most recent documents and the 5 most recent activity entries |
| Documents | Every document, with its status icon, open comment count and More menu (see 9) |
| Comments | Only shown when the documents have comments. Filters for Open, Replied and Resolved |
| Details | Request (type, status, priority, due date, assignee, submitter, submitted on), Counterparty (name, company type, where it's registered and its registered office, company number, governing law, contacts), Deal (name, value, stage, expected close, owner), the {Type} details from Settings › Fields with required hints, and Paper (starts from, template, playbook review, documents) |
| Deal Team | Our people on the deal, signer tags, adding a stakeholder, and removing people (removing the assignee also unassigns the request) |
| Activity | Every event, newest first and grouped by day, with a box for notes, attachments and @mentions |

If a field is empty and can't be edited, we leave it out rather than showing a dash. Every edit in Details is logged, for example "changed the type to…" or "moved the due date to…".

### 8.3 Activity and messages

Activity records submission, assignment (including which routing rule did it), status changes, versions, approvals, signing, emails and notes, each with who and when.

Notes typed into the Activity box are internal. Messages to the requester go through Message {requester} in the More menu, and a message that ends in a question marks the request as waiting on the requester.

**RP-1:** show the Reply / Internal note switch in that box, so a reply can go to the requester from the same place.

### 8.4 Ask about {RQ}

There's a box at the bottom of the page (hidden on the Activity and Comments tabs) that opens a conversation with Clavia about the request. It starts from the summary and offers suggestions like "Draft a reply to {requester}". The question gets logged.

### 8.5 The requester's view

This is a separate, simpler page for the person who asked.

- It shows the number, the sent and due dates, the title, who has it ("{assignee} has this" or "Waiting to be picked up by legal"), whose move it is, and a step path for the request's path. A cancelled request shows "Legal has cancelled this request."
- There's a signing line, or "Legal is getting an internal OK…" while an approval is pending. We don't name the approvers.
- Documents are listed, with chips only when they're out for signature, signed or in approval. If there are none, it says "Nothing shared yet…".
- Messages are just the original request and replies, never internal notes, rules or events.
- When it's the requester's move, a "Legal needs something from you" box appears. Send Answer stays disabled until they type something, and sending hands the request back to Legal.
- **RP-2:** the requester has to be signed in as themselves to see this view. Today anyone with the link can open it.

### 8.6 Overview tab: the AI summary and recent documents

The Overview opens with an AI Summary box, expanded by default. Folding it only lasts while you stay on that request. For a request that hasn't been read yet, the box shows "Reading the request…" for a moment before the summary appears.

The summary has a one-line intro and up to four points under it.

The intro reads like "{Requester} in {team} needs {what} with {counterparty} for the {deal} deal." The "what" comes from the type: an NDA, a contract reviewed, an agreement drafted, an answer to a question, an agreement ended, privacy terms agreed, or an agreement signed. Any part we don't know is left out.

The points are picked from this list, in this order of importance, and we show at most four:

| Point | When it appears | What it says |
|---|---|---|
| Question | Advice requests that have a question | The requester's question, cut at 160 characters |
| Timing | Always | "Due in 3 days", "Due today", "Was due 2 days ago" or "Done", plus who has it ("You have it", "{name} has it" or "Nobody on legal has picked it up yet") |
| Signing | Once anything has gone out for signature | What's out, who has signed, who it's waiting on, and what's left |
| Negotiation | Documents that aren't out for signature but have a round of changes | Per document: "with {counterparty}", "has {n} points to answer" or "is ready to send back" |
| Needed | The first pass found something missing from the requester | "From {first name}: {what's missing}" |
| Last word | There's at least one reply or note | The most recent one, as "{name}: “{text}”", cut at 120 characters |
| Latest | There's a document (or, for non-advice requests, that none has come in yet) | The newest document and version, who it's from and when, and how many documents there are in total |
| Review | Clavia's first pass flagged something | The first pass summary |

The four we keep are the highest in that order, but we show them in the order above so the box always reads the same way.

Under the summary, Recent Documents shows the 3 documents whose latest version is newest, each with its status icon (see 9.10), and a View all link to the Documents tab. While a comparison is being made it shows as a placeholder row at the top. Under that, Recent Activity shows the last 5 entries, with View all going to the Activity tab.

### 8.7 Documents tab

The Documents tab lists every document on the request. Each row shows the file type, a short name (without the counterparty's name repeated at the front), when it last changed, its open comment count and its status icon. Clicking a row opens it on the right.

**Adding a document.** Add a document at the bottom of the list (also in the upload menu in the document bar) opens the same picker as the New Request form. You can pick one or more live templates, upload files, or both. A template becomes a first draft made by Clavia, filled in with what the request already knows and with blanks marked for what's missing. A file becomes a document with an "Uploaded" first version. We confirm "{doc} added" or "{n} documents added" and log it. You can also drag a file onto the list (see 9.2).

**Renaming a version.** The document's More menu has Rename, which opens a small dialog with the version's name. Saving shows "v{n} renamed". Names are what show in the version switcher and the Activity, for example "Our revision" or "Ironclad's markup".

**The version switcher.** In the document bar, next to the document name, there's a version button ("v3"). It opens a list of every version, newest first, each with its name, who made it and when. The version that was sent for signature is marked with a pen. The list ends with Upload a New Version and Compare. Picking an older version shows it read only, with a banner ("You are looking at v{n}, {name}") and a link back to the latest. The document name itself is also a switcher, listing every document on the request with its version count, signing state and an Add another document option.

**Comparing versions.** Compare opens a dialog where you pick an old and a new side. Each side can be any document and any version, and you can upload a file from inside the picker. You also have to choose where the result goes: a new document called "{doc} — vA vs vB", or a new version of the same document (only when both sides are the same document). While it runs, the dialog shows the steps, and then the result opens in the right-hand pane.

How the redline is worked out:

- Both versions are turned into plain paragraphs. Tracked deletions already in a version are treated as accepted, and our own highlights are dropped.
- Paragraphs are matched across the two versions first. We compare them in a normalised form (lower case, punctuation ignored), so a clause that didn't change is matched to itself even if it moved.
- Paragraphs that didn't match are paired up in order and compared word by word. A changed number shows as one changed number, not a rewritten clause.
- Extra paragraphs on the old side show as fully struck through, and extra ones on the new side as fully inserted.
- When a phrase is replaced, we show the old phrase struck through and then the new one, rather than the words interleaved ("thirty (30)" then "forty-five (45)"). Very long paragraphs that are too expensive to compare word by word show as one whole replacement.
- Each run of struck and new words counts as one change, and changes are numbered so you can step through them.

How it's shown in the right pane: deleted words in red with a strike-through, inserted words in green and underlined. The top of the view has the count ("{n} changes found"), next and previous buttons to step through changes, and a clause-by-clause summary (for each clause, how many changes and the first one) before the full text with every change marked. The redline is read only. If one side is a PDF we can't read as text, the dialog says so. If there are no differences we still keep it, with "No changes between them, kept for reference".

**Sending for signature from here.** The More menu on each document has Send for Signature, which opens the Send dialog (see 10.2) with that document selected. What can and can't be sent:

| Scenario | What happens |
|---|---|
| One document, latest version, nothing pending | It goes as one envelope |
| Several documents picked together | They go together as one envelope, unless their Signing rules give different signers or services, in which case they're split and the dialog says how many envelopes |
| A document already out for signature or signed | Not offered. Its row has no Send option |
| A comparison | Never sent. If a redline was saved as the latest version, the version before it is what gets sent |
| A version that needs approval (Part 2) | Send is disabled for that row until it's approved |
| Their paper as a PDF | Can be sent as it is |
| Open comments or unanswered points | Warning first, then Send anyway |
| No email for the counterparty signer | Blocked until an email is added |
| Clavia signs by itself | Only the counterparty signs |
| A previous envelope was declined or voided | The document is back to Draft and can be sent again as a new envelope |
| DocuSign not connected (Part 1) | Blocked with "Connect DocuSign in Settings › Signing to send" |

The same menu also has Remind Signers and Void and Edit while an envelope is live, Download (or Download Signed Copy once signed), Open in Word, Compare, Upload a New Version, Rename and Delete Document.

### 8.8 Comments tab

The Comments tab only appears once there are comments on any document. It's a list of comment cards, each showing the quoted text, the person who wrote it, replies, who it's assigned to and its status.

- **Which document:** a switcher at the top lets you look at one document's comments or at All documents. Each option shows how many open comments it has. Picking a single document also opens it on the right, so clicking a comment scrolls to its text.
- **Status:** Open, Replied and Resolved. There's a status filter (All statuses, Open, Replied, Resolved) with counts, and a small bar showing the split. Replying moves a comment to Replied, and resolving moves it to Resolved.
- **Person:** a person filter (All assignees by default) lets you pick one or more people, including "Not assigned". It searches as you type and shows a count for each person. With people picked, their faces show on the button.
- **Search:** a search box filters comments by their text.
- **Adding:** select words in the document and choose Comment, or use + Comment for a comment on the whole document. You can @mention someone and assign it. Reassigning shows a toast with Undo.

Comments sync both ways with Word on SharePoint and Google Docs. The full rules and edge cases are in 9.9: comments, replies, mentions, assignments, resolving and deleting all show on both sides within a minute, and comments from people outside Clavia are marked External.

### 8.9 Details tab

The Details tab is built from Settings, not hard-coded.

- The fixed sections (Request, Counterparty, Deal, Paper) always show.
- The "{Type} details" section shows the fields that Settings › Types defines for this request's contract type. We work the type out from the request's own contract type first, then the document's name, then the request type, then the wording of the request.
- Each field uses the kind set in Settings (text, number, amount, date, pick from a list, person, yes or no) to decide its editor. Required fields are marked "(required)".
- Values come from three places: what the requester gave at intake, what Clavia read from the contract (only filled in automatically above the confidence threshold set for that field), and what a person typed. Something a person entered or checked is never overwritten by Clavia.
- Shared fields (the ones every contract type has) show for every contract type.
- If an admin adds, removes or changes a field in Settings, the tab picks it up the next time it's opened. Values already filled in are kept even if the field is removed.
- Every edit is logged in Activity.
- **DE-1:** if we can't work out the type, show only the shared fields and prompt Legal to set the type.

### 8.10 Deal Team tab

The Deal Team is our people on the deal. Counterparty contacts live under Details › Counterparty instead.

- The list shows the assignee and everyone on our side who's been added, each with a Signer tag if they're signing in a live envelope.
- Add a stakeholder opens a people picker. It lists Legal members and people in the business who aren't already on the team. Picking someone adds them with their role and email and logs "added {name} to the deal team".
- Each person's More menu has Remove. Removing the assignee also unassigns the request and logs "removed {name} as assignee".
- Where people come from: Settings › Members for Clavia users. **DT-2:** also pull the deal owner and deal team from the CRM (Salesforce) when the request is linked to a deal, so they don't have to be added by hand.
- **DT-3:** Deal Team members should be able to see the request and get notified about it, even if they aren't the requester or in Legal.

### 8.11 Activity tab

Activity is the full history of the request, newest first and grouped by day. Each entry has who did it, when, an icon for the kind of event, and links where they help (a document version, a routing rule, a linked request).

What goes into Activity:

| Area | Events |
|---|---|
| Intake | Submitted (with the channel), the acknowledgement sent to the requester, split into linked requests, questions Clavia asked |
| Ownership | Assigned or unassigned (and which routing rule did it), reassigned, people added to or removed from the Deal Team |
| Request details | Status moves (by a person or automatic), type, priority and due date changes, field edits |
| Documents | Attached, uploaded, added from a template, edited in place, renamed, compared, deleted, edited in Word or Google Docs |
| Negotiation | A round of their changes opened, points answered, sign-off asked, our response created, emailed to the counterparty |
| Approvals (Part 2) | Asked, next in line, approved, changes asked, reminded, reassigned, cancelled, withdrawn, replaced by a newer version |
| Signing | Sent for signature, signed (by each signer), reminded, signer changed, declined (with reason), voided, resent, signed copy saved |
| Conversation | Messages to and from the requester, internal notes with @mentions and attachments, comments added on documents, questions asked to Clavia |

The box at the bottom adds internal notes, with @mentions and attachments (a file, or one of this request's documents). Obligations read from signed copies are not logged here; they go to the Obligations page.

**AC-1:** add a filter on the Activity tab by kind of event (for example only Signing, or only Conversation).

## 9. Documents and versions

A request can hold any number of documents, and each document keeps an ordered list of versions. Only the latest version that isn't a comparison can be approved, emailed or sent for signature.

### 9.1 Where documents come from

| Source | Becomes | First version is called | Approval asked automatically? |
|---|---|---|---|
| A file attached when submitting | One document per file | Uploaded | No |
| A template picked when submitting or through Add document | One document per template, with blanks marked as [Field] | First draft (by Clavia) | Yes, if a rule fits |
| A linked contract review | Our draft plus their redline | Our draft, and {Counterparty}'s redline | No |
| A file added through Add document | A new document | Uploaded | No |

We support .docx (shown as HTML and editable), .pdf (shown in a viewer, read only) and .txt, .md and .rtf (shown as paragraphs). Anything else is kept as a file with the message "There is no preview for this kind of file. Download it to read it."

### 9.2 New version or new document

Upload a New Version asks for a version name ("Our revision" by default) and an optional comment, then adds the next version.

If the file name looks like it came from the other side (it contains the counterparty's first word, or "comments", "markup" or "redline"), the name defaults to "{Counterparty}'s markup". Clavia then compares it with our last version and opens a round of their changes to answer.

Drag and drop works too. Dropping onto a document row adds a version of that document, and dropping anywhere else adds a new document. If several files are dropped at once we take the first one and ask for the rest one at a time.

Rename version and Delete document are in the document's More menu. Deleting removes every version, and it goes through the busy check (see 13) if anything is pending.

### 9.3 Editing in place

- Only the latest version can be edited, and only if it's a Word or text document, isn't a comparison and isn't locked.
- Edits save into the same version after 0.7 seconds without typing, and we log "edited v{n} of {doc}" once per session.
- Older versions open read only, with a banner saying "You are looking at v{n}, {name}" and a link back to the latest.

### 9.4 Locks

A document is locked while it's out for signature (including when it's partly signed) and permanently once it's signed. Locked means no editing, no new versions, no Ask for approval and no Send. If someone tries to upload to a locked document:

- If it's signed, we say "{doc} is signed. Add a new document instead."
- If it's out for signature, we say "Signers sign exactly v{n}. To change it, void the signature request first" and offer Void and edit.
- A pending approval does not lock the document (see 16.9, edge case E-14).

### 9.5 Compare

- Pick any two document and version pairs (old and new), or upload a file from the picker. If the request has fewer than two versions we say "Upload another version or document to compare."
- The user has to choose where the redline goes: a new document ("{doc} — vA vs vB") or a new version of the same document (only when both sides are the same document).
- If one side is a PDF we can't read as text, we can't compare it, and we say so.
- Comparisons are read only, never ask for approval, and are never what gets sent for signature or emailed, even if they were saved as the latest version.

### 9.6 Rounds of their changes

- Each changed paragraph becomes a point under its clause heading. Each point gets an answer: accept, keep ours, counter (with text) or ask a named person to sign off.
- Create our response stays disabled until every point has an answer ("Answer the {n} open points first"). It creates the next version, "Our response", with their accepted changes applied and ours shown as tracked changes.
- If a sign-off is still pending, we ask for confirmation before creating the response.
- Once the document is out for signature or signed, the answers in the round are locked.

### 9.7 Comments

- Selecting text shows a Comment button. A comment keeps the quoted text (up to 400 characters), can @mention someone and be assigned to a person, and also appears in the Word file.
- The comments panel filters by Open, Replied and Resolved. Each document row shows its open comment count, and open comments trigger the warning before sending (see 10.2).

### 9.8 Getting a document out

- Download and Open in Word give the original file if there is one, otherwise a Word copy built from the text. Editing in Word or Google Docs is covered in 9.9.
- Email with Outlook fills in the counterparty contacts as recipients. Clavia drafts the subject, the body and a short summary of what changed for them (from the round or the version note), and the user reviews it before it opens as a draft. We log "emailed v{n} of {doc} to …".

### 9.9 Open in Word with SharePoint or Google

Open in Word opens the latest version for editing in whichever editor the workspace has connected: Microsoft Word on SharePoint/OneDrive, or Google Docs on Google Drive. Edits and comments come back into Clavia without anyone having to upload a file.

| | SharePoint Word | Google Docs |
|---|---|---|
| Connected in | Settings › Connectors (Microsoft 365, admin consent) | Settings › Connectors (Google Workspace, admin consent) |
| Where the file lives | A Clavia folder on the workspace's SharePoint site, one folder per request | A Clavia shared drive, one folder per request |
| Opens as | A .docx in Word for the web, or in the desktop app through "Open in Desktop App" | A Google Doc converted from the .docx, exported back to .docx when it's sent or downloaded |
| Who can open it | The request's Deal Team and Legal, using their own Microsoft account | Same, using their own Google account |
| Tracked changes | Word's tracked changes are kept as they are | Suggestions are turned into tracked changes on export |

How it should work:

- The workspace picks a default editor in Settings › Connectors. If both are connected, people can pick the other one from the More menu (Open in Google Docs or Open in Word).
- The first time, we create the file in the editor. After that we reuse it, and the document row shows "Editing in Word since {time} by {names}".
- When editing stops (the file is closed, or there's been no change for 10 minutes), Clavia saves the result as a new version called "Edited in Word" or "Edited in Google Docs", with the editors' names. Approvals and comparisons then work the same as for an upload (see 16.6: a new version replaces a pending approval).
- A locked document (out for signature or signed) opens read only, and the menu reads "Open in Word (read only)".
- If no editor is connected, Open in Word downloads a .docx instead, as it does today.

Comments sync both ways. A comment is the same thread in Clavia and in the editor, and whichever side it's written on, the other side shows it within a minute.

| Happens in | Shows up in |
|---|---|
| A comment added in Clavia on selected text | A Word or Google comment on the same text, by the same person |
| A comment added in Word or Google Docs | Clavia's comments panel, anchored to the same text and tagged "in Word" or "in Google Docs" |
| A reply on either side | The same thread on the other side |
| An @mention on either side | A Clavia notification (Mentions tab) plus the editor's own mention email |
| Assigned to someone (Clavia) or made a task (Google) | Assigned to the same person on both sides |
| Resolved on either side | Resolved on both, and Clavia's Open, Replied and Resolved counts update |
| A comment deleted | Deleted on both sides, and logged in Clavia's Activity |

Edge cases:

| Case | What happens |
|---|---|
| The commented text is deleted in the editor | The comment stays, marked "text removed", and quotes what it was on |
| The same thread is edited on both sides at once | Both replies are kept in time order, nothing is overwritten |
| The commenter has no Clavia account (say, the counterparty in a shared Google Doc) | Shown with their name and email and marked External. They never see internal Clavia notes |
| The connector token expires | Sync pauses and the document row shows "Not syncing, reconnect". Comments made in the meantime sync once it's reconnected |
| A new version is uploaded in Clavia while the file is open in the editor | The editor's file is replaced next time it's opened. Open comments carry over to the new version wherever their text still exists |
| Open comments when sending for signature | Comments from both sides count towards the "Some of this is still open" warning (see 10.2) |

Requirements: **WD-1** SharePoint editing and sync, **WD-2** Google Docs editing and sync, **WD-3** two-way comment sync as described above. Today Open in Word just downloads a Word copy, and comments only exist in Clavia.

### 9.10 Document status

Every document has one status at a time, worked out from its latest sendable version, its approval and its most recent envelope. Nobody sets it by hand. It's what drives the locks in 9.4, the Send check in 10.2, and the request's own status in 4.4.

| Status | When a document is in it | What the tooltip adds | Locked? |
|---|---|---|---|
| Draft | Anything not covered below, including after a decline or a void | "changes asked by {name}" if an approver asked for changes | No |
| Waiting for approval | The latest version has an approval chain that's still pending | "waiting on X and Y" (or "X or Y" for an any-of level) | No |
| Approved | Every level of the chain has approved the latest version | The version number, for example "v3" | No |
| Out for signature | Its most recent envelope is out, partly signed or expired | "{n} of {m} signed" once anyone has signed | Yes |
| Signed | Its most recent envelope is fully signed | The signed date | Yes, for good |

In Part 1 approvals are off, so documents only ever show Draft, Out for signature and Signed. Waiting for approval and Approved appear once Part 2 turns approval rules on.

Where it shows up:

- In the document bar, next to the version, as a small icon. Hovering shows the status name and detail.
- On each row of the Documents tab, as the same icon. Hovering for a moment (about 160 ms) or clicking opens a status card.
- On the request list, rolled up: the Approval pill appears while any document is waiting for approval, and the status shows "{n}/{m} signed" while the request is partly signed. The Approval filter offers Waiting for approval, Approved and No approval.
- On the requester's view, as chips, but only for Out for signature, Signed and approval states. Draft documents get no chip.
- In lists that show signing history, an envelope that was declined, voided or expired also gets its own chip (Declined, Voided, Expired), even though the document itself is back to Draft or still out.

What the status card offers:

| Status | The card shows | Main action |
|---|---|---|
| Draft | Just the tooltip; there's no card | (none) |
| Waiting for approval | The version, who asked and when, the due date (or Overdue), and each person's state in the chain | Approve or Ask for changes if it's your turn. Otherwise Remind, Reassign or Cancel request |
| Approved | Who approved and when | Send for signature |
| Out for signature | Each signer with Signed {date}, Waiting, Next, Reminded {date} or Not needed | Remind, Change signer, Void (or Sign now if it's you) |
| Signed | Who signed and when | Open signed copy |

How it moves between statuses:

- A new version starts as Draft, then goes to Waiting for approval straight away if an approval rule fits (see 16.4).
- Waiting for approval goes to Approved when the last level approves, or back to Draft if someone asks for changes, the request is withdrawn or a newer version replaces it.
- Draft or Approved goes to Out for signature when it's sent (see 10.2). A version that still needs approval can't be sent.
- Out for signature goes to Signed when everyone has signed, or back to Draft if it's declined or voided.
- Signed is final. Changes after that mean adding a new document.
- Comparisons never get a status of their own unless they were actually sent for signature, and they're left out of the request's roll-up.

**DS-STATUS-1:** show the Draft explanation ("No rule fits: Everything else", see AP-5) in the Draft tooltip once approvals are on, so people can see why nothing was asked.

## 10. Signing

Documents go out for signature in envelopes. One envelope carries one or more document versions to an ordered set of signer levels, with the counterparty signing first and us after. The request's status follows whichever document is furthest behind.

### 10.1 Who signs

- On their side, it's the contact on the request (or the signer from the last envelope). Legal can edit them in the Send dialog. Name and email are both required ("Add a name" / "Add an email address"), and more signers can be added to each level.
- On our side, Settings › Signing decides. The first rule that's on and fits the document wins, and if nothing fits, Everything else applies. In Part 1 every rule is off, so it's always Everything else (see 3). Rules use the same fields and operators as approvals, with Stage of document fixed to "Out for signature".
- Joins work the same way as approvals: then means the next level, and means everyone, or means any one.
- If a rule says "Clavia signs by itself", nobody signs on our side. The dialog says "{company} signs by itself. Only {counterparty} needs to sign."
- Our signers show as locked, with a link to the rule that chose them. To change who signs for us, you change the rule.

### 10.2 Sending

- You can open the Send dialog from the document's More menu, the status card, the Signing tab, or the header button while the request is Out for signature.
- The document you're on is pre-selected at its latest sendable version. You can add others and change their versions. Locked documents aren't offered.
- If documents end up with different signers or services because of their Signing rules, they go as separate envelopes, and the dialog says "Different Signing rules apply, so these go as {n} envelopes."
- Send is disabled if a row has no sendable version, if a version still needs approval (see 16.7), or if a signer is still being edited.
- If any document has open comments or unanswered points from their last round, we warn "Some of this is still open. Signers sign exactly what is sent." and offer Send anyway.
- When it's sent, each document locks, Clavia logs "sent v{n} of {doc} for signature to {signers}", and the request moves to Out for signature once every relevant document is out.

### 10.3 Which service sends it

The rule picks the service: Clavia e-sign, DocuSign or Adobe Acrobat Sign. If the rule doesn't say, we use the default from Signing settings. In Part 1 that's always DocuSign. The prototype currently records signatures inside Clavia, and the real provider integration (sending, a webhook when someone signs, and pulling back the signed PDF) is requirement SG-1, written up for DocuSign in section 11.

### 10.4 Envelope states

| Envelope state | What it means | What the document shows | Locked? |
|---|---|---|---|
| Out | Sent, nobody has signed yet | Out for signature | Yes |
| Partial | At least one person has signed | Out for signature, {n} of {m} signed | Yes |
| Signed | Every required level is done | Signed | Yes, for good |
| Declined | A signer declined | Draft | No |
| Voided | We cancelled it | Draft | No |
| Expired | The link ran out (SG-2) | Out for signature, with Resend | Yes |

In a sequential envelope only the current level can sign. An any-of level is complete after one signature, and the others in it show "Not needed".

### 10.5 Actions on a live envelope

| Action | Who | What happens |
|---|---|---|
| Sign now | The signer, when it's their turn | Their signature is recorded |
| Record their signature | Legal, for someone who signed somewhere else | The signature is recorded with that person and date |
| Remind | Legal | The signer shows "Reminded {date}", and it's logged |
| Change signer | Legal, for someone who hasn't signed | The new signer gets the request, and the old one is told it's moved |
| Record a decline | Legal | The envelope is declined, with an optional reason shown in quotes. The documents unlock and the request goes back to Negotiation |
| Void | Legal | Signers are told it's cancelled, the documents unlock, and any signatures already given stop counting |
| Void and edit | Legal, from the document's More menu | Voids it, then opens the document for editing |
| Resend | Legal, for expired envelopes | Sends it again with a new link |

### 10.6 Once everyone has signed

- Each document gets a new version called Signed copy, made by Clavia, ending with a line like "SIGNED BY {NAME}, {TITLE} ON {DATE} … ENVELOPE {ID}". We don't ask for approval on it.
- When every relevant document on the request is signed, the request moves to Signed.
- Clavia reads the signed copies for obligations. These show up on the Obligations page and in the bell, not on the request.
- The status card offers Open signed copy, and the More menu offers Download signed copy.

### 10.7 Still to build

| ID | What we need | How it works today |
|---|---|---|
| SG-1 | A real provider integration: create the envelope, receive sign and decline events, store the provider's signed PDF | Signatures are recorded by hand |
| SG-2 | Expire unsigned links after the period set in Signing settings, and send reminders on that schedule | Links never expire, reminders are manual |
| SG-3 | Make the counterparty signer levels configurable in the new Settings (they're in the old Intake settings today) | Old page only |
| SG-4 | Enforce the team permission "Send for signature" | Not checked |

## 11. DocuSign integration

DocuSign is one of two external signing services we support (the other is Adobe Acrobat Sign), alongside our own Clavia e-sign. The Send dialog, the envelope card and the statuses in section 10 stay the same whichever service a Signing rule picks. This section covers what's different when the service is DocuSign, which in Part 1 is every time. The connection screens exist in the prototype, but signatures are still recorded by hand (SG-1), so everything below is new work.

### 11.1 Connecting

Settings › Signing › Sign with lists Clavia e-sign (built in and always on), DocuSign and Adobe Acrobat Sign. An admin connects DocuSign in three steps:

1. Connect DocuSign. The dialog explains "Clavia will send contracts through your DocuSign account and save the signed copy back in Repository. You'll need admin access to sign in." and offers Continue to DocuSign.
2. DocuSign's own sign-in page (OAuth), asking for permission to send documents for signing, see who has signed, and download signed documents.
3. DocuSign is connected. The admin chooses what to use DocuSign for (All contracts, Customer contracts and reseller agreements, or Contracts over £250k a year) and who it sends from (the shared legal@ account so replies land in one place, or each person's own DocuSign account). Anything else keeps using Clavia e-sign.

Once it's connected the row shows Active. Its menu has Manage (the connected account, what it's used for, contracts signed this month, and Disconnect) and Disable connection.

| Requirement | Detail |
|---|---|
| DS-1 Store the OAuth grant per workspace | Refresh tokens before they expire, and never show tokens in the UI |
| DS-2 Support "send from each person's own account" | Every sender has to have connected DocuSign. Anyone who hasn't is asked to connect before their first send |
| DS-3 Only admins connect or disconnect | Everyone else sees the row as read only |

### 11.2 Which documents go through DocuSign

A Signing rule's Sign with setting names the service, and the first rule that fits decides (see 10.1). If it names DocuSign and DocuSign isn't connected, the Send dialog says "{rule} sends with DocuSign, which is not connected" and offers Send with Clavia e-sign instead, or Connect DocuSign for admins. Documents that end up with different services always go as separate envelopes.

### 11.3 Sending

- Legal presses Send in Clavia's dialog. Nobody sends anything from inside DocuSign.
- Clavia creates one DocuSign envelope for each Clavia envelope: each document at the chosen version as a PDF, with recipients in Clavia's signing order (counterparty levels first, then ours) and DocuSign's routing order set to the level number. Any-of levels go as a DocuSign signing group.
- Signature and date fields are placed using anchor text in the document ("Signed by", "Signature"). If there's none, Clavia adds a signature page at the end.
- Clavia stores the DocuSign envelope ID on its own envelope and logs "sent v{n} of {doc} for signature with DocuSign to {signers}".
- If sending fails (expired auth, quota, a bad email address), nothing locks. The dialog stays open with DocuSign's reason in plain words and offers Try again or Send with Clavia e-sign instead.

### 11.4 Keeping status in sync

DocuSign Connect (webhook) events update Clavia within a minute, and we poll every 15 minutes to catch anything that was missed.

| DocuSign event | What Clavia does |
|---|---|
| Recipient sent or delivered | The signer shows Waiting, and "Opened {date}" the first time they open it |
| Recipient completed | The signer shows Signed {date}. An any-of level completes and the next level is up |
| Recipient declined | The envelope is Declined with DocuSign's reason, the documents unlock, and the request goes back to Negotiation (see 10.4) |
| Envelope voided in DocuSign | The envelope is Voided in Clavia, noted as "voided in DocuSign by {name}" |
| Envelope expired | The envelope is Expired and Resend is offered |
| Envelope completed | The signed copy is saved (see 11.5) |
| Recipient auto-responded or bounced | The assignee is told "{email} bounced" and Change signer is offered |

Actions in Clavia go back to DocuSign too. Remind triggers DocuSign's resend notification, Change signer corrects the recipient, Void voids the envelope with Clavia's reason, and Resend creates a new envelope from the same documents.

### 11.5 The signed copy

When the envelope completes, Clavia downloads DocuSign's combined signed PDF and the certificate of completion. The PDF becomes the Signed copy version (as a file, not text). The certificate is kept next to it and available from the More menu as Download certificate. Obligations are read from the signed PDF.

### 11.6 Errors and disconnects

| Case | What happens |
|---|---|
| The token expires or is revoked while an envelope is out | Status sync pauses. Admins see "Reconnect DocuSign" in Settings, affected envelopes show a banner, and nothing is lost |
| An admin disconnects DocuSign while envelopes are out | We confirm first: "{n} envelopes are out with DocuSign. They carry on there; Clavia stops seeing updates until you reconnect." |
| The document is changed in DocuSign (correct envelope) | Clavia logs it and marks the envelope "Changed in DocuSign". The signed copy still comes from DocuSign |
| The same completion arrives twice (duplicate webhook) | Ignored, based on the envelope ID |
| Someone signs in DocuSign after we voided in Clavia | Can't happen. Voiding in Clavia voids in DocuSign first, and only then updates Clavia |

## 12. Notifications

People only hear about a request when it needs something from them or something they own has changed. Nobody gets a notification for their own actions. Approval rules are off in Part 1, so the approval rows below only kick in once Part 2 turns them on (see 16).

| Event | Who we tell | Bell tab | What it says |
|---|---|---|---|
| Approval asked | Everyone at the current level | Approvals | "{asker} asked you to approve v{n} of {doc}", with Due or Overdue |
| Approval next in line | The next level | Approvals | The same, marked "next in line" |
| Approved, or changes asked | The asker and the assignee, not the person who decided | Approvals | "{name} approved v{n} of {doc}" or "asked for changes on…" |
| Sign-off asked on a point | The person asked | Approvals | "{name} asked you to sign off…" |
| Assigned to you | The new assignee (whether a person or a routing rule did it) | Requests | "{name} assigned {RQ} to you", plus "by a routing rule" when that applies |
| Requester replied | The assignee | Requests | "{requester} replied on {RQ}" |
| Legal replied | The requester | Requests | "{name} wrote on your request" |
| Mentioned | The person named in a note or reply | Mentions | |
| A comment to you, or a reply to your comment | That person | Mentions | |
| New version uploaded or sent | The assignee | Requests | |
| Signing progress | The assignee and the requester | Signing | Sent, signed by one person, declined, everyone has signed |

The bell sits next to the user's name. It shows how many unread items there are from the last 4 days, and shows nothing when there aren't any. Clicking an item opens the request on the Documents tab at that version, or on Activity for messages and mentions. Read state is per person.

Settings › General has a Notifications switch and a choice of channels (In Clavia, Email, Slack, Microsoft Teams). With In Clavia turned off, the drawer says "Notifications are off".

**NT-1:** actually deliver to Email, Slack and Teams when they're chosen. Only In Clavia works today.
**NT-2:** give approvers with more than 3 items waiting a daily digest instead of one message each.

## 13. Edge cases and scenarios

The principle behind all of these: nothing irreversible happens while something else is still with people, and anything Clavia undoes on someone's behalf gets logged and they get told. "Works today" means the prototype already behaves this way; "To build" means it's a requirement we still need to deliver. Approval edge cases are in 16.9 because approvals are off in Part 1.

### 13.1 Signing

| ID | Scenario | What should happen | Status |
|---|---|---|---|
| E-20 | Sending a version that needs approval | Send is disabled with "{doc} needs approval first", and the row offers Ask for approval | Works today |
| E-21 | Sending with open comments or unanswered points | "Some of this is still open", with Send anyway | Works today |
| E-22 | Documents fit different Signing rules | They're split into separate envelopes, and the dialog says so | Works today |
| E-23 | The Signing rule says Clavia signs by itself | Only the counterparty signs | Works today |
| E-24 | The counterparty signer has no email | Send is blocked: "Add an email address" | Works today |
| E-25 | Uploading a new version while it's out for signature | "Signers sign exactly v{n}. To change it, void the signature request first", with Void and edit | Works today |
| E-26 | Uploading a new version after it's signed | "{doc} is signed. Add a new document instead." | Works today |
| E-27 | The counterparty declines | The envelope is declined with a reason, the documents unlock, the request goes back to Negotiation and the assignee is told | Works today |
| E-28 | We void after one side has signed | The confirm warns that signatures already given won't count, and the documents unlock | Works today |
| E-29 | Changing a signer after others have signed | Only allowed for signers who haven't signed yet, and the old signer is told it's moved | Works today |
| E-30 | The link expires before anyone signs | The envelope shows Expired, Resend is offered and the assignee is told | To build (SG-2) |
| E-31 | The request is cancelled while out for signature | "Void and cancel" confirm, then envelopes are voided and signers told | Works today |
| E-32 | The request is marked Signed by hand with unsigned documents | "Mark as signed?" confirm, naming the documents | Works today |
| E-33 | Some documents signed, others still out | Status stays Out for signature until everything is signed, and the list shows "{n}/{m} signed" | Works today |
| E-34 | Everyone signs | A signed copy is saved as a new version, the request moves to Signed, and obligations are read in the background | Works today |

### 13.2 Requests, routing and the list

| ID | Scenario | What should happen | Status |
|---|---|---|---|
| E-40 | No routing rule fits | Left unassigned, logged as "no routing rule fits it", and shown under Unassigned | Works today |
| E-41 | Take turns with an empty Legal team | Left unassigned and the admin is warned | Unassigned works today, the warning is to build |
| E-42 | A closed request is reopened | A reason is asked for and the assignee is told | To build (LC-1) |
| E-43 | Status set to Signed or Cancelled by mistake | Undo on the toast restores it and removes the log line | Works today |
| E-44 | Bulk status change across different paths | Only statuses every selected request can take are offered | Works today |
| E-45 | Bulk delete that includes busy rows | After one confirm, busy rows have signing voided and approvals withdrawn first | Works today |
| E-46 | The assignee is removed from the Deal Team | The request is unassigned and it's logged | Works today |
| E-47 | The requester answers while Legal is waiting on them | The request goes back to Legal, Waiting on becomes Legal, and the assignee is told | Works today |
| E-48 | A requester opens someone else's request link | Refused unless they're the requester or in Legal | To build (RP-2) |
| E-49 | A duplicate request for the same counterparty and type | Warn them and offer to add to the existing request | To build (IN-5) |
| E-50 | An uploaded file can't be read | Kept as a file with no preview, and the submission isn't blocked | Works today |
| E-51 | Export with filters and a search applied | Exports exactly the rows shown, in that order | Works today |
| E-52 | Deleting from the request page | Confirms, but there's no Undo. We should add a 10-second Undo like the list has | To build |

# Part 2: Settings (full spec, building next)

This part covers every Settings page in full. Each page hooks into the Part 1 flow at a known point (assignment, the approval check, signing), so turning a rule on changes what Intake does without any new Intake code.

## 14. Settings admin flows

Settings is a full page, opened from the menu under the user's name, with the same left-hand menu as the rest of Clavia. Five pages drive Intake: Types, Routing rules, Approvals, Signing and Members. General holds each person's own notifications and backup. Any change applies to what happens next. Requests, approval chains and envelopes that are already in progress carry on as they were.

### 14.1 Page map

| Group | Page | What it controls in Intake | Who can change it |
|---|---|---|---|
| Intake and Workflows | Types (Fields) | Request and contract types, how Clavia spots each one, the fields we collect, which are required at intake, which are read from the contract, and the list columns | Admin |
| Intake and Workflows | Routing rules | Who gets a new request, who handles it, and when it's due (see 15) | Admin |
| Intake and Workflows | Approvals | Who has to OK a document version, in what order, and reminders (see 16) | Admin |
| Intake and Workflows | Signing | Who signs for us, which service sends it, reminders and link expiry (see 10, 11 and 17) | Admin |
| Personal | General | Profile, my backup, notifications on or off and their channels, instructions for Clavia | Everyone, for themselves |
| Personal | Connectors | Apps Clavia can read from (CRM, storage, chat) | Admin |
| Admin | Members | People, their team, and what each team can do | Admin |

### 14.2 Types and fields

The list is split into Contract types (which end in a signed contract) and Requests without a contract (which end in an answer). New type asks which kind it is first, and that can't be changed afterwards.

Each type has a name, a description of how Clavia spots it (in plain words, used to classify requests), and a table of fields. For each field you set its kind, whether it's Required, Optional or Not asked at intake, whether Clavia reads it from the contract after signing, and whether it shows as a column in the table. There's a preview of how the table will look.

Shared fields apply to every contract type. Editing one warns "Shared by every contract type. Changes … apply to all of them."

The field dialog covers the kind, how Clavia finds it, and for contract fields a confidence threshold (80% to 99%) above which Clavia fills it in on its own. Values a person has checked are never overwritten. Fill in older contracts runs the field over contracts that are already signed.

There's also a setting for what happens when Clavia can't tell what kind of request something is: ask the person, or send it to Unassigned.

| Check | What we show |
|---|---|
| A type with no name | The name field is marked and Save is disabled |
| Two fields with the same name (ignoring case) | "{name} already exists" |
| Deleting a type that open requests use | ST-1: confirm first with the count. Open requests keep their values |

### 14.3 The shared rule editor (Routing rules, Approvals, Signing)

All three pages list their rules top to bottom with a fixed Everything else row at the bottom, and they all use the same edit dialog.

New rule asks for a name, conditions (field, operator and value; with several conditions, all of them must fit), people with join chips (then, and, or), and the page's own settings. For Routing that's Assign to, Handled by and Due in. For Approvals it's the reminder. For Signing it's Sign with.

On save we check that it has a name, that there's at least one condition ("Add at least one condition") and at least one person ("Add at least one person"). The people check applies to Approvals and Signing, including Everything else on Signing.

Rules can be dragged to reorder them. The order decides which rule wins (Routing, Signing) or the order of the levels (Approvals).

Each rule has an on/off switch. Turning one off or deleting it shows "Contracts already waiting carry on as they are."

A rule that has never matched a request shows a Never used warning, so admins can spot a condition that can never be true.

| Page | Lead text | Special rows |
|---|---|---|
| Routing rules | Who gets each new request and how fast | Everything else: assign to no one, handled by a lawyer, 3 days |
| Approvals | Rules with a Version changes condition ask for an OK on each document version | Everything else: no OK needed, straight to signing |
| Signing | Who signs for us and which service sends each contract | Everything else: the default signer and service. Plus the Sign with list and How signing works (remind every N days, link stops working after N days) |

### 14.4 Members and teams

The Members tab has search, Invite people (emails plus a team) and each person's team. The approver and Assign to pickers list everyone outside the Member team, and "take turns" draws from Admin and Lawyer.

The Teams tab sets what each team can do:

| Permission | Admin | Lawyer | Approver | Member |
|---|---|---|---|---|
| Raise intake requests | Yes | Yes | Yes | Yes |
| Send for signature | Yes | Yes | No | No |
| Approve contracts | Yes | No | Yes | No |
| Manage playbooks and templates | Yes | Yes | No | No |
| Change settings | Yes | No | No | No |

**ST-2:** when removing a member who's named in rules, in approval chains that are waiting, or as an assignee, list those first and offer to reassign them. Today rules that name a removed person just keep the name.

### 14.5 General (per person)

This covers your profile; My backup, who gets your approvals and requests while your calendar says you're away (see AP-2 and RT-4); Notifications on or off, and Send them to (In Clavia, Email, Slack, Microsoft Teams, see 12); and instructions for Clavia.

### 14.6 How a change reaches requests

| Change | Requests already in progress | New requests |
|---|---|---|
| A routing rule is edited, reordered or turned off | Keep their assignee and due date | Use the new rules |
| An approval rule is edited or turned off | Approval chains already running don't change | The next version uses the new rules |
| A signing rule is edited | Envelopes already out don't change | The next send uses the new rule |
| A field is made required | Not asked again, but shows "(required)" in Details | Asked at intake |
| Notifications are turned off | The bell shows "Notifications are off" straight away | (n/a) |
| DocuSign is disconnected | See 11.6 | Sending falls back to Clavia e-sign |

Settings saves as you go; there's no Save button except inside dialogs. **ST-3:** keep a change log of settings edits (who, what, when) that admins can see.

## 15. Routing rules

When routing rules are on, the first rule that fits a new request decides who gets it, who handles it (Clavia, Clavia first and then a lawyer, or a lawyer) and when it's due. If nothing fits, Everything else applies, which is the Part 1 behaviour described in section 6.

### 15.1 Rules (Settings › Routing)

Each rule has a name, an on/off switch, conditions (the same fields and operators as approvals, minus Version changes), Assign to (a person, "Legal team (take turns)", or no one), Handled by (Clavia, Clavia first, or Lawyer) and Due in, in working days. We check rules from the top down, and the first one that's on and has every condition fitting wins.

| Default rule | Assign to | Handled by | Due (working days) |
|---|---|---|---|
| NDAs on our paper | No one | Clavia | 2 |
| Large deals (customer contracts over £1m) | Grace Coleman | Clavia first | 3 |
| Privacy | Elena Petrova | Clavia first | 3 |
| Order forms | Ana Mehta | Clavia first | 2 |
| Deals in India | Arjun Rao | Clavia first | 3 |
| Deal desk (Salesforce) | Ana Mehta | Clavia first | 2 |
| Marketing questions | Elena Petrova | Lawyer | 4 |
| Employment (off) | Grace Coleman | Lawyer | 5 |
| Everything else | No one | Lawyer | 3 |

### 15.2 Taking turns

"Legal team (take turns)" gives the request to whoever in the Admin or Lawyer teams has the fewest open requests. Ties go to whoever comes first on the Members page. If nobody is in those teams, the request stays unassigned, and we still log which rule applied.

### 15.3 What routing records

- The assignee (unless it's no one), Handled by, the rule name, and Clavia's log line: "assigned this to {name} using the "{rule}" rule" (adding ", taking turns" when that's how it was picked), or "left this unassigned: no routing rule fits it".
- The assignee gets notified (see 12).
- **RT-1:** set the due date from the rule's Due in (working days, at 17:00). Today the request keeps whatever due date the form or chat gave it.

### 15.4 What routing looks at

Type (the Settings contract type, worked out from the documents and wording before falling back to the request type), what they need, Paper (ours or theirs), Counterparty, Counterparty country (worked out from the address), Yearly value (from the deal), Intake channel, Team asking, Mentions, and every value in the request's Fields. A fact Clavia doesn't know never matches.

### 15.5 Edge cases

| Case | What happens |
|---|---|
| Two rules fit | The higher one wins and the lower one isn't looked at |
| A rule names someone who has left (no longer a member) | RT-3: fall back to take turns and warn admins in Settings. The "Never used" warnings already flag rules that never fit |
| The assigned person is away | RT-4: send it to their backup (Settings › General › My backup) |
| Settings hasn't loaded yet | Rules are read from the last saved copy, so routing still works |
| A rule is edited after a request was routed | The request keeps its assignee. Only new requests use the change |

## 16. Approval workflows

Approvals are off in Part 1 (see 3). Once they're on, approval works per document version rather than per request. Every rule in Settings › Approvals that fits a version adds its people to that version's chain, and the version can't be sent for signature until the chain is complete.

> approval to signature · one document version

If an approver asks for changes, the version goes back to Draft, and only a new version starts a new chain. A decline or a void after sending also puts the document back in Draft (see 10.4).

### 16.1 Rules

A rule has a name, an on/off switch, one or more conditions, an ordered list of approvers with joins between them, and a reminder setting.

| Part | Values | Notes |
|---|---|---|
| Condition field | Any field on the Fields page, plus the built-in ones: Intake channel, Type, Stage of request, Stage of document, Paper, Counterparty, Counterparty country, Governing law, Yearly value, Team asking, Version changes | We look for facts on the request first, then the counterparty record, then the document text |
| Operator | is, is not, is more than, is less than, includes, does not include, is before, is after | The list depends on the field type |
| Version changes | First version created, Version upgraded | A rule needs this condition to ask for approval on documents at all. Without it, the dialog points that out |
| Approvers | Members outside the Member team, or Any lawyer | Teams and roles as approvers aren't supported in this release |
| Joins between approvers | then starts the next level, and means everyone in this level, or means any one person in this level | Clicking the join chip cycles through and, or, then |
| Reminder | 1 to 9 working days, or Never | Sets the due date (see 16.4) |

Rules are checked from the top down, and you can drag them to reorder. The bottom row, Everything else, is fixed and means no approval: straight to signing.

Saving a rule needs a name, at least one condition and at least one person. Turning a rule off or deleting it shows "Contracts already waiting carry on as they are": chains that have already started don't change.

### 16.2 Matching

- We build the facts for the request and the version. Stage of document is always Draft, and Version changes is "First version created" for v1 and "Version upgraded" after that.
- A rule fits when it's on, has a Version changes condition, and every one of its conditions fits.
- A fact Clavia doesn't know never fits, even for "is not". The one exception is "does not include", which does fit an unknown fact.
- Numbers are compared on their digits only, so "£1,000,000" is 1000000.

### 16.3 Building the chain

Each rule that fits adds its approvers, in rule order, into levels:

- A then (or the first approver in a rule) starts a new level.
- and adds someone to the current level, and the level needs all of them.
- or makes the current level any-of. The first approval completes it, and everyone else shows "Not needed".
- Someone already in the chain from an earlier rule isn't added again.
- Levels run one after the other. There's no parallel mode between levels.

For example, say rule A is "Yearly value is more than £1m" with Grace Coleman then Tom Fisher, and rule B is "Paper is Theirs" with Grace Coleman or Any lawyer. A £2m deal on their paper ends up with Grace at level 1 and Tom at level 2. Grace isn't added twice.

### 16.4 Asking for approval

It happens automatically when a new version arrives (an upload, a template draft or our response), right after the version is saved so Activity shows the version first. It doesn't happen for comparisons, signed copies or seeded documents.

Legal can also ask manually, from the document's More menu (Ask for Approval) or from the Send for signature dialog, when a rule fits and the version isn't already waiting. The dialog names the people and the rules that asked for them. If nothing fits we say "No approval needed for this version".

Clavia logs "asked {names} to approve v{n} of {doc}" and notifies the first level (see 12). The requester sees a toast saying "v{n} of {doc} is waiting for approval from {names}".

The due date is the date it was asked plus the shortest reminder among the rules that fit, in working days (Saturdays and Sundays don't count), up to a maximum of 9 and 2 by default. "Never" falls back to 2. The due date resets when a level completes and when someone is reassigned.

### 16.5 Deciding

Only someone waiting at the current level sees Approve and Ask for changes.

| Action | Needs | Result | What's logged and who's told |
|---|---|---|---|
| Approve | Nothing extra | They're marked approved. In an any-of level everyone else becomes "Not needed". When a level is complete the next one is asked and the due date resets. When the last level is done the version is Approved | "asked {next} to approve …, next in line". At the end, the asker and the assignee are told it's approved |
| Ask for changes | A note (an empty note gets "Say what needs to change") | The version goes back to Draft, showing "changes asked by {name}". A new version needs a new approval | The asker and the assignee are told it needs changes, with the note |
| Remind | Only when it isn't your turn | Everyone waiting right now gets "Reminded {date}" | "reminded X and Y to approve v{n}" |
| Reassign | Only when it isn't your turn | The first person waiting at the current level is replaced by whoever you pick, and anyone else waiting at that level becomes "Not needed". The due date resets. People already in the chain aren't offered | "asked {to} … in place of {was}" |
| Cancel request | Only when it isn't your turn | The approval is removed and the version goes back to Draft | "cancelled the approval request on v{n}" |

### 16.6 When something changes mid-approval

- A new version is uploaded: every older version that's still waiting becomes Replaced ("stopped asking for approval of v{j}: v{k} replaced it"), and the new version starts its own chain if a rule fits.
- The waiting version is edited in place: this is allowed today and doesn't reset the approval. What we want is for an edit to a version that's waiting or approved to either be blocked or reset the chain (see open question Q-3).
- The request is cancelled or the document deleted: the busy check asks first, and confirming withdraws the approval and tells everyone who was asked (see 13).
- A rule is turned off or edited: chains that have already started carry on as they were.

### 16.7 The check before signing

- Send for signature is disabled for any document whose latest version needs approval and doesn't have it yet. The button's tooltip says "{doc} needs approval first".
- Each row in the Send dialog shows one of three things: "Waiting for approval from X and Y", "Needs approval from {chain}" with an Ask for approval button, or "Changes asked by X. A new version needs approval from …".
- Once it's approved, the main action on the status card becomes Send for signature.

### 16.8 Still to build

| ID | What we need | How it works today |
|---|---|---|
| AP-1 | Send reminders automatically on the rule's schedule until the approver replies | Only manual Remind |
| AP-2 | Respect "If they're away" and route to the approver's backup while their calendar says they're away | The setting is saved but not used |
| AP-3 | Block self-approval: the requester or whoever uploaded the version can't approve it, and their slot passes to Any lawyer | Not checked |
| AP-4 | Allow teams and roles as approvers (any member of a team) | People only |
| AP-5 | On a Draft card, explain why no approval is needed ("No rule fits: Everything else") | The text exists but is never shown |
| AP-6 | Check the team permission "Approve contracts" before showing Approve | Not checked |
| AP-7 | Send real emails and Slack messages for requests and outcomes, based on the person's channels | Only Activity entries |

### 16.9 Approval edge cases

| ID | Scenario | What should happen | Status |
|---|---|---|---|
| E-1 | No rule fits a version | No approval. The version can be sent straight away, and the draft card says "No rule fits: Everything else" | Works today (the explanation is AP-5, to build) |
| E-2 | Two rules fit and name the same person | They're asked once, at the first level they appear in | Works today |
| E-3 | Any-of level, one person approves | The level completes, the others show "Not needed", and their items drop out of the bell | Works today |
| E-4 | All-of level, one person asks for changes | The whole chain stops and the version goes back to Draft, showing "changes asked by X" | Works today |
| E-5 | An approver asks for changes without a note | Refused with "Say what needs to change" | Works today |
| E-6 | A new version is uploaded while the old one is waiting | The old chain becomes Replaced and is logged. The new version gets its own chain if a rule fits | Works today |
| E-7 | A new version is uploaded after the old one was approved | The new version needs its own approval. The old OK doesn't carry over | Works today |
| E-8 | The approver is also the requester, or uploaded the version | Their slot passes to Any lawyer | To build (AP-3) |
| E-9 | The approver is away | It goes to their backup, logged as "asked {backup} while {name} is away" | To build (AP-2) |
| E-10 | An approver leaves the company mid-chain | Admins see "{name} is no longer a member" and Legal reassigns from the card | To build |
| E-11 | The due date passes | The item shows Overdue in red, and an automatic reminder goes out on the rule's schedule | Overdue works today, reminders are to build (AP-1) |
| E-12 | Reassigning on an all-of level | The chosen person replaces the first person waiting, and the others waiting become Not needed. We need to decide whether the rest should stay (Q-2) | Works today |
| E-13 | A rule is turned off while chains are running | Running chains carry on, and new versions ignore the rule | Works today |
| E-14 | A version that's waiting or approved is edited in place | Either block the edit with "v{n} is waiting for approval. Upload a new version to change it", or reset the chain | To build (Q-3) |
| E-15 | The request is cancelled while an approval is pending | "Withdraw and cancel" confirm. Approvals are withdrawn and approvers are told | Works today |
| E-16 | A document is deleted while an approval is pending | Same as E-15, with "Withdraw and delete" | Works today |
| E-17 | Approval asked on a comparison or a signed copy | Never happens | Works today |
| E-18 | Two approvers click Approve on an any-of level at the same moment | The first one wins, and the second sees "Already approved by {name}" | To build (needs a server) |

## 17. Signing rules

When signing rules are on, the first rule that's on and fits a document decides who signs for us and which service sends it. If nothing fits, Everything else applies, which is the Part 1 behaviour (DocuSign and the default signer).

| Part | Values |
|---|---|
| Conditions | The same fields and operators as routing. Stage of document is always "Out for signature" |
| Who signs for us | People, with joins: then is the next level, and means everyone, or means any one. Or "Clavia signs by itself", where nobody signs on our side |
| Sign with | Clavia e-sign, DocuSign or Adobe Acrobat Sign (only services that are connected are offered) |
| How signing works | Remind people who haven't signed every N days, and the signing link stops working after N days |

- In the Send dialog our signers show as locked, with a link to the rule that picked them (see 10.1).
- Documents whose rules give different signers or services go as separate envelopes (see 10.2).
- Turning a rule on or off only affects the next send. Envelopes that are already out don't change.
- **SR-1:** apply the reminder schedule and link expiry (SG-2). **SR-2:** don't allow saving a rule that names a service that isn't connected ("Connect DocuSign first").

## 18. Out of scope and open questions

Out of scope for this release: matter management and billing, workflow builders beyond routing, approval and signing rules, a real e-signature provider integration (SG-1), and sending to email, Slack and Teams (NT-1).

Open questions:

- ☐ **Q-1.** Now that approvals are per document version, should we remove the old request-level approval check ("Approvals are still waiting", with Move anyway, when a request moves into Signing)?
- ☐ **Q-2.** When one person in an all-of level is reassigned, should the others at that level stay waiting instead of becoming Not needed?
- ☐ **Q-3.** If someone edits a version that's waiting for approval or already approved, do we block the edit or reset the chain?
- ☐ **Q-4.** Can a version that had changes asked be resubmitted as it is (same version, new chain), or does it always need a new version?
- ☐ **Q-5.** Can approvers delegate their own slot, or can only Legal reassign it?
- ☐ **Q-6.** Should a routing rule's Due in override a due date the requester asked for ("by Friday")?
- ☐ **Q-7.** What should the requester's view show about approvers? Today it only says "Legal is getting an internal OK".
