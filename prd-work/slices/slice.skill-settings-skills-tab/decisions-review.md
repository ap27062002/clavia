---
slice: slice.skill-settings-skills-tab
kind: decision-review
round: 1
reviewer: harshal-skills-agent
status: done
---

# Decision review, round 1: slice.skill-settings-skills-tab

| measure | count |
|---|---|
| outcomes checked | 5 |
| one-way doors open | 2 |
| two-way doors re-tested | 1 |

The three one-way decisions (where skills are kept, who may add and change, the screen copies the
enterprise chat) were made by Harshal Kotti on 2026-11-16 (pm:answers.md). Two agent decisions are
two-way: built-ins stay out of Settings, a name is unique among Clavia's skills.

Hidden one-way door? Yes, one: whose chats read a skill. Clavia loads any of its skills in any
person's chat (case e_6afb06ed5f427533ee615a6f). That is a privacy door and stays open for the PM
(q.skill-whose-chats-use-a-skill). What a delete erases is the second (q.skill-keep-and-erase).

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| f.1 | a skill added by one person reaches every Clavia chat | privacy | case e_6afb06ed5f427533ee615a6f | no: the PM's words allow any user to add skills for now; the question asks if that stays | open |
