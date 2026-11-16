---
id: hard-parts.slice.skill-settings-skills-tab
kind: hard-parts
slice: slice.skill-settings-skills-tab
change: chg.2026-11-16.settings-skills
status: done
---

# Hard parts: slice.skill-settings-skills-tab

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| code | e_skill_ai_agent on UAT, the automation, the tab | finders/code.md | 3 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.shared-object | the object is shared by every agent | reads and writes must name Clavia | code.1 | run 6afb04821a8e6965e9e8db20 | skill.r.kept-on-the-enterprise-chat-object-scoped-to-clavia; proof: proof.skill-built-ins-stay-out-and-unchanged | kept |
| hp.built-ins | Clavia's own skills are rows of it | never listed, never changed | code.2 | run 6afb04870d0d4429318a2de0 | skill.r.built-in-skills-are-never-listed | kept |
| hp.every-chat-reads-it | a skill reaches every Clavia chat | privacy door for the PM | code.3 | case e_6afb06ed5f427533ee615a6f | q.skill-whose-chats-use-a-skill | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.shared-object, hp.built-ins |
| Scale and read limits | the list reads 500 rows; the automation reads 1000 Clavia rows for the name check; far above today's count |
| Abuse | the server checks the author on every change and delete |
| Who may do it | anyone signed in adds; author only changes or deletes (dec.2026-11-16.anyone-adds-a-skill-only-its-author-changes-it) |
| How it reaches people | hp.every-chat-reads-it |
