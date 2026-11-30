---
id: proof-review.intake-channels-lift-out-joined-ask.round-2
kind: proof-review
slice: feat.intake-channels
reviewed_by: proof-reviewer-lb1034-r2
round: 2
status: done
---

# Proof review: feat.intake-channels, round 2 (slice.legal-request-lift-out-joined-ask)

Scope: the 5 draft rows that prove the rules of part-4-requests/legal-request/lift-out-joined-ask.md, as `feature_proofs.py list|check --slice prd-work/slices/slice.legal-request-lift-out-joined-ask` names them (5 rules, 1 journey step; `check --slice` is 0 on every P check). Read from the book alone: the action page, legal-request/join-channel-ask.md, legal-request/notice-channel-ask.md, legal-activity/take-channel-reply.md, legal-activity/00-about.md (legal-activity.r.the-routing-line-is-kept-and-not-shown), journeys.md steps 13 to 15 of journey.omar-has-a-wrong-join-undone, the seed rows proof.a-second-ask-by-mail-joins-the-slack-request and proof.a-yes-with-no-tag-raises-the-request-with-its-source, and the states rows of screen.request-page and screen.intake-list. No code was read. I wrote none of the rows and did not do round 1 (kept as feat.intake-channels-lift-out-joined-ask-review-round-1.md).

Round 1 re-check: pr1.01 to pr1.09 (blocking) are all fixed in the rows. pr1.10, pr1.11, pr1.13, pr1.14 and pr1.16 (not blocking) are fixed too. pr1.12 and pr1.15 are book gaps and stay open as pr2.02 and pr2.03.

| round 1 finding | now |
|---|---|
| pr1.01 | fixed: row 1 reads RQ-<n>'s Activity tab again and its stored legal-activity row from Priya, and fail if names the joined line gone |
| pr1.02 | fixed: the routing line is a `stored:` part and is said not to show on the Activity tab, per legal-activity.r.the-routing-line-is-kept-and-not-shown |
| pr1.03 | fixed: Priya replies in T2 after 'Moved to' and RQ-<p>'s Activity tab must show it within 2 minutes; nothing is said of RQ-<n> (pr1.15). But the new reply makes a new fault in the T2 reply count: pr2.01 |
| pr1.04 | fixed: 'exactly 2 requests hold the words ... Omar's and RQ-<p>, and exactly 1 of them, RQ-<p>, has Priya as its submitter' walks right with the seed's values |
| pr1.05 | fixed: row 4 counts only Priya's request with those words per K |
| pr1.06 | fixed: both calls held in the browsers and released in the same instant, on 10 lines |
| pr1.07 | fixed: 'exactly one of the two presses makes a new request', no winner pinned |
| pr1.08 | fixed: row 4 reads each of Priya's mail threads for exactly 1 'Moved to' mail |
| pr1.09 | fixed: row 5 shows Mia's page offering Lift out while Sam owns, and Mia, a legal admin and not the owner, lifts out while Ben owns |
| pr1.10, pr1.11, pr1.13, pr1.14, pr1.16 | fixed |
| pr1.12, pr1.15 | open book gaps: pr2.02, pr2.03 |

