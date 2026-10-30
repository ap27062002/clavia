---
who: agent (spec-vs-book diff)
date: 2026-10-30
kind: notes
part: part-4-requests
source: prd-work/spec/requests-prd-2026-10-30.md against prd/ and prd-work/pm/answers.md
---

# The 2026-10-30 Intake spec against the book: conflict inventory

Read-and-report only. No page in `prd/` was changed and nothing outside this file was written.

**Counts.** 14 contradictions with a recorded PM answer (9 already in flight, 5 new) ·
13 places where the spec asserts "Works today" and the code says otherwise (plus 3 where it
asserts "to build" for behaviour that is already built) · 11 spec concepts with no book row at
all · 9 book rows the spec is silent on.

---

## 0. A correction to the brief, before the four lists

The brief says there is **no approval concept anywhere in the `legal_*` objects or the
`Legal Intake | *` automations**. That is wrong, and it changes how lists 2 and 3 have to be read.
The approval concept is built, deployed, and already recorded by the book as owed:

- `be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json:26 "Approvals on a document's version: ask, approve, ask for changes, remind, reassign, cancel, withdraw, replaced by a newer version; the Activity lines say who was asked and who answered."`
- its eight operations: `be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json:147 "ask | approve | changes | remind | reassign | cancel | withdraw | replace"`
- the store it writes: `be:entities/ENTITY_TYPE/legal_document_4.json:288 "Approval"` — the `ap` map on each entry of `legal_document.versions`
- the chain, the levels, the any-of rule, the due date in working days, the "next in line" line and
  the "Not needed" skip are all in the one Groovy node:
  `be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json:316 "if (str(lv.rule) == 'any') asList(lv.who).each { Map q -> if (!q.is(who) && str(q.state) == 'waiting') q.state = 'skipped' }"`

The same is true of signing: `Legal Intake | Signing` is deployed with seven operations
(`be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_0.json:361 "send | sign | decline | void | remind | resend | change_signer"`),
and `legal_request.envelopes` is a declared array with signers, levels, order, provider and state
(`be:entities/ENTITY_TYPE/legal_request_1.json:1018 "envelopes"`, with its eleven filterable
sub-paths at `:1019` to `:1029` — `envelopes.signers`, `envelopes.provider`, `envelopes.state`,
`envelopes.levels`, `envelopes.order` among them).

The book already knows both. `prd/generated/coverage.md:84` carries `legal-document.approval` as a
not-written row, and `:88` carries `legal-document.legal-intake-signing`. The four signing states on
`prd/part-4-requests/legal-document/00-about.md` (rows `legal-document.s.out-for-signature`,
`.s.signed`, `.s.declined`, `.s.voided`) are each read off the Signing automation by code quote.

**The reason the spec's "Works today" is still wrong is a different one, and it is sharper.** Both
automations are built, deployed, and **reachable by nobody**: no app callable, no automation call
node, no trigger.

- `app/src/data/callables.ts` declares four `LEGAL_*` callables and neither id is among them
  (`fe:data/intakeActions.ts:51 "LEGAL_ADD_NOTE,"` names the four the app imports).
- In `backend/.nebula/wiring.json` both ids appear 18 times and in every one of them they are the
  `from` end. No `call node` edge names either as its `to`.
- Neither id appears anywhere in `app/src/` or `prototype/`.

So this is the **third state** the book already met twice — built and unreached — recorded for
`Legal Intake | Change Deal Team` and `Legal Intake | Change Comment` in
`prd-work/notes/uncalled-legal-automations.md`. Approval and Signing are the third and fourth, and
they are much larger. **Keep that distinction in every row below: the spec's claim is not "a thing
that does not exist", it is "a thing nobody can start".** The two need different work (a caller, not
an engine) and the book's `today` cannot say either, because a `today` row has to be behaviour a
person can reach.

---

## 1. Contradictions with a recorded PM answer

`in flight` = one of the eight already with the senior lead. `NEW` = not.

