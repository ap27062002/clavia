---
id: dec.2026-11-28.teams-adds-someone-else-as-slack-does
kind: decision
title: In Teams too, somebody other than the requester who replies is added to the request, with a note only they see
status: agreed
---

# In Teams too, somebody other than the requester who replies is added to the request, with a note only they see

## 1. Question
In Teams, a reply to a request's post from anybody but its requester: does Teams match Slack, which now adds them?

## 2. Choice

```decision
id: dec.2026-11-28.teams-adds-someone-else-as-slack-does
question: In Teams, a reply to a request's post from anybody but its requester: does Teams match Slack, which now adds them?
options: [Teams matches Slack: the reply is added to the request as coming from them, and Clavia's note to them is a message only they can see | Teams keeps the deal-team pop-up]
chosen: Teams matches Slack: the reply is added to the request as coming from them, and Clavia's note to them is a message only they can see
reason: pm:answers.md "Teams matches Slack: the reply is added to the request as coming from them, and Clavia's note to them is a message only they can see"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-28
answers: [q.legal-activity-teams-someone-else-replies]
changes: [legal-activity.take-channel-reply.r.someone-else-in-teams-is-added-too, feat.intake-channels.scope.teams-the-requester-answers]
may_change_if: the PM wants Teams to differ from Slack here
```

## 3. Why
Nishtha Sharma picked the recommended option on a card on 2026-11-28. It is her own Teams line of
2026-11-25, which was not taken then because the Slack ruling of 2026-11-21 won
(pm:request-2026-11-25-teams-intake.md "it goes to the request as coming from them, and Clavia's note to them is a message only they can see").
That ruling is now replaced by dec.2026-11-28.someone-else-in-the-thread-is-always-added, so Teams
follows Slack. Teams cannot show a reply to a channel post to one person only, so where the note
goes in a channel is asked as q.legal-activity-teams-where-someone-elses-note-goes, the same open
point as the edit note's (q.legal-request-teams-where-the-edit-note-goes).
