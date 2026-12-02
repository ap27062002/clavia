---
slice: slice.legal-activity-send-reply-to-channel
kind: today-check
checker: today-checker-lb953
made_at: 2026-11-27T05:29:15Z
status: done
---

# Today check: legal's reply to the asker, the room shown before it goes, and the send into the thread

Round 3 (2026-11-27): t.19 added and re-opened. Round 2 (2026-11-27): t.05, t.11, t.12 re-checked after the reader's fix; t.14, t.16, t.17 re-read after their rewrite. Sample from `check.py --sample`: t.01, t.02, t.03, t.04, t.05, t.06, t.07, t.08, t.09, t.11, t.12, t.13, t.14, t.15, t.16, t.17 (16 of 18 claims).

Every cited automation is the only (so the highest) version in `backend/entities/WORKFLOW_DEFINITION/`: Add Note _30 (the other copy, `backend/docs/access-rollout/before/..._v25.json`, is older), Send Reply To Channel _2, Post To Channel _3, Post To Slack _2, Post To Gmail _2, Channel Room (gated) _4, Slack Room Members _7.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | RequestPage.tsx 4628-4687: the dialog shows title, the "Nothing is sent" line, the textarea, the status hint, then Cancel and Post it to the request; no member count, no names, no second confirm |
| t.02 | yes | yes | yes | sendMessageOnce passes id, kind reply, text, to: submitter, via only; LEGAL_ADD_NOTE parameters have no room field; app/src grep: 0 hits for 6b018d594116f0432c096093 and roomConfirmed; the 3 "in the room" hits are a chat hint and the docx paginator, not the room |
| t.03 | yes | yes | yes | n_gate refuses non-legal non-assignee, answers a D-channel with the asker alone, else routes slack; Slack Room Members v7 n_ids takes the first 50; n_cls sorts asker / deal team / legal by email, else outside; other apps get "not built". The only other hits for the id are solution maps and a solution_linked_assets row, no caller |
| t.04 | yes | yes | yes | edges n_act -> n_touch (lastActivityAt) -> n_sdIf (activity.to EXISTS and thread.app EXISTS) -> n_sd, whose parameters are only requestId and lineId; `a.to` is set only when !replyTo && reply |
| t.05 | yes | yes | yes | round 2: now limits "read unseen" to Slack channel members and says Gmail goes to the thread's starter only, matching Post To Gmail v2 n_mk (to = first From, no cc); the three quotes found again. Round 1: holds no, the Gmail half said anyone on the mail reads it |
| t.06 | yes | yes | yes | n_plan skips on: not fromNote/writer/assignee, wrong request, ev not reply or internal, msg.state received, no `to`, a replyTo, no thread app or source not in the 4; no read of pr.status anywhere in the plan; deploymentState.status DEPLOYED, deployedVersion 2 |
| t.07 | yes | yes | yes | Post To Channel v3 n_plan: slack and gmail routes only, else "Sending to <app> is not built yet"; no connection (or an undeployed deployment) is refused; n_stopN returns ok false, so the send's n_res marks failed |
| t.08 | yes | yes | yes | n_plan: `if (str(lp.ev) != 'reply' \|\| lp.internal == true) return skip('A note stays inside the request.')`, before any claim |
| t.09 | yes | yes | yes | RequestPage.tsx 2304 sayAs is 'note' for legal and 2356 posts kind: sayAs; such a line has no `to`, so Add Note's n_sdIf does not even call the send, and the send would skip it anyway |
| t.11 | yes | yes | yes | round 2: now says n_mark writes claimedUntil 0 on a sent line, so the claim test admits it, and the only guard is n_plan's earlier msg.state read; quote "claimedUntil: 0]" found in n_res of v2. The window also covers a post slower than 60 s (claim runs out mid-post), which "after its claim ends" covers. Round 1: holds no, the claim said only unsent, failed or expired lines may be taken |
| t.12 | yes | yes | yes | round 2: now limited to an answered ok false, and names the throw path: "fallbackMode": "STOP" found (14 nodes in v2, incl. n_post), and Post To Channel n_sl/n_gm, Post To Slack n_post, Post To Gmail n_send, Add Note n_sd are all STOP. Round 1: holds no, the claim did not name the thrown-error limit |
| t.13 | yes | yes | yes | app/src grep: 0 hits for "Not sent", sentId, msg.state, msg?.state, claimedUntil, 6b0173984116f0432c0945c3; intakeRecords.ts 226 msg type has no state; the "Try again" hits are wait cards, documents and review, none on an activity line |
| t.14 | yes | yes | yes | round 2: the Add Note quote is now code, "mayAct = true" in n_3ba3q (set when signed in and the request is readable, no role read); send n_plan lets fromNote through before the writer/assignee check. Round 1: yes, the old quote was the description |
| t.15 | yes | yes | yes | n_plan appends "(<file> is / <n> files are on <number>[: <portal>/intake/<number>])"; the link only when portalBaseUrl is set; Post To Slack and Post To Gmail take text only, no file |
| t.16 | yes | yes | yes | round 2: now says n_mark replaces the whole msg (channel, state, at, claimedUntil 0, sentAt+sentId or error) and the token is dropped; matches n_claim's four fields and n_res's st map. Round 1: yes |
| t.17 | yes | yes | yes | round 2: now states the Re: rule and the empty-subject case, as in Post To Gmail v2 n_mk; to = first From not labelled SENT/DRAFT, html body, no cc, no template. Round 1: yes, with that nuance noted |
| t.19 | yes | yes | yes | round 3: RequesterPortal.tsx 347 Send Answer calls addNote({ id, kind: 'reply', text: body }) and 367 the line reply passes replyTo, neither passes to; intakeActions.ts builds a fresh parameters object with only(params), so undefined `to` is dropped and the stored "{{to}}" template is not sent; Add Note v30 sets a.to only when !replyTo && reply && p.to, so n_sdIf (activity.to EXISTS) never calls the send |