| # | flight | spec says | the answer says | book rows resting on the answer |
|---|---|---|---|---|
| 1.1 | in flight — delete | Delete offers Undo on the list (§7.4 l.287, §7.6 l.295) and E-52 (l.812) asks for a 10-second Undo on the request page too | `pm:answers.md:27` (2026-10-29) "the decision stands and the code is wrong: Delete takes the request, its thread, its documents and their versions away for good, so the Undo goes"; `pm:answers.md:8` (2026-10-28) takes it all away "for good at once" | `legal-activity.legal-intake-update-field.r.the-removed-flag-is-not-a-delete`, `legal-activity.r.a-request-delete-takes-the-whole-thread`, `legal-document.r.a-documents-own-delete-is-permanent`, `legal-document.r.a-request-delete-takes-every-document-and-version`, `legal-request.keep.for-ever`, `legal-document.keep.for-ever`, `dec.2026-10-28.delete-is-a-hard-delete` |
| 1.2 | in flight — delete (**new sub-finding on who-may**) | Delete sits in the request page More menu (§8.1 l.307), in the row menu (§7.6 l.295) and in bulk actions (§7.4 l.287), offered to Legal generally; §2 gives "cancel" to the assignee and lists no admin-only action | `pm:answers.md:49` (2026-10-29) "a legal admin only, and nobody else sees Delete at all" | `obj-lb-request.delete.r.only-an-admin-deletes` (retired page; no live `legal-*` successor row exists yet) |
| 1.3 | in flight — document sharing | the requester sees "documents shared with them" (§2 l.69) and "Nothing shared yet…" (§8.5 l.340) | `pm:answers.md:81` (2026-10-30) "nobody marks a document shared, because the idea of sharing goes: everyone on a request sees every document on it" | `legal-document.r.everyone-on-the-request-sees-every-document`, `legal-document.f.shared`, `legal-document.conflict.nothing-shares-one`, `q.legal-document-nothing-shares-one` |
| 1.4 | in flight — one message one request | IN-3 (l.206) "if one message asks for two things, split it into two linked requests and route each one separately"; §8.11 Activity logs "split into linked requests" (l.454); IN-4 (l.208) keeps a `split` toggle | `pm:answers.md:53` (2026-10-29) "three asks in one message go into ONE request, not three. So no message is ever split … splitting is not a thing the product does" | `legal-intake-settings.legal-intake-create-request.r.one-message-is-one-request`, `obj-lb-request.r.one-message-is-one-request`, `legal-intake-settings.f.split`, `legal-intake-settings.conflict.the-split-switch-was-decided-away` |
| 1.5 | in flight — due date (**new sub-finding: the spec inverts the floor**) | §6.1 l.226 "due in 3 working days at 17:00, **unless the requester asked for something sooner**"; RT-1 (l.933) wants the rule's days to set the date; Q-6 (l.1090) reopens the question outright | `pm:answers.md:11` (2026-10-28) "the date asked for wins … but the matched routing rule's working days are a **floor**, so a requester may ask for **more** time than the rule gives and **never for less**" | `legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored`, `obj-lb-request.lb-intake-create-request.r.a-date-the-person-asked-for-must-be-captured`, `obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept`, `feat.intake-triage.scope.due-date`, `q.intake-due-date-winner` |
| 1.6 | in flight — requester and comments | §8.5 l.341 the requester's messages are "just the original request and replies"; Q-7 (l.1092) asks what the requester should see about approvers; nothing anywhere says a mention opens one comment to them | `pm:answers.md:71` (2026-10-30) "a mention is not only a notice: it is what grants a person sight of one comment" | `legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned`, `legal-comment.conflict.nothing-marks-a-comment-internal`, `q.legal-comment-internal-mark` |
| 1.7 | in flight — retention | **I could not find a positive retention claim in the spec.** The word retention, masking, erasure and "kept for" appear nowhere outside the front matter. The nearest thing is §8.1 l.307 "its documents and its history are deleted", which *agrees* with the cascade | `pm:answers.md:26`, `:29`, `:34`, `:36` — kept for ever, nothing masked, no erasure path, a right to be forgotten cannot be met today | `legal-request.keep.for-ever`, `legal-document.keep.for-ever`, `dec.2026-10-29.nothing-is-masked-access-is-the-protection`, `dec.2026-10-29.kept-for-ever-and-only-free-text-masked` |
| 1.8 | in flight — routing rules | §15 is a complete spec for a Routing rules screen that drives routing, with a nine-row default table (ll.913-923) and §14.3's shared rule editor | `pm:answers.md:75` (2026-10-30) deferred to the Settings chapter, and until then "the book records the facts and picks neither" — the live rules are inside `legal_intake_settings.design.settings` while the Routing rules screen reads a routing-rule record nothing routes from | `legal-intake-settings.conflict.routing-rules-live-in-two-places`, `q.legal-intake-settings-routing-rules-live-in-two-places` (one-way door) |
| 1.9 | in flight — templates | §5.2 l.180 and §8.7 l.374 both treat "live templates" as one library a requester picks from and a first draft is built from | `pm:answers.md:73` (2026-10-30) deferred to part-3-templates; until then "the Templates screens keep their own list inside the browser, and drafts are built from a stored `legal_template` record that nothing writes" | `legal-template.conflict.screens-read-another-store`, `legal-template.conflict.request-type-is-not-what-picks-one`, `q.legal-template-who-writes-one` (one-way door) |
| 1.10 | **NEW** | §4.3 l.141 makes `Closed → Any open status` a legitimate move; LC-1 (l.163) specifies what reopening must log; E-42 (l.802) calls it "To build (LC-1)" | `pm:answers.md:12` (2026-10-28) "**no: Done is the end, and Reopen is taken off the row menu**" | `legal-activity.legal-intake-update-field.r.done-is-the-end-and-nothing-reopens-it`, `legal-request.s.done`, `feat.intake-list.scope.reopen` (status `out`), `screen.intake-list.row-reopen`, `obj-lb-request.lb-intake-change-status.r.clearing-the-finish-time-is-unreachable`, `q.obj-lb-request-reopen-a-done-request` |
| 1.11 | **NEW** | §4.5 ll.149-157 gives **every open request** a Waiting-on value: the requester when Legal has asked something, the counterparty when their round is answered, "Legal, in every other case". It feeds a Waiting-on filter (§7.3 l.272) and the requester's view (§8.5) | `pm:answers.md:15` (2026-10-28) "**refuse a side unless the same move puts the status into Waiting, or the status is already Waiting**" | `legal-activity.legal-intake-update-field.r.a-waiting-side-needs-the-waiting-status`, `obj-lb-request.lb-intake-change-status.r.a-side-needs-the-waiting-status`, `q.obj-lb-request-waiting-side-without-waiting`. Note the spec's own §4.1 l.111 keeps Waiting as a *status*, so the spec has a side on requests that are not Waiting and a Waiting status as well — see §5 below |
| 1.12 | **NEW** | §4.3 l.143 "When someone picks Signed or Cancelled, the toast has an Undo button that puts the old status back and removes the log entry", with no warning before a backwards move; LC-3 (l.165) treats the stage stepper as display only | `pm:answers.md:20` (2026-10-28) "a stage may move to the next rung, or back one rung, and the last rung of a ladder is final; and **any move backwards, of a stage or of a status, warns the person first**" | `legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-and-the-last-rung-is-final`, `legal-activity.legal-intake-update-field.r.a-move-backwards-warns-the-person-first`, `obj-lb-request.lb-intake-change-status.r.a-stage-moves-one-rung-at-a-time`, `obj-lb-request.lb-intake-change-status.r.a-move-backwards-warns-first`, `q.obj-lb-request-stage-moves-one-way`. Also: removing the log entry on Undo contradicts `legal-activity.r.written-once` |
| 1.13 | **NEW** | §8.5 l.341 "Messages are just the original request and replies, **never internal notes, rules or events**." A status move is an event, so on the spec's reading the requester sees no status move at all | `pm:answers.md:40` (2026-10-29) "**yes for the move, no for the note**: a status row stays marked for the requester and the note the lawyer typed with it is kept off it" | `legal-activity.r.a-status-row-reaches-the-requester-and-a-note-does-not`, `q.obj-lb-request-activity-status-rows-reach-the-requester`. The code half is `f.only-a-reply-is-ever-marked-for-the-requester` in `findings.md` — so the spec would make the defect the specification |
| 1.14 | **NEW** | §5.2 l.190 "On submit we **create the request** as New and unassigned, run routing, **turn each file into a document** and each template into a first draft" — the request first, its documents after | `pm:answers.md:44` (2026-10-29) no rollback need be built **because** "the request is written **last**, after the documents and the thread entry, so a failure before that point leaves no request for anybody to see"; and `pm:answers.md:18` (2026-10-28) "undo everything and tell the person the submission failed" | `legal-intake-settings.legal-intake-create-request.r.a-submission-that-stops-part-way-is-undone`, `obj-lb-request.lb-intake-create-request.r.a-failed-run-leaves-nothing-behind`, `q.obj-lb-request-create-undo-is-achievable`. This matters because `f.create-writes-the-request-first` already records that the **code** writes in the spec's order, which is the order the PM's answer was chosen against. The spec therefore endorses the defect and removes the ground the no-rollback ruling stood on |

