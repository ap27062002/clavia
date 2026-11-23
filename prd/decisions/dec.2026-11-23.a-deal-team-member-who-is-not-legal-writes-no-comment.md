---
id: dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment
kind: decision
title: A deal-team member who is not legal writes no comment in Clavia, so they tag nobody and nothing of theirs goes out
status: agreed
---

# A deal-team member who is not legal writes no comment in Clavia, so they tag nobody and nothing of theirs goes out

## 1. Question
Where does a deal-team member who is not legal write a comment that tags the requester?

## 2. Choice

```decision
id: dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment
question: Where does a deal-team member who is not legal write a comment that tags the requester?
options: [in Reply on the requester view, which gains the tag picker with @Requester and the deal team | in the request page's Activity box, which is opened to a deal-team member who is not legal | nowhere yet: the permission stands, and the box comes in a later phase]
chosen: nowhere: a deal-team member who is not legal cannot write a comment in Clavia, so they tag nobody and nothing of theirs goes out; only legal, legal members of the deal team among them, comments and tags the requester, and the requester view's Reply is unchanged
reason: pm:answers.md "non legal deal team member will not be able to send comment from clavia"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-23
answers: [q.legal-activity-channel-where-a-deal-team-member-tags-the-requester]
replaces: [dec.2026-11-23.a-deal-team-members-tag-of-the-requester-goes-out]
changes: [legal-activity.send-reply-to-channel, legal-activity.send-reply-to-channel.r.a-deal-team-members-tag-of-the-requester, legal-activity.send-reply-to-channel.r.where-a-deal-team-member-tags-the-requester, legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out, legal-activity.legal-intake-add-note, legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room, feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source]
may_change_if: the PM opens a comment box in Clavia to a deal-team member who is not legal
```

## 3. Why
Nishtha Sharma answered on a card on 2026-11-23, in her own words rather than one of the three options: pm:answers.md "non legal deal team member will not be able to send comment from clavia". A deal-team member who is not legal cannot write a comment in Clavia at all, so they cannot tag the requester and nothing of theirs goes out through the request's source. That takes back, in effect, her answer of the same day to q.legal-activity-channel-a-deal-team-members-tag-goes-out, so this page replaces dec.2026-11-23.a-deal-team-members-tag-of-the-requester-goes-out. `who_may` on legal-activity.send-reply-to-channel and legal-activity.legal-intake-add-note no longer holds actor.stakeholder, and the "legal posts" rule (legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out) and the room shown to "somebody in legal" (legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room) name legal alone again. Her request's "Anyone on the legal or deal team can tag" is narrowed for such a member: only legal, legal members of the deal team among them, comments and tags in Clavia. The requester view's Reply under a note that names them is not changed by this answer.
