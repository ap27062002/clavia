# Slack prototype v2: screens inventory and comparison with the book

Written 2026-11-21. Source `prototype/slack-v2/slack.html` (1836 lines), read in full. Quoted as
`proto:slack-v2/slack.html "<words>"`. Its people (Priya, Dan, Grace, Roger, Elena, Riya, Tom),
companies (Northwind, Acme, Zenith, Brightline) and numbers (RQ-1048, $40k) are sample data, never
rules. Per the PM's ruling of 2026-11-21 (Part 2), the prototype is the reference only for the form's look and the messages' format; where it conflicts with what she typed, her words win.

How the mock is built, so the reader knows what is real and what is demo:
- Two ways the mock reads a message: Claude through the page (`AI.on`), or regex rules when Claude
  is not there. The rules path is the one that is fully readable; the AI path follows prompts
  (`aiIntakePrompt`, `aiFillPrompt`, `aiThreadPrompt`) that say the same things in words.
- The opening view (`showcase()`) seeds one example of each message in the conversation where it
  would appear: #sales-deals threads 1-4, #partnerships 5-6, #general 7, DMs 8-11.
- Dead or unreachable code (do not cite as a screen): `homeHTML()` (the App Home tab: My day /
  My requests / Settings) is never called; `FORM_FIELD` (Who is it with? / Whose paper? / Deal
  value / Personal data involved) is never used; `rq_edit` ("Edit details", Save) has no button
  that fires it; `ans_ok` / `ans_open` have no buttons; "Send to Legal" message shortcut is
  commented out of the ⋮ menu; `askWhatNeeded()` is called but never defined, so the live "create a
  request for me" path would throw; only the seeded example (thread 6) shows that message.

## Part 1. Inventory of Slack surfaces