**A near-miss I am not counting.** `pm:answers.md:21` gives a stakeholder read-and-post on the
requester-visible layer "as freely as the person who asked". The spec's §2 has six roles and no
stakeholder among them; DT-3 (l.444) asks only that Deal Team members "see the request and get
notified". That is narrower than the answer, not opposite to it.

---

## 2. Contradictions with the code, where the spec asserts "Works today"

Every row's evidence was opened. The Signing and Approval automations each hold their whole body in
one Groovy node, so the code quotes carry one line number each (`:631` and `:316`).

**Blanket facts behind the table.** `grep -ion "approv[a-z]*" backend/entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_0.json`
returns **nothing** — the Signing automation never reads an approval. `grep -ion "comment"` on the
same file returns **nothing**. `grep -ion "envelope[a-z]*\|approv[a-z]*"` on
`6adca4097922217b4163b717_0.json` (`Legal Intake | Update Field`, which owns every status move
including Cancelled) returns **nothing** either.

| # | spec claim | what the code does | already in the book? |
|---|---|---|---|
| 2.1 | **E-20** (l.780) "Sending a version that needs approval: Send is disabled with '{doc} needs approval first'" — Works today. Repeated at §10.2 l.635 and §16.7 l.1024 | The send branch refuses on four things and approval is not one of them: `be:…/6addd56ffabd1f57db884308_0.json:631 "if (!people) return fail('who signs? give signers [{name, email, side, level}]')"`, the locked test, the version test, and `:631 "for (Map x : people) if (!str(x.name) || !str(x.email)) return fail('every signer needs a name and an email')"`. The word approval is absent from the file | Partly. `prd/generated/coverage.md:84` records the approval action as owed; no row anywhere says the send does not check it, because the send has no page either (`coverage.md:88`) |
| 2.2 | **E-15** (l.1058) "The request is cancelled while an approval is pending: 'Withdraw and cancel' confirm. Approvals are withdrawn and approvers are told" — Works today | The `withdraw` op **does** exist and does exactly what the spec describes: `be:…/6addd575fabd1f57db8843f2_0.json:316 "ap.state = 'withdrawn'; ap.at = now"` and `:316 "'withdrew the approval asked for '"`. But nothing calls it, and the cancel path cannot: `Legal Intake | Update Field`'s `case 'status'` writes the status and the stage and nothing else (`be:…/6adca4097922217b4163b717_0.json:272 "act('moved this to ' + STATUS_LABEL[k], 'status'); break"`), and the file names no approval and no envelope | No. The book has no row for either side of this |
| 2.3 | **E-16** (l.1059) "A document is deleted while an approval is pending: same as E-15, with 'Withdraw and delete'" — Works today | `Legal Document | Change` owns the document delete and the approval `withdraw` op is in a different automation that nothing calls. There is no busy check anywhere | No. `legal-document.change` is a not-written row (`coverage.md:85`) |
| 2.4 | **E-21** (l.781) "Sending with open comments or unanswered points: 'Some of this is still open', with Send anyway" — Works today | `comment` appears nowhere in the Signing automation. Independently, the whole comment store has no caller at all | Yes, the second half: `legal-comment.conflict.no-screen-reaches-it` and `f.the-whole-comment-store-has-no-caller` |
| 2.5 | **E-22** (l.782) "Documents fit different Signing rules: they're split into separate envelopes, and the dialog says so" — Works today | The send branch builds exactly one envelope from the caller's whole document list and stamps one id on every document: `be:…:631 "docSet[d.id] = [signing: [state: 'out', envelopeId: envId], locked: true]"` inside one `items.each`. There is no signing rule, no rule read, and no split | No |
| 2.6 | **E-23** (l.783) "The Signing rule says Clavia signs by itself: only the counterparty signs" — Works today | There is no such concept. Signers are whatever the caller passes and an empty list is refused outright (`be:…:631 "if (!people) return fail('who signs? …')"`), so an envelope with nobody on our side cannot be made | No |
| 2.7 | **E-24** (l.784) "The counterparty signer has no email: Send is blocked: 'Add an email address'" — Works today | Substantively present but not as specified: the check is on **every** signer, ours included, both name and email together, with a different message — `be:…:631 "every signer needs a name and an email"`. **Partial, and the only "Works today" in §13.1 I would call substantially right** | No |
| 2.8 | **E-25/E-26** (ll.785-786) the upload refusals, with their two exact messages — Works today | The equivalent refusal exists on the **send** side, not the upload side: `be:…:631 "return fail(docName(d) + ' is ' + (st == 'signed' ? 'signed' : 'out for signature') + ' already')"`. **I could not determine** whether `Legal Document | Save Version` or `Legal Document | Add` refuses an upload to a locked document; I did not open either body. The lock itself is real: `legal-document.f.locked` | Partly — `legal-document.f.locked` and the four signing states record the lock |
| 2.9 | **E-31** (l.791) "The request is cancelled while out for signature: 'Void and cancel' confirm, then envelopes are voided and signers told" — Works today | `Legal Intake | Update Field` writes `status: 'cancelled'` and touches no envelope (no `envelope` string in the file). The Signing automation's `void` op exists and nothing reaches it | No |
| 2.10 | **E-43** (l.803) "Status set to Signed or Cancelled by mistake: Undo on the toast restores it and removes the log line" — Works today | The only Undo in the status automation is the delete-flag one: `be:…/6adca4097922217b4163b717_0.json:140 "removed (true deletes the request, false undoes it)"`. A status move writes an activity line and nothing takes one back out — the book's `legal-activity.r.written-once` says the thread is append-only | Yes, the write-once half: `legal-activity.r.written-once`, and `f.update-field-delete-is-soft` for the delete Undo |
| 2.11 | **E-45** (l.805) "Bulk delete that includes busy rows: after one confirm, busy rows have signing voided and approvals withdrawn first" — Works today | There is no bulk anything in any automation, and delete is a flag: `f.update-field-delete-is-soft`. Three of the four claims in the row have no code behind them | Yes, the delete half |
| 2.12 | **E-46** (l.806) "The assignee is removed from the Deal Team: the request is unassigned and it's logged" — Works today | Half true, and the automation is unreachable. `Legal Intake | Change Deal Team` does unassign — `be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "if (uid == str(r.assignee)) ups << [actionType: 'UNSET', fieldName: 'properties.assignee']"` — but it clears the key and leaves the name, and the one line it logs says only that a person was removed from the deal team | Yes, in `prd-work/notes/uncalled-legal-automations.md`: `legal-activity.legal-intake-change-deal-team.r.removing-the-person-holding-the-request-leaves-nobody-holding-it`, with `q.legal-activity-change-deal-team-unassign-leaves-the-name` |
| 2.13 | **E-47** (l.807) "The requester answers while Legal is waiting on them: the request goes back to Legal, Waiting on becomes Legal" — Works today | The side is cleared only when it was already the requester, and never set to legal: `be:…/6adca4097922217b4163b717_0.json:272 "if (k == 'waiting') set('waitingOn', 'requester') else if (str(pr.waitingOn) == 'requester') unset('waitingOn')"` | Yes: `legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared`, `f.update-field-leaves-a-stale-waiting-side` |

