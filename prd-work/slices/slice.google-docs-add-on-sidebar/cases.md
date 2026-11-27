---
id: cases.google-docs-add-on-sidebar
kind: cases
slice: slice.google-docs-add-on-sidebar
change: chg.2026-11-27.google-docs-add-on-sidebar
status: draft
skill_version: git:37cdd11a5 files:882d9a07
---

# Cases: slice.google-docs-add-on-sidebar

## 1. What changes
build the Google Docs sidebar the book describes; the code follows the book where it differs today

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| google-docs-add-on.apply-suggestion | google-docs-add-on | domain | chg names google-docs-add-on.apply-suggestion | yes |
| google-docs-add-on.ask-clavia | google-docs-add-on | domain | chg names google-docs-add-on.ask-clavia | yes |
| google-docs-add-on.erase-a-run | google-docs-add-on | domain | chg names google-docs-add-on.erase-a-run | yes |
| google-docs-add-on.run-playbook | google-docs-add-on | domain | writes google-docs-add-on.history.run | yes |
| google-docs-add-on.undo-suggestion | google-docs-add-on | domain | writes google-docs-add-on.history.run | yes |
| google-docs-add-on.settle-their-suggestion | google-docs-add-on | domain | writes google-docs-add-on.history.run | yes |
| google-docs-add-on.refine-suggestion | google-docs-add-on | domain | chg names google-docs-add-on.refine-suggestion | yes |
| google-docs-add-on.sign-in | google-docs-add-on | domain | chg names google-docs-add-on.sign-in | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| google-docs-add-on.apply-suggestion~google-docs-add-on.history.run | history | google-docs-add-on.history.run | copies nothing; personal none | keep | after the change an apply still goes to the Google engine only and writes no row of the app's own, as google-docs-add-on.history.run and dec.2026-11-26.a-google-docs-sidebar-writes-no-history-in-the-app say | none | two-way | fe:gdocs/googleDocsHost.ts "apply: async (args) => (watched ? applyClause" |
| google-docs-add-on.run-playbook~google-docs-add-on.history.run | history | google-docs-add-on.history.run | copies nothing; personal none | keep | after the change a run writes only its OBJ_lb_contract and review clause rows, which are the run and not a record of it, so it copies no field anywhere, as google-docs-add-on.history.run says | none | two-way | see google-docs-add-on.history.run |
| google-docs-add-on.undo-suggestion~google-docs-add-on.history.run | history | google-docs-add-on.history.run | copies nothing; personal none | keep | after the change an undo still goes to the Google engine only and writes no row of the app's own, as google-docs-add-on.history.run says | none | two-way | fe:gdocs/googleDocsHost.ts "return asWordUndo(await undoApply({ clause" |
| google-docs-add-on.settle-their-suggestion~google-docs-add-on.history.run | history | google-docs-add-on.history.run | copies nothing; personal none | keep | after the change an accept or reject of their suggestion goes to the Google engine only and writes no row of the app's own, as google-docs-add-on.history.run says | none | two-way | fe:gdocs/googleDocsHost.ts "await settleTheirs({ clause, records, mode" |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| google-docs-add-on.apply-suggestion.k.google-writes-skip-the-role-check | other | the add-on's claviaBatchUpdate in Code.gs, the path Apply, Undo and Accept changes take to Google | n/a: google-docs-add-on.r.who-may-use-the-sidebar says the server refuses apply, undo and settle on every call | unknown | the rule is decided (dec.2026-11-26.only-the-legal-access-role-uses-the-google-docs-sidebar), but Apply, Undo and Accept changes go from the page to Google through Code.gs claviaBatchUpdate, which reads no Clavia token and checks no Legal access role, and its allow-list also takes rejectSuggestion though the sidebar offers no Reject. A person who loses the Legal role keeps writing from cards already drawn. How the server check is held on a path no Clavia server sits on is a permissions door (hp.google-writes-skip-role-check) | q.google-docs-add-on-google-writes-role-check | one-way | see google-docs-add-on.r.who-may-use-the-sidebar |
| google-docs-add-on.run-playbook.k.source-google-in-four-places | other | OBJ_lb_contract source field, review automation _45, the page's run type and reviewLookupFilter | n/a: google-docs-add-on.run-playbook.r.where-a-run-is-kept says source google | keep | a build task, not a new question: the stored value is decided (dec.2026-11-26.a-google-docs-run-is-kept-as-the-word-pane-keeps-it). The field's options, _45's source check and its empty-means-word default, the page's type and the lookup's word default must take google together, or a Google run is refused or never found by the progress poll (hp.source-google-four-places). Answer: follows dec.2026-11-26.a-google-docs-run-is-kept-as-the-word-pane-keeps-it: a Google run is stored and found as source google, so the field options, the source check of _45, the page's run type and reviewLookupFilter all take google together | q.google-docs-add-on-run-playbook-where-a-run-is-kept | one-way | fe:data/wordPlaybooks.ts "export function reviewLookupFilter({ documentHash, playbookKey, userId, since, source = 'word' }: ReviewLookup) {" |
| google-docs-add-on.erase-a-run.k.runs-already-stored-as-word | other | the Google runs this branch already stored on OBJ_lb_contract as source word | n/a: the book says nothing of runs stored before source google | unknown | every Google run made so far is stored as source word (t.14). After source google ships they are never replaced by the next run, since the key holds the source, and never found by an erase that picks source google, so their clause words outlive the 90-day rule (dec.2026-11-26.a-google-docs-run-is-erased-after-90-days). Erasing or moving stored rows is a one-way door (hp.old-word-runs-outlive-erase) | q.google-docs-add-on-erase-a-run-runs-stored-as-word | one-way | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_45.json "if (src.isEmpty()) src = 'word'" |
| google-docs-add-on.erase-a-run.k.more-than-one-page | other | every Google run and its review clause rows older than 90 days | n/a: google-docs-add-on.erase-a-run.r.after-90-days-with-no-run says however many there are | cascade | a build task, not a new question: the rule is decided, however many there are (dec.2026-11-26.a-google-docs-run-is-erased-after-90-days). The only delete next to it in _45 takes one page of 500 review clause rows, and 90 days of runs at the load target come to tens of thousands. The erase must page until none is left (hp.erase-reads-one-page). Answer: follows dec.2026-11-26.a-google-docs-run-is-erased-after-90-days: the erase takes every Google run past 90 days with its review clause rows, page after page until none is left, not one page of 500 | q.google-docs-add-on-run-playbook-what-erases-a-run | one-way | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_45.json "storage_by_unifyapps_delete_records" |
| google-docs-add-on.run-playbook.k.two-people-on-one-doc | other | another person's run, apply or accept on the same Google Doc | n/a: google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar keeps each person's run their own | block | after the change each person keeps their own run, and a card whose clause another person changed since that run is refused with the reason, as google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused says; an Accept on a suggestion already settled by someone else is told as gone, as google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone says | none | two-way | see google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused |
| google-docs-add-on.undo-suggestion.k.sidebar-closed-or-reloaded | other | the suggestion ids and the copy the sidebar holds in memory for Undo | n/a: google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back holds Undo while the sidebar is open | keep | after a close or reload the card no longer offers Undo, since Undo lasts while the sidebar is open (google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back); the suggestion and comment stay in the Doc, where Google's own reject takes them out | none | two-way | see google-docs-add-on.settle-their-suggestion.r.undo-an-accept |
| google-docs-add-on.apply-suggestion.k.write-unconfirmed | other | a Google write not answered within 60 s or cut off when the sidebar closes | n/a: the book has no row for a write Google never confirms | unknown | the write may have landed, but it ends unsafe and unconfirmed with no suggestion ids, so Undo cannot take it back and a second press of Apply can write the wording twice into a Doc the other side reads (hp.unconfirmed-write) | q.google-docs-add-on-apply-suggestion-a-write-half-done | one-way | fe:gdocs/engine/apply.ts "if (failure === 'unanswered') return { status: 'unsafe', afterWrite: true, code: 'unconfirmed', reason: why };" |
| google-docs-add-on.apply-suggestion.k.comment-refused-after-the-suggestion | other | the comment batch that follows the suggestion batch in Apply with comment | n/a: google-docs-add-on.apply-suggestion.r.three-ways-to-apply writes the suggestion and the comment | unknown | Apply with comment is two writes; a comment refused after the suggestion went in leaves a suggestion under the person's name with no comment in a Doc the other side reads, half of what the person chose (hp.comment-fails-after-suggestion) | q.google-docs-add-on-apply-suggestion-a-write-half-done | one-way | fe:gdocs/engine/apply.ts "if (run.mode.wantComment && region.length) {" |
| google-docs-add-on.apply-suggestion.k.a-co-editor-types-elsewhere | other | a co-editor's keystroke anywhere in the Google Doc during an apply | n/a: google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused refuses only a changed clause | keep | after the change a co-editor's edit elsewhere does not refuse the apply: on a revision clash the engine reads the Doc again and refuses only when the clause itself changed, as google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused says; the proof of that rule names the clash and the suggest refusal each with its own reason | none | two-way | fe:gdocs/engine/errors.ts "Google's wording for these is not confirmed" |
| google-docs-add-on.sign-in.k.sidebar-origins-per-deployment | other | the add-on's APP_ENV and the page's list of allowed sidebar origins | n/a: google-docs-add-on.r.google-may-frame-the-app lets Google frame the app, and names no origin list (o.03) | block | after the change a hello from a sidebar origin the deployment does not list is still refused and the pane shows Clavia is not connected (google-docs-add-on.sign-in.r.a-signed-out-sidebar); each deployment's build lists its own add-on origin, so QA and UAT both connect | none | two-way | fe:gdocs/config.ts "Both are empty by default, and with no origin listed every hello is refused" |
| google-docs-add-on.sign-in.k.a-token-copy-in-the-frame | other | the page's own copy of the token in the Google Docs frame's local storage | n/a: google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles keeps a token the add-on keeps | clear | a build task, not a new question: the decided way is a token the add-on keeps (dec.2026-11-26.the-google-docs-sidebar-signs-in-by-pop-up-and-token). The page also keeps a copy in the frame and uses it when the add-on holds none, so a sign-out that clears the add-on's property leaves the person signed in. The frame copy goes, or sign-out clears both (hp.token-copy-in-frame). Answer: follows dec.2026-11-26.the-google-docs-sidebar-signs-in-by-pop-up-and-token: the token lives only with the add-on, so the page keeps no copy in the frame, and after sign-out a reload shows the signed-out state | q.google-docs-add-on-sign-in-in-the-sidebar | one-way | fe:gdocs/useSidebar.ts "const kept = hello.token ?? tokenInFrame()" |
| google-docs-add-on.apply-suggestion.k.a-clause-in-a-table-cell | other | a clause in a table cell, a header, a footer, or across two cells or tabs | n/a: google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed names no settled list of places (o.01, o.02) | block | the book's example says a table cell takes no suggestion while the engine tries a cell and holds back only headers and footers, so the code and the book disagree, and only one real Google call on a cell, a header and a footer settles where google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed turns the tracked choices off (o.01, o.02). Decided: dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call. | q.google-docs-add-on-apply-suggestion-places-google-refuses | two-way | fe:gdocs/engine/requests/build.ts "const NO_SUGGEST_PLACES = new Set<Place>(['header', 'footer']);" |
| google-docs-add-on.ask-clavia.k.a-chat-outlives-the-run-erase | other | the Ask chat kept per Google Doc address, holding the Doc's quoted words | n/a: google-docs-add-on.ask-clavia.r.where-the-chat-is-kept keeps it for the person and names no erase | unknown | an Ask chat quotes the Google Doc's words and is kept for the person alone, left out of History, with no rule that erases it, while the same clause words in a run are erased after 90 days (google-docs-add-on.keep.a-run-and-the-document-text, GDPR Art. 17). Keeping or erasing personal data is a privacy door (hp.ask-chat-never-erased) | q.google-docs-add-on-ask-clavia-erase-a-chat | one-way | fe:gdocs/ask/GoogleAsk.tsx "keepOnlyThisDocumentsChat(GOOGLE_CHAT_KEY, doc.url)" |
| google-docs-add-on.ask-clavia.k.back-to-an-earlier-doc | other | the one saved chat key the sidebar shares across every Google Doc | n/a: google-docs-add-on.ask-clavia.r.where-the-chat-is-kept brings a chat back on that same Google Doc | keep | a build task, not a new question: the decided way reopens a chat on that same Google Doc (dec.2026-11-26.a-google-docs-ask-chat-stays-out-of-history), but the sidebar keeps one chat only over one key, so A, then B, then A loses A's chat, the bug class of LB-759 (hp.ask-chat-a-b-a). Answer: follows dec.2026-11-26.a-google-docs-ask-chat-stays-out-of-history: each Google Doc keeps its own chat, so Doc A, then B, then A again shows A's chat, never B's | q.google-docs-add-on-ask-clavia-where-a-chat-is-kept | one-way | fe:ask/savedChat.ts "export function keepOnlyThisDocumentsChat(key: string, chatFor: string) {" |
| google-docs-add-on.ask-clavia.k.selection-polled-all-day | other | the 2 s selection poll, one Apps Script call each, while the Ask tab is open | n/a: google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way names the selection chip and no rate | block | after the change the selection chip of google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way is read only while the Ask tab shows and the sidebar is in use, so a tab left open makes no selection calls and a queued apply does not wait behind them | none | two-way | fe:gdocs/GoogleDocsPane.tsx "const SELECTION_EVERY_MS = 2000" |
| google-docs-add-on.apply-suggestion.k.more-than-200-requests | other | the add-on's cap of 200 requests in one write, which the engine never splits | n/a: the book has no row for a write too large for one Google batch | block | after the change the page counts the requests before it sends, and an apply or Accept changes that needs more than the add-on's 200 is refused before anything lands, with its reason, so no clause is left half changed (google-docs-add-on.apply-suggestion.r.three-ways-to-apply) | none | two-way | see google-docs-add-on.apply-suggestion.r.three-ways-to-apply |

