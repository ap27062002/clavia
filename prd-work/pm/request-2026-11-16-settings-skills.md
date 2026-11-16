---
who: Harshal Kotti
date: 2026-11-16
kind: request
part: part-9-settings
source: said in a Claude Code session on 2026-11-16, for Settings › Skills
---

# Request: Settings › Skills works as the enterprise chat's Skills tab does

Harshal Kotti, on the PM team, asked for the Skills tab of the Settings modal on 2026-11-16. His
words, as given, in the order he said them:

Now I want the skills tab. Same as the yes [ES, enterprise chat] tab. Also check for the automation or data process or object that it gives… tell me whether I should use the same or create new one.

UI should be completely similar, just you need to check that the data storage that it should be completely similar in the same object, or it should be different.

any user would be able to add their [own] skills for now.

## How the words were read

- "the yes tab" and "ES" are the enterprise chat app (enterprise search) of the same platform, whose
  Settings › Skills tab the modal copies (Atlas LB-780).
- "the same object" is the platform object the enterprise chat keeps its skills in,
  `e_skill_ai_agent`. One row is one skill; `accessibleTo` names the agents that may load it. The
  enterprise chat's rows say `ai_agent/enterprise_search_agent`; Clavia's say `ai_agent/clavia_agent`.
- "any user would be able to add their own skills" is read as: anyone signed in adds a skill, and
  changes or deletes only the ones they added. He confirmed this reading in the same session.