**Not an edge case, but the same class.** §3's baseline table (l.88) and **BL-2** (l.97) say that in
Part 1 every envelope goes through DocuSign and that nobody can send until DocuSign is connected.
The deployed send defaults to Clavia e-sign and tests no connection:
`be:…/6addd56ffabd1f57db884308_0.json:631 "provider: str(p.provider) ?: 'clavia'"`, with the service
declared as a free string of three words (`:371 "send: clavia | docusign | adobe"`). The word
DocuSign appears in `prd/` nowhere at all.

### Three the spec marks "to build" that are already built

Worth as much as the reverse, because each is a requirement that would be written against code that
already does it.

- **LC-2** (l.164) "Changing the status by hand also moves the stage to match | *The status changes
  but the stage doesn't*". It does: `be:…/6adca4097922217b4163b717_0.json:272 "// the stage follows the status where the path has that step"`,
  and the `stage` case sets the status back the other way (`:272 "set('stage', i); String st2 = STAGE_STATUS[stages[i]] ?: 'drafting'; set('status', st2)"`).
  The automation's own description says so (`:26 "status and stage keep each other consistent"`), and
  the book records it as `legal-activity.legal-intake-update-field.r.the-stage-and-the-status-keep-each-other-in-step`.
- **E-32** (l.792) "marked Signed by hand with unsigned documents: 'Mark as signed?' confirm" — Works
  today, and it genuinely is, as a refusal with an override rather than a dialog:
  `be:…/6adca4097922217b4163b717_0.json:272 "errors << 'unsigned documents; pass force=true to mark it ' + STATUS_LABEL[k].toLowerCase() + ' anyway'"`.
  This one I would leave alone.
- **E-40** (l.800) "No routing rule fits: left unassigned, logged as 'no routing rule fits it'" — also
  genuinely true, and the book has it on
  `legal-intake-settings.legal-intake-create-request`. Naming the two correct rows matters: the
  spec's "Works today" column is not uniformly wrong, so it cannot simply be discounted.

---

## 3. Spec requirements with no book row at all

Shape and rough size only. "no row" and "a not-written row" are kept apart, because the second is
already accounted for by INV2 and the first is not accounted for by anything.

