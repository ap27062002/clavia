---
status: done
round: 1
reviewer: gap-reviewer (fresh; confirmed and dropped no row of this scan)
sample: review/sample-round-1.json
---

# Gap review, round 1 (feat.intake-channels)

- Rows in the sample: 20
- Rows checked: 20
- Rows upheld: 18
- Rows refuted: 2 (1 wrong-fact, 1 wrong-label)

## Versions checked

The inventory names Add Note v9, Create Request v9 and the gated create v11, and quotes
`_9.json` / `_11.json` files. No such file exists in this worktree, in any other worktree, in the
main checkout, or anywhere in git history (`git log --all` shows `6adca356..._0/_7`,
`6ae30751..._2/_6/_7`, `6add009a..._0/_1/_5/_7` only). So `_7.json` is the highest saved version,
and no quote is `stale` by the method's rule. I could not read v9 or v11 (orbit is out of bounds).

Cross-check that does not need the files: the inventory itself was made from the newer versions,
and none of its 124 automations names Slack, Teams, Gmail, Graph or a channel, in name, trigger or
calls. Its only non-callable, non-schedule triggers are DocuSign events and one storage change.
Create Request v9's calls are Legal Document Add, Show Request and Repository Import. So every
missing-action row below holds whatever v9 and v11 say. Only the gate logic of the access row
depends on v11's code, and that row is refuted on other grounds.

## Findings

