---
slice: slice.google-docs-add-on-sidebar
kind: questions
made_by: make-decisions
date: 2026-11-27
skill_version: git:37cdd11a5 files:882d9a07
---

# Questions for the person: slice.google-docs-add-on-sidebar

Five questions are open, all one-way doors. One is at level main (who may write to Google from the
sidebar); four are at level edge, and the feature is at depth small, so those four do not hold the
feature's first depth back. While nobody answers, each waits: no Apply, Undo or Accept changes ships
without the role check, no stored run is erased or moved, a half-done write keeps today's engine, an Ask
chat keeps today's keep, and the add-on stays a Private install in unifyapps.com.

Already answered, not asked again (a person's book decision):
- q.google-docs-add-on-run-playbook-where-a-run-is-kept: dec.2026-11-26.a-google-docs-run-is-kept-as-the-word-pane-keeps-it
- q.google-docs-add-on-run-playbook-what-erases-a-run: dec.2026-11-26.a-google-docs-run-is-erased-after-90-days
- q.google-docs-add-on-sign-in-in-the-sidebar: dec.2026-11-26.the-google-docs-sidebar-signs-in-by-pop-up-and-token
- q.google-docs-add-on-ask-clavia-where-a-chat-is-kept: dec.2026-11-26.a-google-docs-ask-chat-stays-out-of-history

Decided by the agent (two-way): q.google-docs-add-on-apply-suggestion-places-google-refuses
(dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call) and
q.google-docs-add-on-erase-a-run-how-often (dec.2026-11-27.the-google-docs-run-erase-runs-once-a-day).

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.google-docs-add-on-google-writes-role-check | google-docs-add-on.apply-suggestion.k.google-writes-skip-the-role-check | the add-on checks the person's Clavia token and Legal access role with the platform before every write, and refuses the write without them | wait |
| 1 | q.google-docs-add-on-apply-suggestion-a-write-half-done | google-docs-add-on.apply-suggestion.k.write-unconfirmed, google-docs-add-on.apply-suggestion.k.comment-refused-after-the-suggestion | the card reads the Doc back and shows what landed | wait |
| 1 | q.google-docs-add-on-erase-a-run-runs-stored-as-word | google-docs-add-on.erase-a-run.k.runs-already-stored-as-word | erase them once, before the erase timer ships | wait |
| 1 | q.google-docs-add-on-ask-clavia-erase-a-chat | google-docs-add-on.ask-clavia.k.a-chat-outlives-the-run-erase | as a run is: after 90 days with no turn on that Doc, or when the person's account is removed | wait |
| 1 | q.google-docs-add-on-install-for-customers | google-docs-add-on.r.how-customers-domains-get-it | Unlisted Marketplace app, installed by each customer's admin | wait |
| 2 | q.google-docs-add-on-erase-a-run-how-soon-after-removal | google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed | on the erase timer's next daily run, so within a day of the removal | wait |

## q.google-docs-add-on-google-writes-role-check

```question
id: q.google-docs-add-on-google-writes-role-check
slice: slice.google-docs-add-on-sidebar
cases: [google-docs-add-on.apply-suggestion.k.google-writes-skip-the-role-check, hp.google-writes-skip-role-check]
ask: You decided only the Legal access role may apply, undo and settle from the Google Docs sidebar, checked on the server for every call (dec.2026-11-26.only-the-legal-access-role-uses-the-google-docs-sidebar). But those writes go from the sidebar page straight to Google through the add-on's own Apps Script, and no Clavia server sits on that path: today the add-on checks no Clavia sign-in and no Legal role before it writes. How should the server check hold there?
options: [the add-on checks the person's Clavia token and Legal access role with the platform before every write, and refuses the write without them | the add-on checks the token and role once when the sidebar opens, and the sidebar page guards each write after that | the book's rule is reworded: only run, Edit with AI and Ask are checked on the server, and Google's own access to the Doc guards the writes]
recommended: the add-on checks the person's Clavia token and Legal access role with the platform before every write, and refuses the write without them
default_if_no_answer: wait
reference: pm:answers.md "only people with the Legal access role, checked on the server for every call, as on a request's document"
reference_option: the add-on checks the person's Clavia token and Legal access role with the platform before every write, and refuses the write without them
door: one-way
door_tests:
- stored data: no, nothing new is stored; the token the add-on keeps is the decided one
- people part way: yes, a person who loses the Legal role keeps writing from cards already drawn today; the recommended option stops those writes
- deletes data: no, nothing is removed
- sends to real people: no, the writes go to the Google Doc as today; only whether they are let through changes
- money: no, nothing is charged
- law or privacy: no, no new data is read or kept
- permissions: yes, it decides who may write to a Google Doc from the sidebar, and the third option rewords a rule the person decided
blocks: [google-docs-add-on.apply-suggestion.k.google-writes-skip-the-role-check]
who: [product, engineering]
level: main
batch: 1
status: open
answer: none
```

### 1. Restate the case
Priya held the Legal access role and ran the Mutual NDA playbook in the Google Docs sidebar. An admin takes
the role away. With the sidebar still open, Priya presses Apply as tracked change on the Term card. Today the
write goes from the page through the add-on's claviaBatchUpdate to Google, and nothing checks her role. Row:
google-docs-add-on.apply-suggestion.k.google-writes-skip-the-role-check. Hard part: hp.google-writes-skip-role-check.

### 2. Who is hurt, and how many
Every person who loses the Legal access role while a sidebar is open, and anyone who calls the add-on's
write with no Clavia sign-in. Unknown: count on the tenant. Up to 20 people at once use the sidebar
(pm:answers.md "up to 200 runs a day and 20 people at once").

### 3. What the reference product does
The PM is the reference: pm:answers.md "only people with the Legal access role, checked on the server for every
call, as on a request's document". It says every call is checked on the server. It does not say which server
when the write goes to Google, not to Clavia.

### 4. What our code does today
google-docs-add-on.r.who-may-use-the-sidebar asks the server check on every call. The page writes through the
add-on: fe:gdocs/googleDocsHost.ts "apply: async (args) => (watched ? applyClause". The add-on's write checks only
the kind and count of requests, and its allow-list also takes rejectSuggestion, which the sidebar never offers.

### 5. Options
1. The add-on checks the Clavia token and Legal role with the platform before every write (recommended; the
   PM's own words).
2. The add-on checks once when the sidebar opens, and the page guards each write after that.
3. Reword the rule: only run, Edit with AI and Ask are checked on the server; Google's own access guards writes.

### 6. Cost to people part way through
Priya, with cards drawn before her role went: under option 1 her next Apply, Undo or Accept is refused with
the reason; under option 2 she keeps writing until she reopens the sidebar; under option 3 she keeps writing
as long as she can edit the Doc in Google.

### 7. Data shape and undo
Nothing is stored under any option. A write let through lands in a Google Doc the other side reads, under
Priya's Google name, and the app cannot take it back. The check itself can be changed by a redeploy.

### 8. Law and privacy
n/a: no new personal data is read or kept; this is a permissions door, not a privacy one.

### 9. Pick and why
Recommended: option 1. It is the PM's rule as written, and the only one that stops a person who lost the role.
Pre-mortem: it failed 3 months later because each write waited on a platform call and the 60 s write limit was
passed. Guard: the check is one light call, and the proof times it.

### 10. Proof that it works
Given Priya ran the Mutual NDA playbook in the sidebar in a test Google Doc, and her Legal access role is then
taken away
When she presses Apply as tracked change on the Term card
Then the card shows the reason the write was refused, and the Doc has no new suggestion

## q.google-docs-add-on-apply-suggestion-a-write-half-done

```question
id: q.google-docs-add-on-apply-suggestion-a-write-half-done
slice: slice.google-docs-add-on-sidebar
cases: [google-docs-add-on.apply-suggestion.k.write-unconfirmed, google-docs-add-on.apply-suggestion.k.comment-refused-after-the-suggestion, hp.unconfirmed-write, hp.comment-fails-after-suggestion]
ask: Two Google writes can end half done in a Doc the other side reads. A write Google does not answer within 60 s may have landed with no ids for Undo, and a second Apply could write the wording twice. In Apply with comment, the suggestion can go in and the comment be refused. What does the card do?
options: [the card reads the Doc back and shows what landed: an unconfirmed write keeps Apply off until the read-back, and a refused comment shows the suggestion as applied with Add comment open and the reason | take the suggestion back when its comment is refused, and treat an unconfirmed write as not written | show a plain error and leave the card as it was]
recommended: the card reads the Doc back and shows what landed: an unconfirmed write keeps Apply off until the read-back, and a refused comment shows the suggestion as applied with Add comment open and the reason
default_if_no_answer: wait
reference: pm:answers.md "Apply with comment writes the suggestion and a comment anchored to the clause, in the words the person types in a box on the card, as Word"
reference_option: the card reads the Doc back and shows what landed: an unconfirmed write keeps Apply off until the read-back, and a refused comment shows the suggestion as applied with Add comment open and the reason
door: one-way
door_tests:
- stored data: no, nothing new is stored in the app
- people part way: yes, a person part way through an apply ends with a suggestion and no comment, or a write that may have landed; each option leaves them a different Doc
- deletes data: no, under the recommended option nothing is taken out; the second option takes a suggestion back out of the Doc
- sends to real people: yes, the Doc is read by the other side, and the second and third options can leave the wording twice or a suggestion with no comment in it
- money: no, nothing is charged
- law or privacy: no, no new data is read or kept
- permissions: no, the same people may apply
blocks: [google-docs-add-on.apply-suggestion.k.write-unconfirmed, google-docs-add-on.apply-suggestion.k.comment-refused-after-the-suggestion]
who: [product, engineering]
level: edge
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana presses Apply with comment on the Term card of the Northwind NDA. Case A: Google does not answer the
write within 60 s. Case B: the suggestion goes in, and the comment's write is refused. Rows:
google-docs-add-on.apply-suggestion.k.write-unconfirmed and
google-docs-add-on.apply-suggestion.k.comment-refused-after-the-suggestion. Hard parts: hp.unconfirmed-write,
hp.comment-fails-after-suggestion.

### 2. Who is hurt, and how many
Ana, and the other side who reads the shared Doc. Unknown: count on the tenant; each slow Apps Script call or
refused comment is one case, out of up to 200 runs a day.

### 3. What the reference product does
The PM is the reference: pm:answers.md "Apply with comment writes the suggestion and a comment anchored to the
clause, in the words the person types in a box on the card, as Word". It says both go in. It is silent on a
write that ends half way; Word does both as one operation, so the Word pane never meets this.

### 4. What our code does today
fe:gdocs/engine/apply.ts "if (failure === 'unanswered') return { status: 'unsafe', afterWrite: true, code: 'unconfirmed', reason: why };"
ends an unanswered write as unsafe with no ids for Undo. fe:gdocs/engine/apply.ts "if (run.mode.wantComment && region.length) {"
writes the comment in a batch of its own after the suggestion.

### 5. Options
1. Read the Doc back and show what landed; Apply stays off until then; a refused comment shows the suggestion
   as applied with Add comment open and the reason (recommended).
2. Take the suggestion back when its comment is refused, and treat an unconfirmed write as not written.
3. A plain error, the card left as it was.

### 6. Cost to people part way through
Ana mid-apply: under option 1 she sees what is in the Doc and can add the comment again; under option 2 a
take-back can itself fail, and an unconfirmed write pressed again can put the wording in twice; under option 3
she may press Apply again and write it twice, and the other side reads a suggestion with no reason.

### 7. Data shape and undo
Nothing is stored in the app. What lands in the Doc is read by the other side and cannot be called back from
the app once seen. Option 2 takes a suggestion out of a Doc others may already have read.

### 8. Law and privacy
n/a: no new personal data is read or kept; the Doc's words are the same under every option.

### 9. Pick and why
Recommended: option 1. It never writes twice and tells Ana the truth about the Doc.
Pre-mortem: it failed 3 months later because the read-back itself timed out and Apply stayed off for good.
Guard: after a failed read-back the card offers Re-read, and says the wording may already be in the Doc.

### 10. Proof that it works
Given a test Google Doc in unifyapps.com and a run with a Term card, and the add-on set to drop the answer of
the next write
When Ana presses Apply as tracked change, waits for the card, and presses Apply again
Then the Doc holds the new Term wording once, and the card shows it as applied

## q.google-docs-add-on-erase-a-run-runs-stored-as-word

```question
id: q.google-docs-add-on-erase-a-run-runs-stored-as-word
slice: slice.google-docs-add-on-sidebar
cases: [google-docs-add-on.erase-a-run.k.runs-already-stored-as-word, hp.old-word-runs-outlive-erase]
ask: Every Google Docs run made so far was stored as a Word run (source word), because source google is not built yet. Once it is, those old rows are never replaced by a new run and never picked by the 90-day erase, so their clause words stay for good. They exist only in unifyapps.com test use today. What happens to them?
options: [erase them once, before the erase timer ships: every run stored as word whose document is a Google Doc address | mark them source google once, so the 90-day erase takes them in turn | leave them as they are]
recommended: erase them once, before the erase timer ships: every run stored as word whose document is a Google Doc address
default_if_no_answer: wait
reference: silent: what happens to Google Docs runs stored as Word runs before source google
searched: [source word, stored as word, old runs, erase once, Google Doc address]
read:
- pm:request-2026-11-26-google-docs-add-in.md
- pm:answers.md
reference_option: none
door: one-way
door_tests:
- stored data: yes, the second option rewrites the source of stored rows, a data move
- people part way: no, a run puts nobody into a wait
- deletes data: yes, the recommended option erases stored runs and their review clause rows for good
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the rows hold clause words kept against GDPR Art. 17 under the third option
- permissions: no, nobody may do more or less
blocks: [google-docs-add-on.erase-a-run.k.runs-already-stored-as-word]
who: [product, engineering]
level: edge
batch: 1
status: open
answer: none
```

### 1. Restate the case
Vinay ran the Mutual NDA playbook in a test Google Doc last week; it was stored as an OBJ_lb_contract with
source word. Once source google ships, his next run makes a new source google row, and the old row is never
replaced or erased. Row: google-docs-add-on.erase-a-run.k.runs-already-stored-as-word. Hard part:
hp.old-word-runs-outlive-erase.

### 2. Who is hurt, and how many
Only unifyapps.com testers; the add-on is a Private install there
(dec.2026-11-27.the-google-docs-add-on-is-private-to-unifyapps-for-testing). Unknown: count on the tenant, the
OBJ_lb_contract rows with source word whose document is a docs.google.com address.

### 3. What the reference product does
silent. pm:answers.md settles the erase of a run marked source google; neither it nor
pm:request-2026-11-26-google-docs-add-in.md names runs stored before that.

### 4. What our code does today
be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_45.json "if (src.isEmpty()) src = 'word'": a run with no
source is stored as a Word run. google-docs-add-on.run-playbook.r.where-a-run-is-kept says source google.

### 5. Options
1. Erase them once, before the erase timer ships (recommended).
2. Mark them source google once, so the 90-day erase takes them in turn.
3. Leave them.

### 6. Cost to people part way through
None: a run puts nobody into a wait. A tester's next run makes a new source google row under every option.

### 7. Data shape and undo
Option 1 erases rows for good. Option 2 is a data move that rewrites the source of stored rows; it cannot be
undone by old code. Option 3 keeps rows nothing ever erases.

### 8. Law and privacy
GDPR Art. 17: the clause words must not outlive the reader's use of them
(google-docs-add-on.keep.a-run-and-the-document-text). Option 3 breaks that duty for these rows.

### 9. Pick and why
Recommended: option 1. Test rows only, so nothing a customer needs is lost, and nothing is left outside the
erase.
Pre-mortem: it failed because a Word run on a document whose address only looked like a Google Doc was erased.
Guard: the one-off erase picks only docs.google.com/document addresses, and lists the rows for a person before
it runs.

### 10. Proof that it works
Given in the test workspace two OBJ_lb_contract rows with source word, one for a docs.google.com document and
one for a SharePoint Word document
When the one-off erase runs
Then the Google Doc row and its review clause rows are gone, and the Word row and its review clause rows are
still there

## q.google-docs-add-on-ask-clavia-erase-a-chat

```question
id: q.google-docs-add-on-ask-clavia-erase-a-chat
slice: slice.google-docs-add-on-sidebar
cases: [google-docs-add-on.ask-clavia.k.a-chat-outlives-the-run-erase, hp.ask-chat-never-erased]
ask: An Ask chat in the Google Docs sidebar quotes the Doc's words and is kept for the person alone, per Doc address, and left out of History. No rule erases it, though the same clause words in a run are erased after 90 days with no run, or when the reader's account is removed (GDPR Art. 17), and the person has no list in which to find and delete it. When is a sidebar chat erased?
options: [as a run is: after 90 days with no turn on that Doc, or when the person's account is removed | only when the person's account is removed | never: it is kept as the app's other chats are]
recommended: as a run is: after 90 days with no turn on that Doc, or when the person's account is removed
default_if_no_answer: wait
reference: silent: when a sidebar Ask chat, kept in the chat's turns, is erased
searched: [chat erased, Ask chat, kept nowhere but in the chat's turns, 90 days, account is removed]
read:
- pm:request-2026-11-26-google-docs-add-in.md
- pm:request-2026-11-10-doc-playbook-ask.md
- pm:answers.md
reference_option: none
door: one-way
door_tests:
- stored data: no, the chat's turns are stored as today; only when they go changes
- people part way: yes, a person with a chat they come back to after 90 days finds it gone under the recommended option
- deletes data: yes, the recommended option erases chats for good
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the chat holds a contract's quoted words and names, personal data kept against GDPR Art. 17
- permissions: no, nobody may do more or less
blocks: [google-docs-add-on.ask-clavia.k.a-chat-outlives-the-run-erase]
who: [product]
level: edge
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana asks "What is the notice period?" in the sidebar's Ask tab on the Northwind NDA. The answer quotes the
Termination clause. Her chat is kept for her, out of History. No rule ever erases it. Row:
google-docs-add-on.ask-clavia.k.a-chat-outlives-the-run-erase. Hard part: hp.ask-chat-never-erased.

### 2. Who is hurt, and how many
Each person who asks in the sidebar, and each person named in the quoted words. Up to 20 people at once use the sidebar (pm:answers.md "up to 200 runs a day and 20 people at once"); the count of kept chats is unknown: count on the tenant.

### 3. What the reference product does
The PM is the reference: pm:answers.md "sent to the platform's agent for the turn only, and kept nowhere but in
the chat's turns". The text is kept in the chat's turns; no answer says when those go. The reference has no
option for this, so reference_option is none.

### 4. What our code does today
fe:gdocs/ask/GoogleAsk.tsx "keepOnlyThisDocumentsChat(GOOGLE_CHAT_KEY, doc.url)": the sidebar keeps only the chat's
id; the turns live in the platform's chat store. google-docs-add-on.ask-clavia.r.where-the-chat-is-kept names
no erase.

### 5. Options
1. As a run is: after 90 days with no turn on that Doc, or when the account is removed (recommended).
2. Only when the account is removed.
3. Never, as the app's other chats.

### 6. Cost to people part way through
Ana, back on the NDA after 100 days: under option 1 she starts a new chat; under options 2 and 3 her old chat
comes back.

### 7. Data shape and undo
Options 1 and 2 erase chat turns for good; they cannot come back. Option 3 keeps them; it can still be changed
to an erase later.

### 8. Law and privacy
GDPR Art. 17: the same clause words in a run go after 90 days (google-docs-add-on.keep.a-run-and-the-document-text);
a chat kept for good, with no list to find it in, outlives that duty.

### 9. Pick and why
Recommended: option 1. It keeps the chat's words to the same end as the run's.
Pre-mortem: it failed because the platform's chat store has no erase by age. Guard: the build checks the chat
store's erase first, and if none exists, this comes back to the person.

### 10. Proof that it works
Given in a test workspace Ana's sidebar chat on a test Google Doc had its last turn 91 days ago
When the erase timer makes its daily run
Then Ana opens the Ask tab on that Doc and sees a new, empty chat, and the old chat's turns are gone from the
chat store

## q.google-docs-add-on-install-for-customers

```question
id: q.google-docs-add-on-install-for-customers
slice: slice.google-docs-add-on-sidebar
cases: [hp.scope-and-install]
ask: The add-on is a Private install in unifyapps.com for testing (dec.2026-11-27.the-google-docs-add-on-is-private-to-unifyapps-for-testing). A Private Marketplace app reaches only the publisher's own domain. How does a customer's Google Workspace domain get it?
options: [Unlisted: UnifyApps publishes it once as an Unlisted Marketplace app, after Google's OAuth verification and Marketplace review, and each customer's Google Workspace admin installs it for their domain | customer-hosted: each customer deploys it from its own Google Cloud project, Private to its own domain | a public Google Workspace Marketplace listing, after Google's verification]
recommended: Unlisted: UnifyApps publishes it once as an Unlisted Marketplace app, after Google's OAuth verification and Marketplace review, and each customer's Google Workspace admin installs it for their domain
default_if_no_answer: wait
reference: pm:answers.md "a private install: each customer's Google Workspace admin installs it for their own domain, with no public listing"
reference_option: Unlisted: UnifyApps publishes it once as an Unlisted Marketplace app, after Google's OAuth verification and Marketplace review, and each customer's Google Workspace admin installs it for their domain
door: one-way
door_tests:
- stored data: no, nothing in the app is stored differently
- people part way: no, nobody outside unifyapps.com has it yet
- deletes data: no, nothing is removed
- sends to real people: yes, publishing to Google's Marketplace and its review is a write to another system that UnifyApps cannot take back
- money: no, Google charges no listing fee
- law or privacy: yes, each customer grants the `documents` scope over their people's Google Docs, under Google's OAuth verification
- permissions: yes, it decides who may install the add-on and in which domains
blocks: [google-docs-add-on.r.how-customers-domains-get-it]
who: [product]
level: edge
batch: 1
status: open
answer: none
```

### 1. Restate the case
Acme's Google Workspace admin wants the add-on for Acme's lawyers. Today it is a Private install that only
unifyapps.com reaches. Hard part: hp.scope-and-install. The book question is open in
prd/part-7-contracts/google-docs-add-on/00-about.md; this is the same question, asked of the same person.

### 2. Who is hurt, and how many
Every customer domain: 0 have the add-on today, since only unifyapps.com reaches it. The count of customers who want it is unknown: count on the tenant list.

### 3. What the reference product does
The PM is the reference: pm:answers.md "a private install: each customer's Google Workspace admin installs it for
their own domain, with no public listing". A Private app cannot reach another domain, so the words point to
the Unlisted route: no public listing, and each customer's admin installs it.

### 4. What our code does today
google-docs-add-on.r.how-it-is-installed: a Private install in unifyapps.com only
(dec.2026-11-27.the-google-docs-add-on-is-private-to-unifyapps-for-testing).

### 5. Options
1. Unlisted, published once by UnifyApps, after Google's OAuth verification and review (recommended).
2. Customer-hosted: each customer deploys its own copy, Private to its own domain.
3. A public Marketplace listing.

### 6. Cost to people part way through
None: nobody outside unifyapps.com has it. Testers in unifyapps.com keep the Private install under every
option.

### 7. Data shape and undo
Nothing in the app is stored differently. A Marketplace listing and Google's review sit with Google and cannot
be called back by a redeploy. A customer-hosted copy is many copies to update.

### 8. Law and privacy
Google's OAuth verification of the sensitive `documents` scope
(dec.2026-11-27.the-google-docs-add-on-asks-for-the-documents-scope); GDPR: each customer is the controller of
its people's Docs.

### 9. Pick and why
Recommended: option 1. It is the closest to the PM's words and keeps one copy.
Pre-mortem: it failed because Google's verification took months. Guard: start the verification as soon as the
person answers.

### 10. Proof that it works
Given the add-on is published Unlisted and a test customer domain's admin installs it for that domain
When a person in that domain opens a Google Doc and opens Clavia from the Extensions menu
Then the sidebar opens and asks them to sign in

## q.google-docs-add-on-erase-a-run-how-soon-after-removal

```question
id: q.google-docs-add-on-erase-a-run-how-soon-after-removal
slice: slice.google-docs-add-on-sidebar
cases: [hp.erase-rate-and-last-run]
ask: You decided a reader's Google Docs runs are erased when the reader's account is removed (dec.2026-11-26.a-google-docs-run-is-erased-after-90-days). How soon after the removal must they be gone? The erase timer runs once a day (dec.2026-11-27.the-google-docs-run-erase-runs-once-a-day), so the clause words of a removed person's runs could stay up to a day.
options: [on the erase timer's next daily run, so within a day of the removal | at the removal itself, by a run the removal starts, so within minutes | within a week, on a weekly sweep]
recommended: on the erase timer's next daily run, so within a day of the removal
default_if_no_answer: wait
reference: silent: how soon after an account is removed its runs are erased
searched: [account is removed, how soon, within a day, erase timer]
read:
- pm:request-2026-11-26-google-docs-add-in.md
- pm:answers.md
reference_option: none
differs_from_reference: the reference is silent on the timing; the recommended option is the soonest the decided daily timer gives with no new trigger
door: one-way
door_tests:
- stored data: no, no field is added
- people part way: no, a removed person has no run going
- deletes data: yes, it sets when a removed person's runs are erased for good
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, it sets how long a removed person's clause words outlive their account (GDPR Art. 17)
- permissions: no, nobody may do more or less
blocks: [google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed]
who: [product]
level: edge
batch: 2
status: open
answer: none
```

### 1. Restate the case
Raj, a lawyer who ran the Mutual NDA playbook in the Google Docs sidebar, leaves and his account is removed. His
runs must be erased (google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed); the question is how
soon. Hard part: hp.erase-rate-and-last-run.

### 2. Who is hurt, and how many
Each removed reader with Google Docs runs; today only `unifyapps.com` testers, a handful of accounts
(dec.2026-11-27.the-google-docs-add-on-is-private-to-unifyapps-for-testing).

### 3. What the reference product does
silent. pm:answers.md says a run is erased when the reader's account is removed, and names no time.

### 4. What our code does today
Nothing erases a run today: google-docs-add-on.erase-a-run is not built (ours: no-code-yet).

### 5. Options
1. On the erase timer's next daily run, so within a day (recommended).
2. At the removal itself, by a run the removal starts, so within minutes.
3. Within a week, on a weekly sweep.

### 6. Cost to people part way through
None: a removed person has no run going.

### 7. Data shape and undo
No field is added. Every option erases for good; none can be undone.

### 8. Law and privacy
GDPR Art. 17: erasure without undue delay. A day meets it; a week is harder to defend.

### 9. Pick and why
Recommended: option 1. It needs no new trigger on account removal, and a day is without undue delay.
Pre-mortem: it failed because the timer did not run one day and the words stayed two days. Guard: the timer
takes every removed reader's runs, not only those removed since its last run.

### 10. Proof that it works
Given Raj has one Google Docs run with its review clause rows, and his account is removed
When the erase timer runs next
Then none of Raj's runs or their review clause rows remain, and Ana's run is still there