## 1. Counts
| measure | count |
|---|---|
| proofs read | 5 |
| proofs with a wrong build tried | 5 |
| rules and journey steps checked against their row | 6 |
| findings, blocking | 1 |
| findings, not blocking | 6 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-joined-line-is-lifted-out-into-its-own-request | (a) a lift-out that moves Priya's joined line off RQ-<n> onto the new request; (b) a direct insert that skips the create run; (c) a split line on the new request only; (d) the new request copies RQ-<n>'s Slack thread; (e) a list that lags | the seed joins Priya's mail 'Acme-<run> NDA, their draft attached' to RQ-<n> via Outlook, and Omar's own request with the same words exists, so the list holds exactly 2 Acme-<run> requests before the press and 3 after; Mia is the assignee and a legal admin, so she may press; she leaves with no reload, so a lagging list shows 2 | no: (a) fails on the reopened RQ-<n> line and its stored row; (b) on exactly 1 create run; (c) on 'each show a line Joined, then split'; (d) on 'thread names Priya's mail thread'; (e) on the 3 rows | pass |
| proof.lb1034-a-slack-joined-line-is-lifted-out-routed-as-a-channel-ask-and-its-thread-told | (a) the new request given to the caller Sam with no routing; (b) RQ-<n>'s owner copied; (c) RQ-<p>'s thread field set to T2 while T2 still resolves to RQ-<n> only; (d) RQ-<n> re-routed to Grace too; (e) a right build that also sends the 'passed on to legal' reply after Priya's 'redline v2' | 'QA <tag> Acme NDAs' is written first and switched on after RQ-<n> was made and given to Sam, so only a fresh channel-ask routing gives RQ-<p> to Grace; Sam presses, so a caller-owned build gives it to Sam; Priya replies in T2 only once 'Moved to RQ-<p>' shows, so the reply tests the new join | (a), (b) fail on 'Grace as its owner'; (c) fails on her 'redline v2' line missing from RQ-<p>; (d) fails on RQ-<n>'s stored assignee. (e), a right build, fails the row: T2 gets a second app reply inside the 1-minute window and 'T2 gets ... more than one' fires (pr2.01) | fix |
| proof.lb1034-a-lifted-out-line-pressed-again-on-a-page-opened-before-says-where-it-went | (a) a second call that makes a second request; (b) a bare 'Already lifted out' with no number; (c) a second split line or a second 'Moved to' mail; (d) a screen that still offers Lift out on reload | Sam presses first and the test waits for his 'Joined, then split'; Mia then presses on the page she opened before Sam's press, with no reload, so her call reaches the server after the line was lifted; Omar's request with the same words is counted apart by submitter | no: (a) fails on 'exactly 2 ... Omar's and RQ-<p>' and 3 list rows; (b) on the message naming RQ-<p>; (c) on 1 split line and 1 'Moved to' mail in 5 minutes; (d) on the reopen | pass |
| proof.lb1034-two-lift-outs-of-one-line-at-once-make-one-request | (a) a check-then-write lift-out with no claim, so two calls that both read 'not lifted' both create; (b) a loser call that makes no request but sends a second 'Moved to'; (c) a loser call that shows nothing | both calls are held in the browsers and released in the same instant, 10 times on 10 joined lines; the create run takes longer than a read, so with no claim both reads land before either write on most of the 10 pairs | no: (a) fails on 'both presses make a request' or 2 Priya requests for one K; (b) on 'exactly 1 Moved to mail' per thread; (c) on 'both or neither page shows Already moved' | pass |
| proof.lb1034-only-the-assignee-or-a-legal-admin-may-lift-out | (a) a server that trusts the caller key the browser sends; (b) a screen-only check; (c) the owner read when the page loaded; (d) only the assignee, not a legal admin; (e) any lawyer may lift out | Ben, a lawyer and not the owner, sends Sam's user key as the caller; Priya, a requester, calls with L; Mia reassigns to Ben while Sam's page stays open, so Sam's stale press reaches the server after he lost the request; then Mia, a legal admin who is not the owner, presses while Ben owns it | no: (a) and (e) fail on Ben's refused call; (b) on the api refusals and 0 runs; (c) on Sam's refused stale press; (d) on Mia's press making exactly 1 request | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.lb1034-a-slack-joined-line-is-lifted-out-routed-as-a-channel-ask-and-its-thread-told | wrong-answer | the round 1 fix added Priya's reply 'Acme-<run> redline v2 <tag>' in T2 'once T2 shows Moved to RQ-<p>', inside the 1-minute read of T2. legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on says the app then replies in T2 that it was passed on to legal. So a right build gives T2 2 app replies in that minute, and 'exactly 1 more reply ... within 1 minute' and fail if 'T2 gets no reply, or more than one' both fail it | count only the replies before Priya's: 'run: T2, as actor.requester Priya reads it in Slack, gets exactly 1 reply from the app between Sam's press and Priya's redline v2 reply, Moved to RQ-<p>, with a link ...'; in fail if, write 'T2 gets no Moved to reply, or more than one Moved to reply'. Do not count the passed-on replies (how many depends on pr2.03) | yes |
| pr2.02 | all five | missing-state | was pr1.12: no row reaches screen.request-page's deleted-item state for this action (RQ-<p> deleted, then RQ-<n>'s split line or a stale second press names a request that is gone). The rule's `remembers` keeps the split line 'until the request is deleted', but the book does not say what it shows when the new request is deleted | book question for write-prd in prd-work/findings/part-4-requests.md; then a row | no |
| pr2.03 | proof.lb1034-a-slack-joined-line-is-lifted-out-routed-as-a-channel-ask-and-its-thread-told | missing-proof | was pr1.15: join-channel-ask keeps the second thread 'joined to the request too', and the source 'the second thread stays joined too' is on the lift-out rule, but the book does not say whether T2 stays joined to RQ-<n> after the lift-out, so a later reply in T2 may belong on RQ-<p> only or on both. The row rightly asserts nothing about RQ-<n> for that reply | book question for the PM through write-prd | no |
| pr2.04 | proof.lb1034-only-the-assignee-or-a-legal-admin-may-lift-out | weak-expected | 'his page shows a refusal next to the Lift out control' has no words: the book gives none for the who-may refusal, so a refusal with a raw error code passes | book question for write-prd: the words of the who-may refusal; then name them in the row and add a raw code to fail if | no |
| pr2.05 | proof.lb1034-a-lifted-out-line-pressed-again-on-a-page-opened-before-says-where-it-went | not-runnable | a build that updates Mia's open page live after Sam's press would hide Lift out without a reload, and Mia could not press; the book says nothing on live updates of screen.request-page, so this is only a risk to the run | optional: say that if Mia's page no longer offers the control, her browser makes the lift-out call with the line's id, and the api reply names RQ-<p> | no |
| pr2.06 | proof.lb1034-two-lift-outs-of-one-line-at-once-make-one-request | wrong-build-passes | a browser release in the same instant does not force both reads before either write; a claim-less build can pass a pair by luck. 10 pairs make a lucky pass of all 10 unlikely, which is the book's way for race rows, since the server run cannot be paused | none now; keep 10 pairs | no |
| pr2.07 | proof.lb1034-two-lift-outs-of-one-line-at-once-make-one-request | seeded-wrong | the seed is run 10 times by the same Priya and Omar; while RQ-<n1> is open, legal-request.join-channel-ask.r.the-same-ask-joins-the-first may let Clavia judge Priya's 'NDA with Acme-<run2>' or Omar's second Acme mail as the same thing as run 1's, so a seed run joins the wrong request and the row is blocked, not wrong | optional: if a seed run K joins a request of another run, mark the row blocked, not failed, as row 2 does for its join | no |
