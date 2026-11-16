---
finder: code
slice: slice.skill-settings-skills-tab
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the object is shared by every agent of the tenant | a read or write that does not name Clavia would list or change the enterprise chat's skills | e_skill_ai_agent rows with accessibleTo of other agents on UAT; refused in run 6afb04821a8e6965e9e8db20 |
| code.2 | Clavia's built-in skills live on the same object | listing or saving them would let anyone rewrite Clavia's own behaviour | refused in run 6afb04870d0d4429318a2de0 |
| code.3 | a skill reaches every Clavia chat, not only its author's | a private note in a skill is read in other people's chats | case e_6afb06ed5f427533ee615a6f (userId 86073) loaded a skill of user 51870 |