## 8. Questions
```question
id: q.google-docs-add-on-google-writes-role-check
blocks: [google-docs-add-on.apply-suggestion.k.google-writes-skip-the-role-check]
ask: You decided only the Legal access role may apply, undo and settle from the Google Docs sidebar, checked on the server for every call (dec.2026-11-26.only-the-legal-access-role-uses-the-google-docs-sidebar). But those writes go from the sidebar page straight to Google through the add-on's own Apps Script, and no Clavia server sits on that path: today the add-on checks no Clavia sign-in and no Legal role before it writes. How should the server check hold there?
options: [the add-on checks the person's Clavia token and Legal access role with the platform before every write, and refuses the write without them (recommended) | the add-on checks the token and role once when the sidebar opens, and the sidebar page guards each write after that | the book's rule is reworded: only run, Edit with AI and Ask are checked on the server, and Google's own access to the Doc guards the writes]
recommended: the add-on checks the person's Clavia token and Legal access role with the platform before every write, and refuses the write without them
default_if_no_answer: wait: no Apply, Undo or Accept changes ships until this is answered
door: one-way
level: main
who: [product, engineering]
status: open
answer: none
```

```question
id: q.google-docs-add-on-erase-a-run-runs-stored-as-word
blocks: [google-docs-add-on.erase-a-run.k.runs-already-stored-as-word]
ask: Every Google Docs run made so far was stored as a Word run (source word), because source google is not built yet. Once it is, those old rows are never replaced by a new run and never picked by the 90-day erase, so their clause words stay for good. They exist only in unifyapps.com test use today. What happens to them?
options: [erase them once, before the erase timer ships: every run stored as word whose document is a Google Doc address (recommended) | mark them source google once, so the 90-day erase takes them in turn | leave them as they are]
recommended: erase them once, before the erase timer ships: every run stored as word whose document is a Google Doc address
default_if_no_answer: wait: nothing is erased or moved until this is answered
door: one-way
level: edge
who: [product, engineering]
status: open
answer: none
```

