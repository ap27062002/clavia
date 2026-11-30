---
finder: code
slice: slice.lb-1311-name-kept-as-given
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The other side's name lives in two places on the draft — the counterparty facts (`counterparty.name` / `counterparty.legalName`) and the `counterpartyName` column kept in step with them — so the skill's words have to hold both, or one drifts from the other. | A name kept only in the facts leaves the column showing the old one, and the card and the list read different names. | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "counterpartyName = str(set.counterparty.legalName) ?: str(set.counterparty.name)" |
| code.2 | The skill's step 1 is the whole of the lookup: the platform's web search tool finds a company and the model reads the answer. The fix can only be words in the step, since no code turns a name into a list. | Nothing in `app/` or the automations does the matching, so a test can only prove the words are there, not what the model then chooses. | be:.claude/skills/intake-drafting/SKILL.md "look up its registration on the web before anything else" |
| code.3 | The agent's own instructions already carry the same requirement, and a skill is loaded as the answer to a loadSkill call, so the two must not disagree. | The LB-469 lesson: a rule only in the instructions or only in the skill still let the wrong way through. | be:entities/ai_agent/clavia_agent_2919.json "Store names, email addresses, dates and numbers exactly as the person gave them" |
| code.4 | The skill is deployed on the tenant (`clavia_intake_drafting_skill`), and the repo copy under `backend/.claude/skills/` is a saved export of it, so the tenant copy is what runs until somebody deploys the changed words. | Editing the export alone changes nothing a person sees until the skill is deployed on QA. | backend/.claude/skills/intake-drafting/skill.json "clavia_intake_drafting_skill" |
