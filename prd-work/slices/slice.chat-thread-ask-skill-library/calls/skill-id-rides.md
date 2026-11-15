---
slice: slice.chat-thread-ask-skill-library
kind: call
made: 2026-11-15 22:30 IST
by: Sujal Aggarwal's session (Claude), local app at localhost:5173 against qa.unifyapps.com, commit 4a4f3017
---

# A picked skill's id rides with New Chat's message, and Clavia loads it (hp.skill-id-rides)

request: New Chat, typed "/", the menu listed 14 skills (legal-work-product … legal-contract-summary; none of
Clavia's 5 working skills). Hovered legal-nda-triage, moved the mouse off (it stayed highlighted), pressed Enter:
one chip "/legal-nda-triage". Typed "What does this skill do? Answer in one line." and sent. CopilotDock passed
sendMessage({ message, skillIds: [<legal-nda-triage record id>] }).

answer: the sent bubble shows the skill as its own token "/ legal-nda-triage", and Clavia's answer starts
"Thought for 13s, read a skill" then "The legal-nda-triage skill evaluates inbound non-disclosure agreements …".
Conversation e_6af9e5389afd91474e95ea9c on QA.