```question
id: q.google-docs-add-on-apply-suggestion-a-write-half-done
blocks: [google-docs-add-on.apply-suggestion.k.write-unconfirmed, google-docs-add-on.apply-suggestion.k.comment-refused-after-the-suggestion]
ask: Two Google writes can end half done in a Doc the other side reads. A write Google does not answer within 60 s may have landed with no ids for Undo, and a second Apply could write the wording twice. In Apply with comment, the suggestion can go in and the comment be refused. What does the card do?
options: [the card reads the Doc back and shows what landed: an unconfirmed write keeps Apply off until the read-back, and a refused comment shows the suggestion as applied with Add comment open and the reason (recommended) | take the suggestion back when its comment is refused, and treat an unconfirmed write as not written | show a plain error and leave the card as it was]
recommended: the card reads the Doc back and shows what landed: an unconfirmed write keeps Apply off until the read-back, and a refused comment shows the suggestion as applied with Add comment open and the reason
default_if_no_answer: wait: keep today's behaviour until this is answered
door: one-way
level: edge
who: [product, engineering]
status: open
answer: none
```

```question
id: q.google-docs-add-on-ask-clavia-erase-a-chat
blocks: [google-docs-add-on.ask-clavia.k.a-chat-outlives-the-run-erase]
ask: An Ask chat in the Google Docs sidebar quotes the Doc's words and is kept for the person alone, per Doc address, and left out of History. No rule erases it, though the same clause words in a run are erased after 90 days with no run, or when the reader's account is removed (GDPR Art. 17), and the person has no list in which to find and delete it. When is a sidebar chat erased?
options: [as a run is: after 90 days with no turn on that Doc, or when the person's account is removed (recommended) | only when the person's account is removed | never: it is kept as the app's other chats are]
recommended: as a run is: after 90 days with no turn on that Doc, or when the person's account is removed
default_if_no_answer: wait: keep today's behaviour until this is answered
door: one-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.google-docs-add-on-apply-suggestion-places-google-refuses
blocks: [google-docs-add-on.apply-suggestion.k.a-clause-in-a-table-cell]
ask: Where does Google take no suggestion: a table cell, a header, a footer? The book's example says a table cell takes none; the engine tries a cell and holds back only headers and footers, and it refuses a clause that runs across two cells or tabs, which no book row says. One real call in a Google Doc on a cell, a header and a footer settles it.
options: [make the one real call first, then turn Apply as tracked change and Apply with comment off only where Google refused, and refuse a clause across cells or tabs with its reason (recommended) | follow the book's example now: a cell, a header and a footer take no suggestion | follow the engine now: only headers and footers take none]
recommended: make the one real call first, then turn Apply as tracked change and Apply with comment off only where Google refused, and refuse a clause across cells or tabs with its reason
default_if_no_answer: make the one real call first, then turn Apply as tracked change and Apply with comment off only where Google refused, and refuse a clause across cells or tabs with its reason
level: edge
door: two-way
who: [engineering]
status: answered
answer: make the one real call first, then turn Apply as tracked change and Apply with comment off only where Google refused, and refuse a clause across cells or tabs with its reason (dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call)
```
