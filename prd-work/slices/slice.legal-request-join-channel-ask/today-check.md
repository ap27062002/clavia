---
slice: slice.legal-request-join-channel-ask
kind: today-check
checker: today-checker-fresh
made_at: 2026-11-23T15:18:03Z
status: done
skill_version: git:746d10f06 files:882d9a07
---

# Today check: joining a second channel ask to an open request

Sample from `check.py --sample`: t.03, t.05, t.07, t.08 (4 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | joinedAsk.ts line 11-12 joinedLabel builds the template; RequestPage.tsx 557 renders JoinedLine when e.joined is set, inside the Event drawn on the Activity tab (tab 'activity'); intakeRecords.ts 1855 sets joined only when msg.joinedFrom is present |
| t.05 | yes | yes | yes | joinedLabel falls back to 'Joined from another thread' when no name; channelByKey (common.tsx 199) returns null for any key outside CHANNEL (outlook, teams, slack, salesforce, gmail, lower-cased); the channel comes from msg.channel or row.via |
| t.07 | yes | yes | yes | legal_activity_5.json is the only version on disk; msg declares subject and body with additionalProperties true (both copies, lines 191-203 and 584-596); joinedFrom, channel, liftedTo, liftedNumber appear only in the frontend type and reader (intakeRecords.ts 225, 1855-1859), no backend file writes them yet; answers.md has q.legal-activity-msg-writer as developers' call |
| t.08 | yes | yes | yes | the quoted words are a JSDoc comment (RequestPage.tsx 569), but the code under it does it: JoinedLine (575-600) and the render at 557; the book page join-channel-ask.md says ours: no-code-yet, so the disagreement stands |
