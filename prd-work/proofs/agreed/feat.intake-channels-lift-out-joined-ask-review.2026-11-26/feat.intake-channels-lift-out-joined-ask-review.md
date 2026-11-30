---
id: proof-review.intake-channels-lift-out-joined-ask.round-3
kind: proof-review
slice: feat.intake-channels
reviewed_by: proof-reviewer-lb1034-r3b
round: 3
status: done
---

# Proof review: feat.intake-channels, round 3, second pass (slice.legal-request-lift-out-joined-ask)

Scope: the 5 draft rows that prove the rules of part-4-requests/legal-request/lift-out-joined-ask.md (5 rules, 1 journey step; `check --slice prd-work/slices/slice.legal-request-lift-out-joined-ask` is 0 on every P check). Read from the book alone: the action page, legal-activity/legal-intake-update-field.md (r.assign-by-user-or-by-name, and "put that person's handle and name on every line it writes"), legal-activity/00-about.md (legal-activity.f.who), kinds-legal-activity-ev.md, and the seed rows proof.a-second-ask-by-mail-joins-the-slack-request and proof.a-yes-with-no-tag-raises-the-request-with-its-source. No code was read. I wrote none of the rows and did no earlier round or pass (kept as ...-review-round-1.md, ...-round-2.md and ...-round-3-first-pass.md).

Round 3 first pass re-check:

| first-pass finding | now |
|---|---|
| pr3.01 | fixed: row 1's run part says 'is one mail in that thread', with no 'plain-text' |
| pr3.02 | fixed: row 1 adds stored 'RQ-<p>'s thread does not name Priya's Slack thread' and a run part reading that Slack thread for 5 minutes for no 'Moved to' reply, both in fail if |
| pr3.03 | fixed: row 2 adds stored 'RQ-<p>'s thread does not name T1' and run 'T1 gets no Moved to reply', both in fail if |
| pr3.04 | fixed: row 2 counts only 'Moved to' replies in T2, and says a passed-on reply or a requester-view update is not counted |
| pr3.05 | fixed as asked, but the new 'no row whose who is Mia' part fails a right build: pr3b.01 |
| pr3.06 | fixed as asked, with the same fault: pr3b.02 |
| pr3.07 | fixed: row 5 snapshots A0 just before Ben's call and allows only Mia's one assign line and its last activity move until Mia's press; the assign writes one line (r.assign-by-user-or-by-name), so a right build passes |
| pr3.08, pr3.09 | still open book gaps, filed as f.2026-11-26-the-moved-to-mail-has-no-template and f.2026-11-26-does-a-lifted-out-request-get-its-created-message; carried |
| pr3.10 | still open, outside this slice; carried |
| pr3.11 | fixed: row 2 says 'or is more than one message in T2' |
| pr3.12, pr3.13, pr3.14 | still open book gaps (f.2026-11-26-a-lifted-out-request-later-deleted, f.2026-11-26-does-the-second-thread-stay-on-the-first-request, f.2026-11-26-no-words-for-the-lift-out-refusal); carried |
| pr3.15, pr3.16 | stay as they were; carried |
| pr3.17 | fixed: row 2 says if RQ-<p> is not read as an NDA the row is blocked, not failed |

