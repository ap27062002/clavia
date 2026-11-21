---
id: dec.2026-11-21.only-legal-acts-on-the-deal-team-pop-up
kind: decision
title: Only legal sees and acts on the pop-up to add a writer to the deal team, on the request page in the app
status: agreed
---

# Only legal sees and acts on the pop-up to add a writer to the deal team, on the request page in the app

## 1. Question
Somebody off the deal team writes in a joined thread, and a pop-up offers to add them to the deal team. Where does each person shown it see it, and may a deal-team member who is not legal add the writer, which would be a new permission?

## 2. Choice

```decision
id: dec.2026-11-21.only-legal-acts-on-the-deal-team-pop-up
question: Somebody off the deal team writes in a joined thread, and a pop-up offers to add them to the deal team. Where does each person shown it see it, and may a deal-team member who is not legal add the writer?
options: [on the request page in the app for the legal admin and the assignee, and in Slack for the deal-team members, who may then add the writer (a new permission); the line comes in once the writer is added | on the request page in the app for all of them, so only people who can open the request page see it; the line comes in once the writer is added | in Slack for all of them, in the thread, seen only by them; only lines written after the writer is added count | the scope stays the same: only legal can change the deal team, and only the legal people on the deal team can update it (her own words)]
chosen: the scope stays the same: only legal can change the deal team, and only the legal people on the deal team can update it (her own words); the pop-up is shown on the request page in the app to the legal admin, the assignee and the legal members of the deal team, and a deal-team member who is not legal is not shown it and cannot add the writer
reason: pm:answers.md "the scope stays the same: only legal can change the deal team. Only the legal people on the deal team can update the deal team". It narrows dec.2026-11-21.the-deal-team-pop-up-goes-to-legal-and-the-deal-team, which showed the pop-up to the whole deal team, down to its legal people.
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-21
answers: [q.legal-request-channel-where-the-deal-team-pop-up-shows]
changes: [legal-activity.take-channel-reply.r.where-the-pop-up-shows, legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up]
may_change_if: the PM wants deal-team members who are not legal to add a writer, which would be a new permission on legal-activity.legal-intake-change-deal-team
```

## 3. Why
Nishtha Sharma answered this on a card on 2026-11-21 in her own words, which are none of the three
options. No new permission is made: a deal team is still changed by legal alone, through
legal-activity.legal-intake-change-deal-team, which is unchanged. Her answer narrows
dec.2026-11-21.the-deal-team-pop-up-goes-to-legal-and-the-deal-team: the pop-up went to the legal
admin, the assignee and the deal team, and now goes only to legal people among them, the legal admin,
the assignee and the legal members of the deal team. The request page in the app is the one place
legal changes a deal team today, so that is where the pop-up shows. Her words do not say whether the
line that set the pop-up off comes into the request once the writer is added; that is asked as
q.legal-request-channel-a-writers-line-once-they-are-added.
