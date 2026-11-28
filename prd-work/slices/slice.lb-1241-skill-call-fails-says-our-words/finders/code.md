---
finder: code
slice: slice.lb-1241-skill-call-fails-says-our-words
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | `failureMessage` is shared by about 10 screens, and open PR #911 changes it for offline calls. | Changing it here would collide with #911 and change other screens. | fe:data/callable.ts "export function failureMessage(failure: unknown, fallback: string): string {" | closed: the fix is a local skillFailure in SkillsTab; the shared helper is not touched |
| code.2 | A refusal that landed (the skill is gone) must still show its own words. | Mapping every failure to the fallback would hide 'That skill is gone.' | fe:clavia/settings/SkillsTab.tsx "setFailed(failureMessage(e, 'The skill was not deleted. Try again.'))" | closed: only a TypeError (a call that never landed) takes the fallback; a test covers the landed refusal |