## 1. Counts
| measure | count |
|---|---|
| proofs read | 5 |
| proofs with a wrong build tried | 5 |
| rules and journey steps checked against their row | 6 |
| findings, blocking | 2 |
| findings, not blocking | 9 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-joined-line-is-lifted-out-into-its-own-request | (a) a lift-out that copies RQ-<n>'s whole thread map, Slack T1 and Priya's mail thread, onto RQ-<p> and tells both; (b) the line moved off RQ-<n>; (c) a direct insert that skips the create run; (d) a 'Moved to' mail holding an internal host or a raw id; (e) a list that lags after the press | the seed joins Priya's mail 'Acme-<run> NDA, their draft attached' to RQ-<n>, raised from her Slack thread, and Omar's same words make his own request, so the list holds exactly 2 Acme-<run> requests before and 3 after; Mia assigns RQ-<n> to herself, so she is both owner and legal admin and may press; she leaves with no reload, so a lagging list shows 2; the Slack thread is read for 5 minutes after the press | (a) fails on 'does not name Priya's Slack thread' and the Slack thread's 'Moved to' check; (b) fails on the reopened line and the stored row; (c) fails on exactly 1 create run; (d) fails on the run part; (e) fails on 3 requests | pass |
| proof.lb1034-a-slack-joined-line-is-lifted-out-routed-as-a-channel-ask-and-its-thread-told | (a) RQ-<p>'s thread map copied from RQ-<n> (T1 and T2) and 'Moved to' posted into T1 too; (b) the new request given to Sam with no routing; (c) RQ-<n> re-routed to Grace; (d) the create run called as Sam, not actor.channel; (e) a second 'Moved to' reply in T2 later | 'QA <tag> Acme NDAs' is written first and switched on only after RQ-<n> was made and given to Sam, so only a fresh channel-ask routing gives RQ-<p> to Grace; Sam presses, so a caller-owned build gives it to Sam; Priya replies in T2 only once 'Moved to RQ-<p>' shows; only 'Moved to' replies are counted, so a right build's requester-view posts do not fail it; R0 is put back after | (a) fails on 'does not name T1' and T1's no 'Moved to'; (b) fails on Grace as owner and the ev clavia routing line; (c) fails on RQ-<n>'s stored assignee Sam; (d) fails on the run part; (e) fails on 'no later Moved to reply' | pass |
| proof.lb1034-a-lifted-out-line-pressed-again-on-a-page-opened-before-says-where-it-went | (a) Mia's second call writes a line or bumps RQ-<n>'s last activity time; (b) a second request; (c) a bare 'Already lifted out' with no number; (d) a second split line or 'Moved to' mail; and the other way round, a right build walked with the setup's values | Sam presses first and the test waits for his 'Joined, then split'; Mia then presses on the page opened before Sam's press, with no reload (or her browser calls with the line's id), so her call reaches the server after the line was lifted. Walked with the setup: Mia assigned RQ-<n> to Sam, and r.assign-by-user-or-by-name's run puts the caller's handle and name on the line it writes, so RQ-<n> already holds a legal-activity row whose who is Mia before any press | (a) fails on the before/after compare; (b) fails on exactly 2 asks, Omar's and RQ-<p>; (c) on the message naming RQ-<p>; (d) on 1 split line and 1 mail; but a right build fails 'neither RQ-<n> nor RQ-<p> has a legal-activity row whose who is Mia' and its fail if, because of Mia's own assign line from the setup (pr3b.01) | fix |
| proof.lb1034-two-lift-outs-of-one-line-at-once-make-one-request | (a) the losing call writes a line under the loser's name; (b) a check-then-write lift-out with no claim; (c) the loser sends a second 'Moved to'; and a right build walked with the setup's values | both calls are held in the browsers and released in the same instant, 10 times on 10 joined lines, so on most pairs both reads land before either write when there is no claim. Walked with the setup: Mia assigns each RQ-<nK> to Sam, so each RQ-<nK> holds an assign line whose who is Mia; on every K where Mia's call loses, her page shows 'Already moved' and that row is there | (a) fails on the who check for a K where Sam loses; (b) fails on 'both presses make a request'; (c) on exactly 1 mail; but a right build fails 'neither RQ-<nK> nor RQ-<pK> has a legal-activity row whose who is the person whose page showed Already moved' on every K Mia loses, about half of 10 (pr3b.02) | fix |
| proof.lb1034-only-the-assignee-or-a-legal-admin-may-lift-out | (a) a refused call that writes a line or bumps last activity time; (b) a server that trusts the caller key the browser sends; (c) the owner read when the page loaded; (d) only the assignee, not a legal admin; and a right build walked with the reassign | Ben, a lawyer and not the owner, sends Sam's user key as the caller; Priya, a requester, calls with L; Mia reassigns to Ben while Sam's page stays open, so Sam's stale press reaches the server after he lost the request; then Mia, a legal admin who is not the owner, presses while Ben owns it; A0 is read just before Ben's call, and the reassign writes exactly one assign line (r.assign-by-user-or-by-name), so a right build has A0 plus that one line | (a) fails on A0 plus one line and the last activity time; (b) fails on Ben's refused call; (c) on Sam's refused stale press; (d) on Mia's press making exactly 1 request | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3b.01 | proof.lb1034-a-lifted-out-line-pressed-again-on-a-page-opened-before-says-where-it-went | wrong-answer | the expected 'neither RQ-<n> nor RQ-<p> has a legal-activity row whose who is Mia', and the fail if 'either request has a row whose who is Mia', fail a right build: in the setup Mia assigns RQ-<n> to Sam, and legal-activity.legal-intake-update-field puts the caller's handle and name on every line it writes, so RQ-<n> holds Mia's assign line before her press | scope it to the press: 'neither request has a legal-activity row whose who is Mia written at or after her press' (the before/after compare of RQ-<n> already covers the rest); same words in fail if | yes |
| pr3b.02 | proof.lb1034-two-lift-outs-of-one-line-at-once-make-one-request | wrong-answer | the brother of pr3b.01: Mia assigns each RQ-<nK> to Sam, so each RQ-<nK> holds an assign line whose who is Mia; on every K where Mia's call loses, 'neither RQ-<nK> nor RQ-<pK> has a legal-activity row whose who is the person whose page showed Already moved' is false in a right build | 'no legal-activity row whose who is the person shown Already moved, written at or after the pair's release' on either request; same in fail if | yes |
| pr3b.03 | proof.lb1034-a-lifted-out-line-pressed-again-on-a-page-opened-before-says-where-it-went | weak-expected | the test waits only until Sam's page shows 'Joined, then split'; if a right build's lift-out still writes to RQ-<n> after that (its last activity time, or a record of the 'Moved to' mail), it can land inside the 'just before and just after Mia's press' window | optional: before Mia presses, also wait until Priya's 'Moved to RQ-<p>' mail has come | no |
| pr3.08 | all five | missing-proof | book gap, filed as f.2026-11-26-the-moved-to-mail-has-no-template: no mail template kind, subject number or link rule for the 'Moved to' mail | none until answered | no |
| pr3.09 | proof.lb1034-a-slack-joined-line-is-lifted-out-routed-as-a-channel-ask-and-its-thread-told | missing-proof | book gap, filed as f.2026-11-26-does-a-lifted-out-request-get-its-created-message | none until answered | no |
| pr3.10 | proof.a-second-ask-by-mail-joins-the-slack-request (seed row, outside this slice) | wrong-answer | the seed row still says 'one plain-text mail', against every-mail-is-made-from-a-template | fix it when that feature's rows are next reviewed | no |
| pr3.12 | all five | missing-state | no row reaches screen.request-page's deleted-item state for this action; filed as f.2026-11-26-a-lifted-out-request-later-deleted | none until the PM answers; then a row | no |
| pr3.13 | proof.lb1034-a-slack-joined-line-is-lifted-out-routed-as-a-channel-ask-and-its-thread-told | missing-proof | whether T2 stays joined to RQ-<n> after the lift-out; filed as f.2026-11-26-does-the-second-thread-stay-on-the-first-request | none until the PM answers | no |
| pr3.14 | proof.lb1034-only-the-assignee-or-a-legal-admin-may-lift-out | weak-expected | the refusal has no words in the book, so a raw error code passes; filed as f.2026-11-26-no-words-for-the-lift-out-refusal | none until the PM answers | no |
| pr3.15 | proof.lb1034-a-lifted-out-line-pressed-again-on-a-page-opened-before-says-where-it-went | not-runnable | when the call-with-the-line's-id fallback is used, 'Already moved' is read from the call's answer, not the page | none; note it in the run's evidence | no |
| pr3.16 | proof.lb1034-two-lift-outs-of-one-line-at-once-make-one-request | wrong-build-passes | a release in the same instant does not force both reads before either write; 10 pairs make a lucky pass unlikely | none now; keep 10 pairs | no |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr3b.01 | F-2026-11-26-548702: the pressed-again row counted Mia's own setup assign line; now "written at or after her press" | fixed after the last round, so no fresh reviewer read the fix; the person confirms it |
| pr3b.02 | F-2026-11-26-374906: the race row counted Mia's own setup assign line; now "written at or after the pair's release" | fixed after the last round, so no fresh reviewer read the fix; the person confirms it |
