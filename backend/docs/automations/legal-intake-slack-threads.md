---
nebula: 3
slug: "legal-intake-slack-threads"
name: "Slack threads reach the request (LB-1027)"
summary: "A reply in a filed Slack thread, a DM included, reaches Legal Intake | Take Channel Reply: it comes into the request, files are asked about, the markup reads as written, and a deleted request's thread gets nothing."
entities: [{"kind":"automation","name":"Legal Intake | Take Channel Reply"},{"kind":"automation","name":"Legal Intake | Slack Room Members"},{"kind":"automation","name":"AI Agent(Slack Deployment)"}]
planIds: []
updatedAt: "2026-11-24T09:04:26.709Z"
---
On QA (2026-11-24): Take Channel Reply `6b016e524116f0432c093de3` saved v9, deployed v8; Slack Room Members `6b018d584116f0432c09607c` saved v7, deployed v6; the Clavia Slack trigger `6b011e0f9c6ddc2267b73934` ("AI Agent(Slack Deployment)", deployment e_6b011e2e…) v7. All three non-standard until uacode #65422 merges; the trigger is patched by hand from that PR's `configs/library/workflow/ai-agent/slack.json`. Exports: `backend/entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_9.json`, `6b018d584116f0432c09607c_7.json`, `6b011e0f9c6ddc2267b73934_7.json`.

## Why (LB-1027)

A reply in a Slack DM thread whose request was already filed was lost and the person saw a "sign-in" error. The Slack trigger made every DM message a doorway (legal-request.notice-channel-ask.r.slack-has-three-doorways), so the reply started a new Clavia turn as the system user, adding it was refused ("not signed in"), and it never reached Take Channel Reply (legal-activity.take-channel-reply.r.the-askers-answer-comes-in).

## What it does

1. **The trigger** (Clavia branch only): `n_door` also returns `dmThread`. After `n_cvName`, a DM reply in a thread that has a request goes to Take Channel Reply (`n_dmIf` → `n_dmTake`, CONTINUE → `n_dmTIf` on status written, repeat, closed or gone → `n_dmUn` removes the reaction → `n_dmStop`); any other DM message is a turn (`2e5Ob`), as before. Every other agent's path is unchanged.
2. **Files in a reply** (Take Channel Reply): Clavia asks "I see you have uploaded something, do you want me to add this in documents in the request? Reply yes or no." (legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request), then whether it is a different version of a document already there (legal-activity.take-channel-reply.r.a-matching-file-becomes-the-next-version). Only the person who posted the file answers (legal-activity.take-channel-reply.r.a-file-from-somebody-else-is-asked-about). A short yes/no writes no line, and a second delivery of the same answer acts once (`thread.fileAnswerKeys`, legal-activity.take-channel-reply.r.a-line-comes-in-once). A file that is not Word, or cannot be fetched, leaves a note on the line (legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line).
3. **Confirm lines** (legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on): "Added this to RQ-n for <first name>|legal.", or "Sent your answer to <first name> on RQ-n." when the request was waiting on the requester.
4. **Closed and deleted requests**: a deleted request's thread gets nothing (legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing, dec.2026-11-21.a-gone-request-thread-gets-nothing). A closed one says once, in a DM: "RQ-n is closed. To start a new request, send me a new message, not a reply in this thread."
5. **Slack markup reads as written**: user mentions are named through `[Slack] Get User` (`66acfe1b`, the bot token of the thread's own connection), a channel with no name through Slack Room Members with the new `nameOnly` input (it returns the name after `n_info`, without the member list), and links, bold, italic, strike and `&amp;` are converted (Slack only).

## Tested

Local first (tenant 1, driver threads RQ-2054 in a channel and RQ-2055 in a DM), then QA in a DM with Clavia on RQ-1828: filed; legal's message reached the DM; the reply wrote a line, cleared Waiting and Clavia said "Sent your answer to Naman on RQ-1828."; a redline added as v2 and a side letter as its own document; a PDF got the note; the closed notice once; the deleted request silent. In #clavia-test a reply line read "Update for @naman.kumar: Hooli posted draft v3 (https://example.com/hooli-nda) in #clavia-test, …". The repo copies and their node cases are in uacode #65422.