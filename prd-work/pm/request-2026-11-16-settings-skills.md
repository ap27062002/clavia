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

## Follow-up, 2026-11-16

Harshal Kotti answered three more questions on 2026-11-16, in a question dialog in a Claude Code
session:

1. "Skills: whose Clavia chats use a skill someone adds?" He chose "Everyone's, like ES" (option
   text: "Record as decided; matches today's behaviour and the enterprise chat. Nothing to build.").
   Earlier in the session he had said "I want exactly same handling" as the enterprise chat.
2. "The legal-* skills (legal-nda-triage, intake-triage, escalation-note, …) are scoped to Clavia on
   QA. Keep them?" He answered "same as ES app": keep them, shown as the workspace's shared skills
   with the Admin badge and not editable by others, as the enterprise chat shows its shared skills.
3. He kept the two UAT test skills, lb-qa-skills-tab and lb-qa-upload-md. Nothing to do.

### How the words were read

- "Everyone's, like ES" answers q.skill-whose-chats-use-a-skill: a skill one person adds is offered
  in every Clavia chat, as the enterprise chat offers every skill scoped to it. That is what Clavia
  does today, so nothing is built.
- "same as ES app" answers q.skill-the-workspace-legal-skills: the legal skills stay with Clavia,
  and the Skills tab lists them like any skill the person did not add (Author Admin, no ⋮ menu,
  read-only), which the tab already does.