| # | spec section | state in the book | rough size it implies |
|---|---|---|---|
| 3.1 | **§16 Approvals** (ll.949-1062), §9.10's two approval document statuses, §12's four approval notification rows, §7.1's My Approvals view, §7.3's Approval filter | one not-written row, `legal-document.approval` (`coverage.md:84`). No thing page, no kinds page, no state rows, no decision | ~2 things (an approval chain and an approval rule — the chain is stored inside `legal_document.versions[].ap` so it may be a thing with no table, as `dec.2026-10-29.a-thing-with-no-table` allows) · 8 actions (the eight ops, one page each) · ~4 kinds lists (approval state `pending/approved/rejected/withdrawn/replaced`; approver state `waiting/approved/rejected/skipped`; level rule `all/any`; condition operator, 8 values) · ~45-60 rules — the eight ops carry 20 refusals and writes between them, plus §16.2's matching, §16.3's chain building, §16.4's working-day due date, §16.6's four mid-flight cases, §16.9's eighteen edge cases, and 6 of the 7 open questions Q-1..Q-7 are approval questions. Plus 2 document states and 1 request-list rollup |
| 3.2 | **§11 DocuSign** (ll.685-745) | **nothing.** The word DocuSign does not appear in `prd/` | ~2 things (an OAuth grant per workspace, a provider envelope) · ~5 actions (connect, disconnect, create envelope, receive webhook, pull the signed copy) · 1 kinds list (the 7 DocuSign events in §11.4) + 1 (service: clavia/docusign/adobe, which the code already has as a free string) · ~25 rules, of which §11.6's five errors and §11.4's seven event mappings are the bulk. All of it `ours: no-code-yet` |
| 3.3 | **§14 Settings** (ll.818-903), seven pages | one thing, `legal-intake-settings`, with 22 field rows and one action; `part-9-settings/feature-settings-intake.md`. `obj-lb-workspace` and `obj-lb-connector` are not-written rows | ~5 new things (request type, field definition, approval rule, signing rule, team permission set) · ~12 actions (create/edit/reorder/toggle/delete across three rule pages, plus invite, team change, field dialog) · ~3 kinds (field kind, 7 values per §8.9 l.429; which-kind-of-type contract vs no-contract; permission, 5 rows) · ~40 rules, plus §14.6's six propagation rows which are rules in their own right. ST-1, ST-2, ST-3 are three of these |
| 3.4 | **§15 Routing rules** (ll.905-947) | the *running* of rules is written (`legal-intake-settings.legal-intake-create-request`, several rules); the **rule record and its screen** are a not-written row, `obj-lb-routing-rule` (`coverage.md:115`), and `q.legal-intake-settings-routing-rules-live-in-two-places` is deferred | ~1 thing · ~4 actions · ~2 kinds (handled-by, 3 values — already `kind.legal-request-handling`; take-turns pool) · ~15 rules, mostly §15.5's five edge cases plus RT-1..RT-4. **Blocked on the deferred one-way door**, so this cannot be sized honestly until the Settings chapter settles which store wins |
| 3.5 | **§17 Signing rules** (ll.1063-1077) | nothing. `legal-intake-settings.f.signing` exists as a free-shape column whose meaning the book refuses to guess (`pm:answers.md:74`) | ~1 thing · ~3 actions · ~1 kinds (service) · ~10 rules. Also contains SR-1 and SR-2 |
| 3.6 | **§10 Signing, the envelope** (ll.618-683) | one not-written row, `legal-document.legal-intake-signing` (`coverage.md:88`). The *consequences* are written: `legal-document.s.out-for-signature/.s.signed/.s.declined/.s.voided`, `legal-request.f.envelopes`, `legal-request.f.signed-count` | ~1 thing (an envelope — and `q.legal-document-signing-envelope` is the open question of whether it should be a record of its own) · 7 actions, one per op · ~2 kinds (envelope state, 6 values in §10.4; signer state `sent/signed/skipped`) · ~30 rules. SG-1..SG-4 |
| 3.7 | **§12 Notifications** (ll.747-770) | nothing. "notification" appears once in `prd/`, on a retired page | ~1 thing (a notification, with per-person read state) · ~2 actions (raise, mark read) · ~2 kinds (bell tab, 4 values; channel, 4 values) · ~15 rules, one per table row plus NT-1 and NT-2 and the 4-day unread window. **`pm:answers.md:52` already settled what a follower receives and the spec's table has no follower row** — see 4.3 |
| 3.8 | **§8.6 the AI summary** (ll.345-368) | the *panel* is on `screens/part-4-requests.md` and `obj-lb-request.lb-intake-check-details` writes the missing-details half. The eight-point summary, its ordering and its intro sentence have no row | 0 new things (it reads the request) · 1 action · 1 kinds (summary point, 8 values) · ~12 rules — the intro template, the eight point conditions, the "pick four by importance, show in table order" rule, and the fold-while-you-stay rule. `f.summary-asks-for-given-detail` is an existing defect against it |
| 3.9 | **§9.9 Word/Google sync** (ll.530-573) | nothing. "google doc" appears nowhere in `prd/`; "open in word" appears only as a control that downloads a copy | ~2 things (an external editor file per document; an external comment thread) · ~4 actions (open, reclaim as a version, sync a comment, reconnect) · ~2 kinds (editor, 2 values; comment origin internal/in-Word/in-Google/External) · ~25 rules — the 7 sync rows and the 6 edge cases are each one. WD-1, WD-2, WD-3 |
| 3.10 | **§8.7 Compare** (ll.380-391), §9.5 | one not-written row, `legal-document.compare` (`coverage.md:86`). The automation is deployed (`Legal Document | Compare`) | 0 new things (a comparison is a document kind — `kind.legal-document-kind` already has it) · 1 action · ~18 rules: the six redline derivation rules at ll.384-389 are an algorithm specification and are the densest single passage in the spec |
| 3.11 | **the requester's withdraw** (§2 l.69 "withdraw before work starts") | nothing anywhere, in the book or in the code | 1 action, ~4 rules. Small but a genuine hole: it is the only thing in §2's role table that no other section of the spec expands on, and it would be the first request action a requester may take |