Who sees it: **thread** = everyone in the channel thread; **DM** = the person's DM with Clavia
(the app's Messages tab); **ephemeral** = "Only visible to you" (yellow); **modal** = private to
the one who opened it.

### In this feature's scope (Intake, feat.intake-channels)

#### S1 `pinned-form-message` — the pinned message and bookmark in #legal-requests
- Starts: seeded; pinned in #legal-requests (channel topic "The legal request form lives here.").
  The channel header also has bookmarks "Request form" (opens the form) and "📌 How legal works"
  (does nothing).
- Text: "*Need legal?* Fill in the form, mention @Clavia in any channel, or message Clavia
  directly. You’ll hear back in Slack." Context line "Pinned by Roger Bennett" (sample name).
- Button: "Open the request form" (primary) → opens the request form modal (S5). If the form is
  off in Clavia settings: toast "The request form is turned off in Clavia".
- Who sees: everyone in the channel.

#### S2 `composer-shortcut` — + → Create request
- Starts: the composer's + (or the / button) in any channel, DM or thread.
- Menu: "📎 Upload from your computer"; heading "Shortcuts"; "Create request" (tag "Clavia");
  "/clavia" (fills "/clavia help" into the composer, which then does nothing special).
- Create request → opens the request form (S5). Hidden when the form is turned off.

#### S3 `two-ways-offer` — "create a request for me" with nothing about what
- Starts: a mention (or DM) that asks for a request and names no kind, ≤12 words, no file
  (regex `WANTS_FORM`), or the AI intent "form".
- Text (seeded, thread 6): "Sure, Tom. What do you need? Tell me about it here, with the
  counterparty and any document, or fill in the form if that’s easier."
- Button: "Fill in the form" → opens the form (S5), empty.
- Typed reply: taken as the ask (`awaitDetails`), read as a new ask with `wantsRequest` so it is
  never answered from knowledge, and goes to S6/S7. The replier becomes the requester (no check
  that it is the person who asked).
- Who sees: thread.
- Note: a bare "@Clavia" with no words does NOT get this; it gets the help line (S16).

#### S4 `ask-missing` — reply to a mention asking what's missing
- Starts: a mention/DM read as NDA, DPA or Contract review with required details missing.
  Kinds and their required details (sample config, changeable from Clavia settings):
  NDA: counterparty, paper, needed by. DPA: counterparty, personal data, needed by.
  Contract review: counterparty, deal value, needed by. Legal question: none.
- Text: "*<title>*\nBefore this goes to legal: <questions>?" e.g. "*DPA with Zenith* Before this
  goes to legal: What personal data is involved, and when do you need it?"
  Questions: "who is it with", "is it our paper or <X>'s", "when do you need it", "roughly what is
  the deal worth", "what personal data is involved".
  Follow-up when still short: "*Thanks, nearly there*\nOne more detail before it goes to legal: …"
- Button: "Fill in the form instead" → opens the form titled "Request details", prefilled from
  what was read, submit "Send to legal" → raises at once (no confirm).
- A reply that fills the gaps → the confirm card (S6).
- Who sees: thread (or DM thread).

#### S5 `request-form` — the Slack request form (modal)
- Starts: S1 button, S1 bookmark, S2 shortcut, S3 button, S4 button (as "Request details").
- Modal title "Create request"; buttons "Cancel", "Submit".
- First field "What do you need?" (radio, required): "Ask legal a question" | "Get a contract
  drafted or reviewed". Choosing redraws the form.
- Ask legal a question:
  - "Details" (multiline text, required; placeholder "What do you need from legal? Add whatever
    context helps."); error "Tell legal what you need."
  - "Needed by" (date, optional; placeholder "Select a date").
  - "Attachment" (file, optional; "Upload file" / "or drag a file here").
  - Title made from the first sentence of Details (greeting and "can we" stripped, ≤10 words).
- Get a contract drafted or reviewed:
  - "Request title" (text, required; placeholder "e.g. Fleetwise Mobility — Enterprise MNDA").
  - "Start from" (radio, required): "Our template" | "Their paper".
  - Our template → "Template" (select, required; placeholder "Choose a template"; sample list
    Mutual NDA, One-way NDA, Master Services Agreement — short form, Data Processing Addendum,
    Order Form, Notice of Non-renewal); error "Choose the template to start from."
  - Their paper → "Their document" (file, required), or "A newer version of their document"
    (optional) when the ask already had a file.
  - "Counterparty name" (text, required; placeholder "e.g. Northwind EV Infrastructure").
  - "Needed by" (date, optional).
  - "Counterparty address" (text, optional; placeholder "e.g. 14 Calder Street, Leeds LS1 4AB").
  - "Details" (multiline, optional; placeholder "Anything legal should know: the deal, the
    timing, what matters").
- Errors: "Choose what you need." / "Please complete this required field." (any required field).
- Submit: modal closes, toast "Sent. Clavia will message you.", request is raised at once, the
  request-created message (S8) goes to the person's DM with Clavia.
- Type: Ask legal a question → "Legal question"; contract → NDA / DPA from the template, else
  "Contract review".
- No Needed by → the mock fills "legal’s usual five days" from today (comment in code).

#### S6 `confirm-card` — what Clavia will raise
- Starts: an ask read as complete (all required details), or a question Clavia cannot answer
  after the person asked for a lawyer.
- Text: "Here’s what I’ll raise with legal. Shall I send it?" then fields: "Request" (title),
  "Type" (not for a question), then what was read (Counterparty, Counterparty address, Paper,
  Template, Purpose, Deal value, Personal data, Needed by, Notes, Files), up to 8.
- Buttons: "Raise request" (primary), "Not now". Typed "yes / sure / go ahead / send it / raise
  it" or "no / nope / not now" do the same.
- Raise request → the card is replaced in place by "Raised with legal by @<presser>." and the
  request-created message (S8) follows in the thread.
- Not now → card replaced by "Okay, I haven’t raised it. Ask again here any time."
- Any other reply drops the pending ask and reads the reply fresh.
- Nobody checks that the presser is the person who asked (both the button and the typed yes).
- Who sees: thread.

#### S7 `cannot-answer-offer` — a question Clavia can't answer
- Starts: a mention read as a legal question with no answer in Clavia's knowledge.
- Text: "I don’t have an answer to that in what I know. Want me to raise it with legal?" + fields
  "Request" (title made from the question). Buttons "Raise request", "Not now" (as S6).

#### S8 `request-created` — the request-created message
- Starts: Raise request (S6), typed yes, or form submit (S5).
- Where: the ask's thread; for the form, the requester's DM with Clavia (top-level message, which
  then becomes the request's thread).
- Text: "*RQ-n created*" then fields (max 10): "Request", "Type", "Status" (New), "Assigned to"
  ("Not assigned yet" or the lawyer), then Counterparty, Counterparty address, Paper, Template,
  Purpose, Deal value, Personal data, Needed by, Notes, and "Details" (the ask's words, cut at 160).
- Button: "View in Clavia" (with an external-link mark) → opens the request's requester view
  (`intake/RQ-n/requester`), toast "Opened in Clavia".
- Context: "Updates will follow in this thread. Reply here to add anything."
- The message is edited in place (Slack "(edited)") whenever the owner, status or a detail changes.
- Who sees: thread, or DM.

#### S9 `update-lines` — updates posted in the requester's thread
All as Clavia, plain sections, no buttons. Who sees: the thread.
- Picked up (assigned): "*Grace Coleman has picked this up*" (pattern "*<lawyer> has picked this up*").
- In progress: "*In progress*\n<lawyer> is working on it."
- Waiting: "*Waiting on you*\n<lawyer> has a question above." — defined but NOT posted: the mock
  treats Waiting as internal and only edits S8.
- Back to New: "*Back in the queue*\nA lawyer will pick it up shortly." — defined but NOT posted.
- Completed: "*Completed*\n<lawyer> has closed this in Clavia."
- Cancelled: "*Cancelled*\nThis request was cancelled in Clavia."
- Signed: "*Signed by both sides*\nThe signed copy is saved in Clavia." — no file attached.
- Any other status: "RQ-n moved to *<label>*." An optional note from legal is added as a quote.
- Requester setting "Only what needs me" (S17) suppresses the picked-up and In progress lines.

#### S10 `legal-message` — a message or question from legal
- Starts: legal messages the requester in Clavia.
- Text: "*Message from Grace Coleman*\nWho signs for Northwind, and do they want a two- or
  three-year term?" — posted as Clavia, the lawyer's name in a bold title; any files attached.
- Marks the request as waiting on the requester's answer.

#### S11 `legal-document` — a file/draft from legal lands in the thread
- Text: "*Grace Coleman shared version 2 of Northwind-NDA*" (version n>1) or
  "*<lawyer> shared <file>*"; the file is attached to the message, in the channel thread.

#### S12 `asker-reply-passed-on` — the asker's reply in the thread
- Answer to legal's question: "Sent your answer to Grace Coleman on *RQ-1048*."
- File: "Added Northwind-NDA v2 - Northwind redline.docx to *RQ-1048* for Grace Coleman." — added
  straight away, no question, no version matching.
- Anything else with substance: "Added this to *RQ-1048* for Grace Coleman."
- "hi": "Hi Priya. Anything you need on *RQ-1048*?"; "thanks": "You’re welcome."; "ok"/emoji: nothing.
- "any update?" (in the thread, from anyone): "*RQ-1048* · With Grace Coleman · In progress" or
  "· Not assigned yet ·". Nothing goes to legal.
- With Claude on: Claude picks add/status/answer/skip/new; "new" opens a separate request.
- Who sees: thread.

#### S13 `someone-else-replies` — a reply by someone other than the requester (Dan)
- Starts: a non-requester writes something with substance in a joined thread.
- The words (and any file) go on the request as a reply from Dan (`request.reply`,
  `fromRequester: false`). No thread reply; Dan alone gets an ephemeral:
  "Thanks. I’ve added this to *RQ-1048* for legal. Priya is still the requester, so questions
  from legal go to them."
- Who sees: ephemeral, Dan only ("Only visible to you").

#### S14 `edit-or-delete-original` — editing or deleting the message a request came from
- Edit (⋮ → "Edit message", modal "Edit message", field "Message", Save): the message shows
  "(edited)"; the request is not changed; the editor gets an ephemeral: "*RQ-n* is already with
  legal, so editing this message doesn’t change it. If something has changed, reply in this
  thread and I’ll add it."
- Delete (⋮ → "Delete message…", Slack's own confirm): Slack keeps a placeholder "This message
  was deleted." and the thread with its replies; Clavia is told (`request.source_deleted`) and
  posts nothing.
- Editing or deleting an ask that has not been raised: the pending reading is simply forgotten.

#### S15 `answered-question` — a question Clavia answers
- Starts: a mention read as a question Clavia's knowledge fully answers.
- Text: "<answer>\n_Source: <source>. If you’d like a lawyer to look at it, just say so here._"
  e.g. "Yes. Pricing counts as Confidential Information under the Acme mutual NDA, …" with
  "Source: Acme mutual NDA, clauses 2.1 and 4.2". No card, no buttons.
- "thanks / that helps / ok / got it / perfect …" (≤8 words): Clavia reacts ✅ to the thanks,
  writes nothing, and tells Clavia the ask was answered (`request.answered`).
- A line naming "lawyer / legal / request / ticket / escalate / look at this / someone": opens a
  request from the original question → confirm card S6 (or S4 if details are missing).
- A plain "no": matched as noise and ignored (nothing happens).
- Anything else: dropped and read as a fresh ask.

#### S16 `hello-and-help` — greetings and an empty tag
- "@Clavia hi": "Hi Riya, how can I help? I can answer a legal question, or take a request like an
  NDA, a contract review or a DPA."
- Other noise or a bare tag: "I can take a legal request (an NDA, a contract to review, a DPA) or
  answer a legal question. Write it the way you would to a colleague, or use the request form."
- "thanks": "You’re welcome."

#### S17 `status-list` — "where's my NDA?"
- Starts: a mention or DM matching `STATUS_Q` ("where's my…", "status … my", "my request status").
- Text: "Here’s where your request is:" / "Here’s where your requests are:" then up to 5 of the
  asker's requests, newest first, each "*RQ-n · <title>*\n<status line>" ("Waiting for a lawyer",
  "With <lawyer>, not started yet", "<status> · <lawyer>"), each with a "View in Clavia" button.
- None: "You don’t have any requests with legal yet. Tell me what you need, or use the request form."
- Who sees: the thread of the new mention (whole channel) or the DM.

#### S18 `dm-to-clavia` — a DM to Clavia
- App page intro: "Send your legal requests and questions here. Clavia opens a request for legal,
  or answers right away if it can." Composer "Message Clavia".
- First visit welcome: "*Hi Priya, I’m Clavia*\nAsk me a legal question or send me a request
  here, or mention @Clavia in any channel I’m in." Button "Notification settings".
- Everything else as in a channel (S3-S8, S15-S17), threaded under the person's DM message.
- A new greeting or "create a request" starts fresh instead of continuing an open ask.

#### S19 `not-listening` — a mention where Clavia doesn't listen
- Ephemeral "Clavia isn’t listening in this channel. Message Clavia directly, or use the request
  form." Unreachable in this version (`chanOK` is always true: "there is no per-channel setting").

### Not in this feature's scope (noted separately)

#### N1 `notification-settings`
- Starts: "settings" / "notifications" / "preferences" typed in the DM → "Choose what I send you."
  + button "Notification settings"; or the welcome's button.
- Modal "Notification settings", Cancel / Save, toast "Notification settings saved".
- Requester: "Updates on my requests" (radio, required): "Every update" ("Who has it, progress,
  messages and documents from legal, and when it’s done") | "Only what needs me" ("Messages and
  documents from legal, and when it’s done"); "Also send me" (checkboxes, optional): "Approvals
  asked of me", "Reminders for obligations I own".
- Legal: "Send me" (checkboxes): "New assignments", "Replies on requests I own", "Approvals asked
  of me", "Obligation reminders", "Daily digest" ("Every working morning"); "Digest time" (select
  8:00-10:00).
- Touches Intake: "Only what needs me" mutes S9's picked-up and In progress lines.

#### N2 `approval` — Approve / Reject / Comment, and the reminder
- DM to the approver. "*Approval requested*\n<title>" (reminder: "*Still awaiting your
  approval*"); fields "Counterparty", "Type", "Needed by", "Asked by"; buttons "Approve" (primary),
  "Reject" (danger), "Comment", "View in Clavia".
- Approve → "*You approved RQ-n · <title>*" + View in Clavia + "Clavia · Logged on the request".
- Reject → modal "Reject": "Why" (required, placeholder "What would need to change"), context
  "<asker> sees this in Clavia." → "*You rejected …*" with the reason quoted.
- Comment → modal "Comment", submit "Send", context "The approval stays open."; toast "Comment
  sent to Clavia".
- Already settled: toast "This approval is already settled".

#### N3 `assignment-ticket` — new assignment to a lawyer
- DM. Header "New assignment"; "*RQ-1048 · NDA for partnership talks*\nAssigned by Roger
  Bennett"; fields "Type", "From", "Counterparty", "Due"; button "Open in Clavia" (primary).

#### N4 `daily-digest`
- DM, at the digest time. Header "Good morning, Grace"; "Below is your daily digest of tasks for
  <date>."; table "Ref no | What | Status | Due | From / waiting on | (View in Clavia)", up to 12
  rows, then "and N more in Clavia"; empty: "Nothing needs you today."

#### N5 `obligation-reminder` — Mark done / Snooze / Reassign
- DM to the owner (and cc). "*Notice of non-renewal is due in 7 days*\nSend Brightline written
  notice of non-renewal by *15 Dec 2026*, or the agreement renews …"; fields "Contract", "Due"
  ("15 Dec 2026 · 7 days left"), "Owner", "From" (the clause); buttons "Mark done" (primary),
  "Snooze", "Reassign", "View in Clavia". Kinds: 60/30/14/7 days, tomorrow, today.
- Mark done → modal "Mark as done": "What was done" (optional), "Attach proof" (file, optional),
  "Clavia logs this on the obligation, with the file, and stops the reminders." → card becomes
  "*<title>: done*\n… marked it done. Reminders have stopped."
- Snooze → modal "Snooze reminder": "Remind me again" (radio: "Tomorrow at 9:00 AM", "In 3 days",
  "In 1 week"), "Never later than <due>." → "Snoozed. Clavia will remind you <when>."
- Reassign → modal "Reassign": "New owner" (person, required), "Message" (optional, prefilled) →
  "*<title>: now with @X*\nThey get the reminders from here. You won’t." Self: "That’s you
  already. Pick someone else."
- Closed in Clavia: "*<title>: done*" / "*<title>: moved to someone else*".

#### N6 `app-home` (dead code)
- My day / My requests / Create request / Settings. `homeHTML()` is never rendered.

## Part 2. Prototype against the book and the PM's words

**Ruling that governs this part** (Nishtha Sharma, 2026-11-21, now in prototype/slack-v2/README.md):
"if any conflict between prototype and the details I types, use the details I typed. Use
prototype for UI purposes for reference for what form looks like and how the message formats are
defined as was written in the text". So the prototype is the reference ONLY for the look of the
Slack form (fields, labels, order, layout) and the layout, format and wording of the messages her
request describes. Where the prototype's behaviour differs from her request or her answers, the
row says **typed wins — no question** and what the book keeps. None of these is an open question.
Features the prototype shows that she did not describe are listed separately at the end, as not
taken.

PM words are the request prd-work/pm/request-2026-11-21-slack-form-and-updates.md (cited `req §n`)
and her rows of 2026-11-21 in prd-work/pm/answers.md (cited `ans:<question id tail>`). Book ids are
shortened: `ota` = legal-request.offer-two-ways-to-ask, `osf` = open-slack-form, `ssf` =
submit-slack-form, `prc` = post-request-created-message, `aua` = answer-update-ask, `rca` =
read-channel-ask, `rfc` = raise-from-channel, `aca` = answer-channel-ask, `nca` =
notice-channel-ask, `puc` = legal-activity.post-update-to-channel, `tcr` = take-channel-reply,
`src` = send-reply-to-channel. The book was read while another agent is editing it. Where the
book still lags her words, the row says "book lags PM": the book follows her words, not the
prototype.

### 2a. Form look and message formats: the prototype is the reference

| prototype surface | book action/rule ids | verdict | note |
|---|---|---|---|
| S5 form: first question and its two choices | osf.r.it-first-asks-what-the-person-needs | agrees, take the look | "What do you need?" radio with "Ask legal a question" / "Get a contract drafted or reviewed". |
| S5 Ask legal a question fields | osf.r.the-question-kind-asks-three-things | agrees, take the look | Details (required, multiline), date (optional), Attachment (optional), in that order. The prototype labels the date "Needed by" and her request says "Due date". The label is UI, so the book may take "Needed by". If the book wants her word, "Due date" is not in the file and cannot be quoted. |
| S5 contract fields and order | osf.r.the-contract-kind-asks-the-new-request-fields, osf.r.what-the-contract-kind-requires | agrees, take the look | Request title → Start from (Our template + Template select / Their paper + Their document upload) → Counterparty name → Needed by → Counterparty address → Details. Required/optional match ans:what-the-contract-form-requires. |
| S5 modal chrome and errors | osf, ssf.r.a-question-with-no-details-is-refused | take the look | Title "Create request", "Cancel" / "Submit"; errors "Choose what you need.", "Tell legal what you need.", "Choose the template to start from.", "Please complete this required field." |
| S5 template list | osf.r.which-templates-are-offered | look only | The six names are sample data. Which templates are listed follows ans:which-templates-the-form-offers. |
| S3 two-ways offer message | ota.r.offers-two-ways | take the format | One sentence offering both ways, plus one button "Fill in the form". The book's "Fill in the request form" is not the prototype's label. |
| S6 / S7 confirm message | rfc.r.the-confirm-shows-title-type-and-details, aca.r.when-nothing-covers-the-ask | take the format | Lead line, fields "Request" / "Type" / details read, buttons "Raise request" (primary) and "Not now". The cannot-answer lead is "I don’t have an answer to that in what I know. Want me to raise it with legal?" |
| S6 decline line | rfc.r.a-no-raises-nothing | take the wording | "Okay, I haven’t raised it. Ask again here any time." |
| S8 request-created message | prc.r.one-standard-message, prc.r.number-key-details-and-a-link, prc.r.the-only-message-with-an-action | take the format | Title "*RQ-n created*", a two-column field grid, one button "View in Clavia" to the requester view, and the context line "Updates will follow in this thread. Reply here to add anything." Which fields appear is in 2b. |
| S9 update lines | puc.r.one-line-and-one-sentence | take the format | A bold line saying what happened, then one plain sentence: "has picked this up", "In progress / is working on it.", "Waiting on you / has a question above.", "Completed / has closed this in Clavia.", "Cancelled / This request was cancelled in Clavia.", "Signed by both sides / The signed copy is saved in Clavia." |
| S10 message from legal | src.r.legal-may-ask-at-any-stage | take the layout; name is in 2b | Bold title line, then legal's words. |
| S11 document from legal | puc.r.a-shared-document-goes-with-its-file | take the line's wording | "<lawyer> shared version n of <document>" / "<lawyer> shared <file>". Where the file goes is in 2b. |
| S12 passed-on confirmations | tcr.r.clavia-confirms-it-was-passed-on | take the wording | "Sent your answer to <lawyer> on *RQ-n*.", "Added this to *RQ-n* for <lawyer>." |
| S12 answer to an ask for an update | aua.r.replies-with-who-has-it-and-its-status | take the format | "*RQ-n* · With <lawyer> · <status>". The words for nobody are in 2b. |

### 2b. Behaviour that differs from her words: typed wins, no question

| prototype surface | book action/rule ids | verdict | what the book keeps |
|---|---|---|---|
| S13 someone else (Dan) replies in the thread | tcr.r.only-the-askers-lines-come-in; ans:who-else-writes-in-the-thread | typed wins — no question | A pop-up to add them to the deal team; if they are not added, their words do not count. Do not take "Thanks. I’ve added this to …" (the prototype puts Dan's words on the request). |
| S6 who may press Raise request or type yes | rfc.r.who-may-let-it-stand; req §3 | typed wins — no question | Only the person who asked can confirm; anyone else is told so. The prototype lets anyone confirm. |
| S10/S11 files from legal in a channel thread | puc.r.a-shared-document-goes-with-its-file, src.r.its-files-go-with-it; ans:a-shared-file-posted-into-a-channel | typed wins — no question (book lags PM) | The file is attached only in the asker's DM with Clavia. In a channel the update is a line and a link. Take the line's wording only. |
| S12 file in the asker's reply | tcr.r.a-file-in-a-reply-is-added-to-the-request; ans:a-file-in-the-thread | typed wins — no question | Clavia first asks: 'I see you have uploaded something, do you want me to add this in documents in the request'. The prototype adds the file at once. |
| S12 file as next version | tcr.r.a-matching-file-becomes-the-next-version; ans:a-file-becomes-the-next-version | typed wins — no question (book lags PM) | Clavia asks the poster whether it is a new version of the same document, and adds it as the next version only on a yes. The prototype has no versions. |
| S17 "where's my NDA?" lists all the asker's requests | aua.r.reads-only-the-joined-request; req §7; ans:what-a-reply-must-not-hold | typed wins — no question | An ask for an update is answered in the joined thread with who has that request and its status. A reply holds no other request's number or words. Do not take the list. |
| S15 plain "no" after an answer | aca.r.what-counts-as-a-no; ans:what-counts-as-a-no | typed wins — no question (book lags PM: no button yet) | A plain no from the asker, or a button under the answer pressed by the asker, raises. The prototype ignores "no" and has no button. |
| S15 "Thanks" closes / "can a lawyer look" opens | aca.r.silence-closes-it, aca.r.answers-in-the-thread-and-asks-whether-it-did | typed wins — no question | Silence closes it. The answer ends by asking whether it did what was needed. A no, or the button, raises through the confirm. Do not take the ✅-on-thanks close or the "If you’d like a lawyer…" closing line as behaviour. |
| S5 no due date on the form | ssf.r.no-due-date-means-none; ans:a-form-with-no-due-date | typed wins — no question | No due date; legal sets one later. The prototype fills five days. |
| S5 type of an Ask legal a question form | ssf.r.what-type-each-kind-gets; ans:what-type-a-form-gets | typed wins — no question | The type is Advice. The prototype's "Legal question" is not taken. |
| S8 which details the created message shows | prc.r.which-key-details; ans:which-key-details-the-message-shows | typed wins — no question | Title, type, who in legal has it (or Not assigned yet), status, and the due date when there is one. The prototype also shows Paper, Template, Counterparty, address and Details; those are not taken. |
| S4 "Fill in the form instead"; S17 buttons | prc.r.the-only-message-with-an-action; ans:the-only-message-with-an-action | typed wins — no question | Only the two options and the confirm carry buttons before the request exists. From the created message on, only it has an action. |
| S16 bare tag of Clavia | ota.r.a-bare-tag; ans:a-bare-tag-of-clavia | typed wins — no question | A bare tag is asked what the person needs from legal, and Clavia reads their next line (her answer of 2026-11-21, overriding the bare-tag half of ans:what-counts-as-asking-to-create). The prototype's help line is not taken. |
| S9 Waiting / Back in the queue not posted; "Only what needs me" mutes progress | puc.r.every-requester-view-update-is-posted; ans:every-requester-view-update-goes-out | typed wins — no question | Every update the requester view shows is posted, with no confirm and no per-person mute. The defined lines "Waiting on you" / "Back in the queue" may be used as formats if the requester view shows those states. |
| S10 name on legal's message | src.r.whose-name-it-goes-out-under; ans:whose-name-a-reply-goes-out-under | typed wins — no question | Sent as the app, starting with the lawyer's name, such as "Sam (legal): …". The prototype's "Message from <lawyer>" title is not taken. |
| S12/S17 nobody has it | aua.r.who-has-it-when-nobody-does; ans:who-has-it-when-nobody-does | typed wins — no question (book lags PM) | The lawyer's name or "Unassigned", and the status as legal's list names it. The created message keeps "Not assigned yet" (ans:which-key-details-the-message-shows). |
| S12 "any update?" from someone else | aua.r.only-the-asker-is-answered; req §7 | typed wins — no question | Only the asker's ask for an update is answered. |
| S3 who may pick an option | ota.r.only-the-asker-picks; ans:who-may-pick-an-option | prototype happens to match her answer (book lags PM) | Whoever picks becomes the asker, per her answer. The book rule still says only the asker. |
| S1 #legal-requests behaviour | rca.r.legals-own-channel-asks-first | book keeps its rule | The prototype's channel only hosts the form. Her rulings on legal's own channel stand. |

Agrees with her words in behaviour too: the form raises at once with no confirm, and the created
message goes to the DM (ans:the-form-raises-without-a-reading, prc.r.where-it-goes); the confirm
shows title, type and details; a decline raises nothing; a question Clavia cannot answer waits
on a confirm; the asker's answer comes in and is confirmed as passed on; an ask for an update adds
nothing.

### 2c. Shown in the prototype, not described by the PM — not taken

She said these are later work and the book takes nothing from them now (README, 2026-11-21:
"prototype do contain other features but we are not developing them for now, will look at at
later").
- S14 editing the first message (private note "is already with legal, so editing this message
  doesn’t change it…") and deleting it (placeholder kept, Clavia told). The book keeps nca's
  recommended option: edits and deletes are passed by.
- N1 notification settings (welcome button, "settings" in the DM, "Updates on my requests" with
  "Every update" / "Only what needs me", legal's "Send me" and "Digest time").
- N2 approvals in Slack (Approve / Reject / Comment, the reminder).
- N3 assignment ticket to a lawyer.
- N4 daily digest.
- N5 obligation reminders (Mark done / Snooze / Reassign).
- N6 App Home tab (dead code anyway).
- S4 asking for missing details per kind (NDA / DPA / Contract review with required details, and
  "Before this goes to legal: …"). Her words do not describe it, and the book's reading is
  "agreement or general ask". Not taken.
- S1 the pinned message in #legal-requests ("Need legal?" / "Open the request form") and the
  channel bookmark as more ways into the form. Her words name only the shortcut and Clavia's
  option. Not taken.
- S8 the created message being rewritten in place as owner and status change, and S6 the confirm
  card being replaced by "Raised with legal by …". Not described. Not taken.
- S12 / S16 small talk ("Hi Riya, how can I help?…", "Anything you need on *RQ-n*?", "You’re
  welcome."). Not described. Not taken.
- S18 the DM welcome text and the app-page intro. Not described (the DM as a doorway is). Not
  taken.

## Part 3. Screen text to quote — the main deliverable (each checked with grep -F against slack.html)

Use these only as the look of the form and the format and wording of the messages (see the ruling in Part 2). Quotes under "Out of scope", and those for things listed in 2c, are kept for later work only. Do not cite them in the book now.

All of these match the file exactly (curly ’ as in the file). Bold `*` marks are left out where
the quote would otherwise cross a template variable. Not found in the file, so never quote:
"Due date", "Fill in the request form".

Two-ways offer (S3)
- proto:slack-v2/slack.html "Sure, Tom. What do you need? Tell me about it here, with the counterparty and any document, or fill in the form if that’s easier." (sample name Tom)
- proto:slack-v2/slack.html "Fill in the form"

Pinned message and shortcut (S1, S2)
- proto:slack-v2/slack.html "Need legal?"
- proto:slack-v2/slack.html "Fill in the form, mention @Clavia in any channel, or message Clavia directly. You’ll hear back in Slack."
- proto:slack-v2/slack.html "Open the request form"
- proto:slack-v2/slack.html "The legal request form lives here."
- proto:slack-v2/slack.html "Request form"
- proto:slack-v2/slack.html "Create request"
- proto:slack-v2/slack.html "Upload from your computer"

Ask for missing details (S4)
- proto:slack-v2/slack.html "Before this goes to legal:"
- proto:slack-v2/slack.html "Thanks, nearly there"
- proto:slack-v2/slack.html "One more detail"
- proto:slack-v2/slack.html "Fill in the form instead"
- proto:slack-v2/slack.html "Request details"
- proto:slack-v2/slack.html "Send to legal"

Request form (S5)
- proto:slack-v2/slack.html "What do you need?"
- proto:slack-v2/slack.html "Ask legal a question"
- proto:slack-v2/slack.html "Get a contract drafted or reviewed"
- proto:slack-v2/slack.html "What do you need from legal? Add whatever context helps."
- proto:slack-v2/slack.html "Needed by"
- proto:slack-v2/slack.html "Select a date"
- proto:slack-v2/slack.html "Attachment"
- proto:slack-v2/slack.html "Request title"
- proto:slack-v2/slack.html "Start from"
- proto:slack-v2/slack.html "Our template"
- proto:slack-v2/slack.html "Their paper"
- proto:slack-v2/slack.html "Choose a template"
- proto:slack-v2/slack.html "Their document"
- proto:slack-v2/slack.html "A newer version of their document"
- proto:slack-v2/slack.html "Counterparty name"
- proto:slack-v2/slack.html "Counterparty address"
- proto:slack-v2/slack.html "Anything legal should know: the deal, the timing, what matters"
- proto:slack-v2/slack.html "Choose what you need."
- proto:slack-v2/slack.html "Tell legal what you need."
- proto:slack-v2/slack.html "Choose the template to start from."
- proto:slack-v2/slack.html "Please complete this required field."
- proto:slack-v2/slack.html "Sent. Clavia will message you."

Confirm and cannot-answer (S6, S7)
- proto:slack-v2/slack.html "Here’s what I’ll raise with legal. Shall I send it?"
- proto:slack-v2/slack.html "Raise request"
- proto:slack-v2/slack.html "Not now"
- proto:slack-v2/slack.html "Raised with legal by"
- proto:slack-v2/slack.html "Okay, I haven’t raised it. Ask again here any time."
- proto:slack-v2/slack.html "I don’t have an answer to that in what I know. Want me to raise it with legal?"

Request created (S8)
- proto:slack-v2/slack.html "created*" (title is "*RQ-n created*")
- proto:slack-v2/slack.html "Assigned to"
- proto:slack-v2/slack.html "Not assigned yet"
- proto:slack-v2/slack.html "View in Clavia"
- proto:slack-v2/slack.html "Updates will follow in this thread. Reply here to add anything."

Update lines (S9-S11)
- proto:slack-v2/slack.html "has picked this up*"
- proto:slack-v2/slack.html "*In progress*"
- proto:slack-v2/slack.html "is working on it."
- proto:slack-v2/slack.html "*Waiting on you*" / "has a question above." (defined, not posted)
- proto:slack-v2/slack.html "*Completed*" / "has closed this in Clavia."
- proto:slack-v2/slack.html "*Cancelled*" / "This request was cancelled in Clavia."
- proto:slack-v2/slack.html "*Back in the queue*" / "A lawyer will pick it up shortly." (defined, not posted)
- proto:slack-v2/slack.html "*Signed by both sides*" / "The signed copy is saved in Clavia."
- proto:slack-v2/slack.html "*Message from"
- proto:slack-v2/slack.html "shared version"

Replies in the joined thread (S12, S13)
- proto:slack-v2/slack.html "Sent your answer to"
- proto:slack-v2/slack.html "Added this to"
- proto:slack-v2/slack.html "Thanks. I’ve added this to"
- proto:slack-v2/slack.html "is still the requester, so questions from legal go to them."
- proto:slack-v2/slack.html "Anything you need on"
- proto:slack-v2/slack.html "You’re welcome."

Edit / delete (S14)
- proto:slack-v2/slack.html "is already with legal, so editing this message doesn’t change it. If something has changed, reply in this thread and I’ll add it."
- proto:slack-v2/slack.html "This message was deleted."
- proto:slack-v2/slack.html "Edit message"

Answered question, hello, status (S15-S17)
- proto:slack-v2/slack.html "If you’d like a lawyer to look at it, just say so here."
- proto:slack-v2/slack.html "Source:"
- proto:slack-v2/slack.html "Hi Riya, how can I help? I can answer a legal question, or take a request like an NDA, a contract review or a DPA." (sample name Riya)
- proto:slack-v2/slack.html "I can take a legal request (an NDA, a contract to review, a DPA) or answer a legal question. Write it the way you would to a colleague, or use the request form."
- proto:slack-v2/slack.html "Here’s where your request is:"
- proto:slack-v2/slack.html "Here’s where your requests are:"
- proto:slack-v2/slack.html "Waiting for a lawyer"
- proto:slack-v2/slack.html "not started yet"
- proto:slack-v2/slack.html "You don’t have any requests with legal yet. Tell me what you need, or use the request form."

DM to Clavia (S18)
- proto:slack-v2/slack.html "Send your legal requests and questions here. Clavia opens a request for legal, or answers right away if it can."
- proto:slack-v2/slack.html "I’m Clavia*"
- proto:slack-v2/slack.html "Ask me a legal question or send me a request here, or mention @Clavia in any channel I’m in."
- proto:slack-v2/slack.html "Notification settings"
- proto:slack-v2/slack.html "Clavia isn’t listening in this channel. Message Clavia directly, or use the request form."

Out of scope (N1-N5), for the features that own them
- Settings: "Choose what I send you.", "Updates on my requests", "Every update", "Only what needs me", "Also send me", "Approvals asked of me", "Reminders for obligations I own", "New assignments", "Replies on requests I own", "Daily digest", "Digest time", "Notification settings saved"
- Approvals: "Approval requested", "Still awaiting your approval", "Asked by", "Approve", "Reject", "Comment", "What would need to change", "The approval stays open.", "Logged on the request"
- Assignment: "New assignment", "Open in Clavia"
- Digest: "Good morning,", "Below is your daily digest of tasks for", "From / waiting on", "Nothing needs you today."
- Obligations: "Mark done", "Snooze", "Reassign", "Mark as done", "What was done", "Attach proof", "Snooze reminder", "Remind me again", "Tomorrow at 9:00 AM", "New owner", "Reminders have stopped."
