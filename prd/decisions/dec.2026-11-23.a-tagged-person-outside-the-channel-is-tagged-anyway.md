---
id: dec.2026-11-23.a-tagged-person-outside-the-channel-is-tagged-anyway
kind: decision
title: A tagged person outside the channel is tagged anyway, and Slack or Teams decides what they see
status: agreed
---

# A tagged person outside the channel is tagged anyway, and Slack or Teams decides what they see

## 1. Question
A person tagged with the requester has a Slack or Teams user with their login email but is not in the channel. What happens?

## 2. Choice

```decision
id: dec.2026-11-23.a-tagged-person-outside-the-channel-is-tagged-anyway
question: A person tagged with the requester has a Slack or Teams user with their login email but is not in the channel. What happens?
options: [they are written as a plain name, the same as somebody not found, and nobody is invited | they are tagged anyway, and Slack or Teams decides what they see | Clavia invites them to the channel and tags them]
chosen: they are tagged anyway, and Slack or Teams decides what they see
reason: pm:answers.md "they are tagged anyway, and Slack or Teams decides what they see"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-23
answers: [q.legal-activity-channel-a-tagged-person-outside-the-channel]
changes: [legal-activity.send-reply-to-channel.r.a-tagged-person-outside-the-channel, feat.intake-channels.scope.others-tagged-go-in-the-one-message]
may_change_if: the PM wants non-members written as a plain name, or invited
```

## 3. Why
Nishtha Sharma picked the second option on a card on 2026-11-23, not the recommended one. Clavia tags the person as it tags anybody found by their login email, invites nobody, and leaves to Slack or Teams what a non-member is shown.