**Not in this list, deliberately:** §13's "busy check", named ten times (ll.140, 287, 295, 307, 490,
805, 1019). It is not a separate concept so much as the composition of 3.1 and 3.6 — but it has no
row of any kind and every irreversible action in the spec depends on it, so it should be sized with
whichever of those two is written first.

---

## 4. Book rows the spec does not mention

Silence is not deletion. These are picked for the cases where the spec seems to assume behaviour the
book records does not exist, or the reverse.

| # | book row | what it records | why the silence matters |
|---|---|---|---|
| 4.1 | `legal-request.s.draft` and the heading text of §3 on `legal-request/00-about.md` | `legal_request.status` declares **eight** values and the spec's §4.1 lists **seven** — the spec omits `draft` (`be:entities/ENTITY_TYPE/legal_request_1.json:196 "draft"`, title "Draft, not sent to legal yet") | The spec's §5.3 chat intake is the **only** thing that can produce a `draft` request, through `Legal Intake | Update Draft`. So the spec specifies the writer of a status it does not list, and `f.the-stores-eighth-status-cannot-be-set` already records that nothing can move a request back into it. The seven the spec lists are exactly the seven of the code's label map — which suggests the spec was written from the list screen, not from the store |
| 4.2 | `legal-request.f.followers` plus `obj-lb-request.follow.r.marks-it-followed` and `q.obj-lb-request-follow-what-arrives` (`pm:answers.md:52`) | Followers are a declared list on the request, `followers` **is** one of the twenty fields `Legal Intake | Update Field` can set (`be:…/6adca4097922217b4163b717_0.json:140` names it), and the PM settled that a follower gets "picked up, waiting on you, and done" | The spec has a Following view (§7.1 l.249) and a goal that "requesters can follow their own requests" (l.43), and **no Follow control anywhere and no follower row in the §12 notification table**. So the spec assumes following does not need building while the book has a settled answer about what it delivers. The live layer can write the field; the retired layer could not (`f.following-field-with-no-control`) |
| 4.3 | `legal-document.f.contract-id`, `legal-document.conflict.contract-is-never-written`, `q.legal-document-contract-never-written` (one-way door, `pm:answers.md:78`) | A document declares a foreign key to the contract object with an index of its own, and the automation that opens a contract copies the request's documents into the **two retired** document objects instead, so a document in Intake and the same document under a contract are already two rows that can disagree | The spec's §1 "Not in this release" (ll.49-51) excludes matter management but says nothing about the contract boundary, and §10.6 has the signed copy "read for obligations" with no word on where the contract comes from. A spec that is silent on the join will be built on top of the divergence |
| 4.4 | `legal-activity.conflict.mentions-is-a-list-of-people`, `q.legal-activity-mentions-shape` (one-way door, `pm:answers.md:84`) | The store declares `mentions` as plain strings; two automations write objects holding a userId and a name; the frontend row type does not read the field at all | The spec mentions @mentions four times (§8.2, §8.11, §9.7, §12) and treats them as settled. Since `pm:answers.md:71` made a mention the thing that **grants sight of a comment**, the undeclared shape is now an access-control shape, and the spec's silence means nobody will notice it is being decided by whoever writes the next row |
| 4.5 | `legal-request.f.portal-token` and `f.a-portal-token-is-minted-and-never-read` | Every request is minted a UUID-shaped `portalToken` that no automation and no frontend file ever reads | RP-2 (l.343) says "the requester has to be signed in as themselves to see this view. Today anyone with the link can open it" — correct, and it is `f.requester-view-leaks-every-request`. But the spec does not know a token already exists, so an implementer will either build a second mechanism or assume the token is the boundary. The book says it opens nothing |
| 4.6 | `legal-intake-settings.conflict.switches-reach-nothing` and `q.legal-intake-settings-unread-columns` (one-way door, `pm:answers.md:76`) | Nine settings columns are read by nothing. Five of them — the acknowledgement, its words and three update switches — are **drawn on the Channels screen as though they govern Clavia** | The spec's IN-4 (l.208) says "respect the toggles in Settings › Intake channel (acknowledge, split, ask for missing details, send updates)" — four of the nine, named as a requirement. So the spec and the book agree on the gap; what the spec is silent on is that **split** is one of the four and the PM has decided splitting away entirely (1.4). IN-4 therefore asks for a toggle to be honoured that must not exist |
| 4.7 | `legal-document.conflict.source-means-two-things`, `q.legal-document-source-means-two-things` | `source` on a document holds whose paper it is; `source` on a request holds which channel the ask arrived on, as a declared list of ten. Both are read on one screen | The spec uses "Source" for the channel (§7.2 columns, §7.3 filter, §7.5 export, §5.4) and "Paper (ours or theirs)" separately (§15.4), i.e. the spec has the two concepts cleanly apart. It is the **store** that collides them, and a reader of the spec would never find out |
| 4.8 | `legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line`, `q.legal-activity-update-field-silent-changes` | Eighteen of the twenty settable fields write an activity line; `mainDocumentId` and `obligations` write none | §8.11's Activity table (ll.453-461) promises "field edits" without exception, and the request's whole history **is** its activity thread, written once. The spec's §1 goal (l.45) is "Every action shows up in the request's Activity, with who did it and when" — so the goal is already false for two fields and the spec does not know which |
| 4.9 | `legal-request.f.triaged`, `.f.resolved-by`, `.f.first-pass`, `.f.due-source`, `.f.playbook-id`, `.f.overdue-notified-at`, and `f.six-declared-columns-no-legal-automation-ever-writes` | Six declared columns no `Legal *` automation writes. Two of them carry **answered** PM intent with no writer: `triaged` (a second routing run must refuse, `pm:answers.md:17`) and `dueSource` (`pm:answers.md:25`, `:35`) | The spec needs three of the six and names none of them. §5.3 l.200 "The request is marked as **resolved by Clavia**" is `resolvedBy`. §8.6's Review point is `firstPass`. AS-1 (l.229) "a daily nudge about anything that's been unassigned for more than one working day" is `overdueNotifiedAt`. So the spec asks for four features whose columns are already declared and whose semantics the book had to mark unreadable |