| id | gap row id | kind | evidence (alias:path "quote") | refuted |
|---|---|---|---|---|
| g1.01 | missing-action:legal-request.lift-out-joined-ask | upheld | fe:clavia/intake/RequestPage.tsx "const ch = channelByKey(e.via)" draws the line; no "Lift out" / liftOut anywhere in app/src; book page `ours: no-code-yet` | no |
| g1.02 | missing-action:legal-request.answer-channel-ask | upheld | be:entities/ai_agent/clavia_agent_124.json "One agent for a new chat, Submit"; no ai_agent file names Slack, Teams or Gmail | no |
| g1.03 | rule-differs:legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room | wrong-label | real: fe:clavia/intake/RequestPage.tsx "Nothing is sent: no email, and no message" is the whole lead; no count, names or confirm. Rule is `decided` as quoted. Severity should be `privacy`, not `normal`: the rule's only job is to stop legal's reply reaching people outside the deal team, and the row's own slice is slice.legal-activity-send-reply-to-channel, so it is built together with the send. Once that send exists, a missing warning shows deal words to outsiders. With `privacy`, levels.gap_level makes it `main`, not edge. | yes |
| g1.04 | missing-action:legal-activity.take-channel-reply | upheld | be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json "what: 'replied: ' + str(m.bodyPreview)" only reads replies to an email the app sent (`em.replyIds`, `em.sentAt`); nothing reads a joined Slack/Teams thread | no |
| g1.05 | missing-action:legal-intake-settings.connect-teams | upheld | fe:data/connectors.ts "export type ConnectorKey = 'outlook' \| 'sharepoint' \| 'docusign'" | no |
| g1.06 | missing-action:legal-intake-settings.connect-gmail-mailbox | upheld | fe:data/connectors.ts "export type ConnectorKey = 'outlook' \| 'sharepoint' \| 'docusign'"; Gmail in app/src is only a label and an icon (fe:clavia/chat/sources.tsx "gmail: { label: 'Gmail'") | no |
| g1.07 | missing-action:legal-intake-settings.connect-outlook-mailbox | upheld | fe:data/connectors.ts "key: 'outlook', name: 'Outlook', icon: 'microsoft-outlook', level: 'person'" is each person's own, not legal's mailbox | no |
| g1.08 | missing-action:legal-intake-settings.connect-slack | upheld | fe:data/connectors.ts "export type ConnectorKey = 'outlook' \| 'sharepoint' \| 'docusign'" | no |
| g1.09 | missing-action:legal-request.join-channel-ask | upheld | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "String number = 'RQ-' + next"; no look-up for an open request from the same sender before it | no |
| g1.10 | missing-action:legal-request.listen-to-gmail | upheld | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "String source = str(p.source) ?: 'manual'"; inventory has no Gmail trigger | no |
| g1.11 | missing-action:legal-request.listen-to-outlook | upheld | be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json "each email still watched" (a draft, or a sent email's replies) | no |
| g1.12 | missing-action:legal-request.listen-to-slack | upheld | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "String source = str(p.source) ?: 'manual'"; inventory has no Slack trigger | no |
| g1.13 | missing-action:legal-request.listen-to-teams | upheld | same quote; inventory has no Teams or Graph trigger | no |
| g1.14 | rule-differs:legal-intake-settings.legal-intake-create-request.r.a-channel-call-keeps-its-sender | wrong-fact | target_says drops the rule's status. prd/part-9-settings/legal-intake-settings/legal-intake-create-request.md has `status: unknown`, `questions: [q.legal-request-channel-how-the-run-knows-the-channel-called]`, and that question (prd/part-4-requests/legal-request/raise-from-channel.md) is `door: one-way`, `status: open`, "default_if_no_answer: wait". find.py's own candidate said "[unknown, default of q.legal-request-channel-how-the-run-knows-the-channel-called] wait". Under scan-gaps "A rule or ripple row with status `unknown` is skipped too, unless its open question has a `default_if_no_answer`", and "wait" gives no target, so this rule has no target to differ from. The code read is right (be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json "boolean signedIn = hasId \|\| email"), but the part that is a real gap today (no channel caller is let through, while `who_may` lists actor.channel) is already held by missing-action:legal-request.raise-from-channel ("nothing calls it as actor.channel"). The slice was also moved to slice.legal-request-match-channel-sender, which is another action's slice. Drop it, or keep it only with target_says starting `[unknown]` and the row parked as a book question. | yes |
| g1.15 | missing-action:legal-request.notice-channel-ask | upheld | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "String source = str(p.source) ?: 'manual'"; inventory has no listener | no |
| g1.16 | missing-action:legal-request.raise-from-channel | upheld | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "String source = str(p.source) ?: 'manual'"; inventory: the only callers of Create Request are the gated create and its three LB-867 test copies | no |
| g1.17 | missing-action:legal-request.read-channel-ask | upheld | be:entities/ai_agent/clavia_agent_124.json "One agent for a new chat, Submit" | no |
| g1.18 | missing-action:legal-request.reply-to-mail-ask | upheld | be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json "each email still watched" | no |
| g1.19 | missing-action:legal-request.save-channel-thread | upheld | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "req.thread = p.thread" only copies what a caller sends | no |
| g1.20 | missing-action:legal-request.start-channel-agent | upheld | be:entities/ai_agent/clavia_agent_124.json "One agent for a new chat, Submit"; the other two agents (e_6ad3251c4557fe49f9837b64_70.json, legal_brain_word_agent_1.json) name no channel | no |

## Labels checked on upheld rows

- All 18 upheld rows are `missing-action`, which matches: every book page is `ours: no-code-yet`.
- `normal` fits them today. Nothing is sent, charged or deleted, and no one waits part way.
  find.py's `part-way` guess was rightly lowered.
- Each slice is the suggested `slice.<thing>-<action>` and names its own action.

## After reading the confirmers' notes

- Part 4 confirmer saw the privacy point on g1.03 and kept `normal` "judged by today's code".
  I disagree, for the reason in g1.03: the row is in the send's own slice.
- Part 9 confirmer knew g1.14's rule was `unknown` and confirmed it anyway. The scan-gaps rule says
  skip it. Their real point (who_may names actor.channel, the gate refuses it) is a book problem
  and is held by raise-from-channel.
- Both confirmers asked for v9 / v11 to be saved. I agree. It changes no row here.