---

## 5. On Chat — the §5.3 tension, stated and not resolved

The PM has said "the concepts of chat remains same however", so `part-1-chat` is not reopened. The
tension below is real and is **not** a contradiction between the spec and the Chat chapter; it is
two true statements about two different files, and reading either as the other's refutation is the
error to avoid.

**What the book says.** `feat.chat-ask.scope.no-model` (`part-1-chat/feature-chat-ask.md:19`): "there
is nothing answering: a reply is one of eight written-out turns picked by the first regular
expression that matches the lowercased message, and the ninth is a written fallback", and it calls
this "the single most important fact about the surface".
`feat.chat-flows.scope.nothing-behind-it` (`feature-chat-flows.md:24`): "the conversation itself
reaches nothing: no model, no automation and no stored data anywhere in the chat layer". Both carry a
running line, not only a code comment — `findings.md`'s
`f.a-zero-hit-grep-is-about-the-folders-you-chose` records that an earlier, wider version of this
claim was false and was narrowed for exactly that reason.

**What the spec's §5.3 describes.** Extraction, register and CRM lookups, a fixed question order,
self-serve NDAs. **All four are real code, and all four are in a different file from the one the book's
rows are about** — `app/src/clavia/intake/requestDraft.ts`, not `clavia/chat/`:

- the fixed question order is literally the spec's eight, in the spec's order:
  `fe:clavia/intake/requestDraft.ts:233 "export function next(d: RequestDraft) {"`, beginning
  `:236 "if (needsDoc(d)) return 'file'"` and ending `:245 "if (need('due', !d.dueSaid)) return 'due'"`
- the lookups exist and are labelled as the spec labels them:
  `fe:clavia/intake/requestDraft.ts:178 "export function lookUp(d: RequestDraft): TraceStep[] {"`,
  `:197 "source: 'registry',"`. They resolve against three objects compiled into the browser
  (`COUNTERPARTIES`, `DEALS`, `CONTACTS`, imported at `:7`), and present themselves to the user as
  Companies House and Salesforce (`:137 "reg: uk ? 'Companies House' : 'Public registry'"`)
- self-serve NDAs are a one-line predicate matching the spec's five conditions exactly:
  `fe:clavia/intake/requestDraft.ts:218 "export const selfServe = (d: RequestDraft) => d.type === 'NDA' && d.ndaKind === 'Mutual' && d.paper === 'ours' && !!d.co && d.co.reg !== 'You' && !d.files.length"`

**The precise tension, in three parts.**

1. The book's rows are about the **reply** — what answers you when you type. The spec's §5.3 is about
   the **draft** — what is extracted and asked for. Neither row claims the draft logic is absent, and
   neither is wrong. But a reader of the book would conclude that §5.3 describes nothing that exists,
   and a reader of the spec would conclude the chat is a working intake agent. Both conclusions are
   false.
2. **No model is behind §5.3 either.** The spec says "Clavia picks out the type, counterparty, deal,
   team, urgency, due date … and a title" (l.194). That is regular expressions:
   `fe:clavia/intake/requestDraft.ts:66`, `:70`, `:74`, `:98` are the type, the named-contract and
   the document-kind patterns. So the book's "no model" holds for §5.3 as much as for the reply; what
   does not hold is "reaches nothing".
3. **The ending is the part that matters, and the spec asserts the opposite of the code.** §5.3 l.200
   says a self-serve NDA is drafted and sent for signature "straight away" and "marked as resolved by
   Clavia". The code writes a browser store and says so:
   `fe:clavia/chat/chatStore.ts:133 "useIntakeStore.getState().add(makeSelfServe(d, id, tpl))"` then
   `:135` replies that the request "is out for signature". Nothing is. This is
   `f.submit-with-ai-reports-a-success-it-did-not-have` in `findings.md`, and it is the one place
   where §5.3 and the book are in flat contradiction rather than talking past each other. Note that
   `pm:answers.md:43` (2026-10-29) already ruled that "the conversation calls the create automation
   when the person submits, and the number it shows them is the stored one" — so the PM's answer, the
   spec and the code are three different positions, and `f.submit-with-ai-still-opens-the-simulated-chat`
   records that every piece of the answer exists except the way in.

**Not resolved here, as instructed.** I am not proposing which of `part-1-chat` and `part-4-requests`
owns §5.3. I note only that the question exists and that it is a boundary question, not a behaviour
one: the spec puts the intake conversation in part-4 (`part: part-4-requests` in its own front
matter), the code puts it in `clavia/chat/` with its draft logic in `clavia/intake/`, and the book
has written the first and not the second.

---

## 6. Where the spec contradicts itself

A long document written fast. These are internal, before any comparison with the book.

1. **Approvals are both off and on in Part 1.** §3 (l.87) says "All rules off … The My Approvals view,
   the Approval filter and the Approval pill are **hidden**", and §9.10 (l.587) agrees: documents
   "only ever show Draft, Out for signature and Signed". But §7.1 (l.248) lists **My Approvals** as a
   pinned button with its own empty state, §7.2 (l.256) has the status cell add "an Approval pill",
   §7.3 (l.270) lists an Approval filter with three values, and §7.5 (l.291) puts **Approval** in the
   CSV export columns. §8.2's Overview/Documents tabs and §9.10's status-card table also describe the
   approval states without the Part 1 caveat. Four sections specify UI that one section says is
   hidden.
2. **E-20 is marked Works today and the same behaviour is marked Part 2 twice.** §13.1 E-20 (l.780)
   says Send-disabled-until-approved works today. §8.7's table (l.401) says "A version that needs
   approval **(Part 2)** | Send is disabled for that row until it's approved", and §10.2 (l.635)
   cross-references §16.7, which is in the Part 2 half of the document. One behaviour, three
   statuses.
3. **The requester both sees and does not see events.** §8.5 (l.341) "Messages are just the original
   request and replies, never internal notes, rules or **events**", against §8.5 (l.338) which has the
   same view showing "whose move it is" and a cancellation message, and §12 (l.763) which notifies
   "the assignee **and the requester**" of signing progress. A signing event is an event.
4. **Waiting is both a status and an orthogonal field.** §4.1 (l.111) makes Waiting a status. §4.5
   (l.151) gives "every open request" a Waiting-on value including "Legal, in every other case". So a
   request in Drafting is waiting on Legal while not being Waiting — which is coherent, but §4.3
   (l.134) then says Legal **messaging the requester with a question** moves the status to Waiting,
   making the two fields move together after all. §4.3 l.135 "Waiting → Back to the previous status"
   also requires a previous-status field that no section specifies.
5. **The due date has three different owners.** §5.2 (l.188) "5 calendar days out at 17:00", with
   IN-2 wanting working days and the rule's days. §3 (l.86) and §6.1 (l.226) "3 working days" with the
   requester winning when **sooner**. RT-1 (l.933) says the rule should set it and today the form's
   date survives. Q-6 (l.1090) asks whether the rule should override the requester at all. Four
   statements, three incompatible.
6. **Delete has and has not an Undo.** §7.6 (l.295) "Delete goes through the busy check and then
   shows a toast with Undo". §7.4 (l.287) bulk Delete "Undo? Yes". §8.1 (l.307) the request page
   confirm says "its documents and its history **are deleted**". E-52 (l.812) "Deleting from the
   request page: confirms, but there's no Undo. We should add a 10-second Undo like the list has". So
   a delete is permanent on one page, undoable on another, and the gap is named as a defect rather
   than as the inconsistency it is.
7. **Splitting is specified and its switch is specified away.** IN-3 (l.206) splits one message into
   two linked requests. §8.11 (l.454) logs the split. IN-4 (l.208) asks for the split toggle to be
   respected. §5.5's duplicate row (l.217) instead "offers to **add to it**" — the opposite move. The
   spec contains both the split and the merge and reconciles neither.
8. **Comparisons are both never sent and sometimes sent.** §9.5 (l.511) "Comparisons … are never what
   gets sent for signature or emailed, **even if they were saved as the latest version**". §8.7's
   table (l.400) "A comparison | Never sent. **If a redline was saved as the latest version, the
   version before it is what gets sent**" — a different rule, with a fallback. §9.10 (l.614)
   "Comparisons never get a status of their own **unless they were actually sent for signature**" —
   which the first sentence says cannot happen.
9. **The Following view has no way in.** §7.1 (l.249) has a Following view and §1 (l.43) makes
   following a goal, and no section of the spec has a Follow control, a Follow action, a Following
   column or a notification to a follower. §12's table has no follower row.
10. **The AI summary's "Needed" point asks for what the form required.** §8.6 (l.361) "Needed | The
    first pass found something missing from the requester". §5.2 (l.184) makes documents and a title
    required before Submit is enabled. The spec never says what can still be missing on a submitted
    form request. `f.summary-asks-for-given-detail` is the PM's own observation of exactly this
    failing in the prototype, and the spec reproduces the ambiguity rather than closing it.
11. **Every signer needs an email, and Clavia is a signer.** §10.1 (l.624) "Name and email are both
    required". §2 (l.76) "There's also a virtual signer, Clavia, which can sign for our side". §10.1
    (l.627) has Clavia signing by itself with "nobody signs on our side". The code's refusal is on
    every signer in the list (2.7), so whether Clavia is a signer with no email or not a signer at
    all decides whether a self-signing envelope can be built.

---

## 7. What I could not determine

Stated plainly, because a wrong row costs more than a missing one.

- **The upload-side refusals of E-25 and E-26.** I confirmed the lock exists and that the **send**
  refuses a locked document. I did not open `Legal Document | Save Version`
  (`6adf4d0a923f9d23880fb640_0`) or `Legal Document | Add` (`6add049cf14ba609d4f92000_0`) far enough
  to say whether either refuses an upload to a locked document, or with which words.
- **E-51 (export with filters) and E-50 (an unreadable file).** `Legal Document | Export` is deployed
  and is a not-written row, but I did not establish whether it is the list CSV of §7.5 or a
  document-level export, so I cannot say whether the claim holds.
- **E-28's "signatures already given stop counting".** The `void` branch sets the envelope state and
  unlocks the documents; whether the already-given signatures are cleared or merely stop mattering
  for the roll-up I did not trace.
- **Whether the six-automation set `Legal Intake | Before Turn`, `After Turn`, `Settings`,
  `Legal Document | Doc API`, `Change`, `Save Version` bears on any spec section I have assigned
  elsewhere.** All six are deployed and all six are not-written rows; I read their names and
  descriptions only.
- **1.7 (retention).** I could not find the spec claim that the PM's front matter says exists. Either
  it is implicit in the Undo/delete pair (1.1), or it is in a section I read as silence. Worth asking
  the PM which sentence she had in mind, because the answer changes whether retention is a
  contradiction or a gap.
- **1.2's who-may half.** `pm:answers.md:49` is cited by exactly one book row, and that row is on the
  retired `obj-lb-request/delete.md`. No live `legal-*` page carries it — which is
  `f.no-check-sees-a-pm-answer-stranded-on-a-retired-page` in action, so the cost of reversing it
  currently looks like zero and is not.
