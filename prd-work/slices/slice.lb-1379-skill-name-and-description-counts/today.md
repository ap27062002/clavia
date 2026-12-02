---
slice: slice.lb-1379-skill-name-and-description-counts
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory-2026-11-26/inventory.json
reader: today-reader-lb-1379-skill-counts
made_at: 2026-11-29T18:20:00Z
status: draft
slice_kind: bug
---

# Today: Skill name and Description stop at their limit with no word about it

The code was read on origin/main (9f4621e8a), then changed by this slice. The inventory read is the 26 Nov one
(`prd-work/inventory-2026-11-26/inventory.json`), the only one whose sources name both the `be` and the `fe` root;
the run-day `prd-work/inventory.json` names `be` alone, so every `fe:` quote fails T4 there.

## 1. The ask
> Skill name and Description are cut short at 100 and 1024 characters with no line saying so; the boxes should say
> how much they hold as the text nears the limit (Atlas LB-1379, from the automated QA run: "name holds 100,
> description 1024, no line says the text was cut").

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:skill.create-skill.r.length-limits.lb-1379 | rule-differs | skill.create-skill.r.length-limits | the Skill name and Description boxes stop at 100 and 1024 characters with no line saying the text was cut (Atlas LB-1379) |
| rule-differs:screen.settings.skills-create-submit.lb-1379 | rule-differs | screen.settings.skills-create-submit | the Skill name and Description boxes stop at 100 and 1024 characters with no line saying the text was cut (Atlas LB-1379) |

Seeds given to find_touched.py: skill.create-skill.r.length-limits, screen.settings.skills-create-submit.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| q.skill-length-limits | part-9-settings/skill/create-skill.md | reads | seed: the one-way question the rule waited on; engineering settled it for this ticket, so it is answered and names this slice's decision | t.05 |
| screen.settings.skills-create-submit | screens/part-9-settings.md | changes | seed: the control row's words now hold the count line under each box; why: gap rule-differs:screen.settings.skills-create-submit.lb-1379 | t.02, t.04 |
| skill | part-9-settings/skill/00-about.md | not touched | the thing of the seed rule; only the two boxes' own display changes, no field, meaning or link moves | n/a: not touched |
| skill.create-skill | part-9-settings/skill/create-skill.md | not touched | the action of the seed rule; it creates the same row and refuses the same way | n/a: not touched |
| skill.create-skill.k.too-many | part-9-settings/skill/create-skill.md | not touched | the case row points at the seed rule and its answer is unchanged | n/a: not touched |
| skill.create-skill.r.length-limits | part-9-settings/skill/create-skill.md | changes | seed: the rule's sentence now says the box shows its count near the limit; why: gap rule-differs:skill.create-skill.r.length-limits.lb-1379 | t.01, t.03 |
| skill.create-skill.x.a-long-name | part-9-settings/skill/create-skill.md | not touched | the example is the over-the-limit refusal, unchanged | n/a: not touched |
| skill.f.description | part-9-settings/skill/00-about.md | not touched | named by the rule; its 1024 meaning is unchanged | n/a: not touched |
| skill.f.name | part-9-settings/skill/00-about.md | not touched | named by the rule; its 100 meaning is unchanged | n/a: not touched |
| skill.f.skill | part-9-settings/skill/00-about.md | not touched | named by the rule; the 100,000 limit is server-side and unchanged | n/a: not touched |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/settings/SkillsTab.tsx | n/a | n/a | yes | added by reader: the create dialog the seed rule and control are about; `maxLength` on the two boxes, and now `countLine` renders "100 of 100" from 90 and "1024 of 1024" from 920 under each box, tied with `aria-describedby` |
| fe:clavia/settings/skills.css | n/a | n/a | yes | added by reader: the tab's own stylesheet; `.sk-count` is the small grey line under a box |
| fe:clavia/settings/SkillsTab.count.dom.test.ts | n/a | n/a | yes | added by reader: the new dom test proving the count appears only from 90 and 920 and is tied to its box |
| be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_6.json | 6 | 6 | yes | added by reader: `Legal Intake \| Skills`, whose own refusal names the three limits the boxes keep (t.05) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Skill name box stops at 100 characters and shows "100 of 100" once it holds 90 or more. | skill.create-skill.r.length-limits | fe:clavia/settings/SkillsTab.tsx "const NAME_MAX = 100" | yes |
| t.02 | That count line is tied to the box for a screen reader with aria-describedby, and is absent below 90. | screen.settings.skills-create-submit | fe:clavia/settings/SkillsTab.tsx "aria-describedby={nameCount ? 'sk-name-count' : undefined}" | yes |
| t.03 | The Description box stops at 1024 characters and shows "1024 of 1024" once it holds 920 or more. | skill.create-skill.r.length-limits | fe:clavia/settings/SkillsTab.tsx "const DESCRIPTION_MAX = 1024" | yes |
| t.04 | The count line is one shared shape, `<what the box holds> of <its limit>`, under its own box. | screen.settings.skills-create-submit | fe:clavia/settings/SkillsTab.tsx "of ${max}" | yes |
| t.05 | The three limits are unchanged, and the refusal over a limit is still the server's own sentence. | q.skill-length-limits | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_6.json "A skill name can be at most 100 characters." | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no json id path; the two fields are stored plain on e_skill_ai_agent | 0 |
| used-by | grep for callers of `countLine` and the two box ids across app/src: the create dialog alone | 0 |
| history | skill.create-skill writes no history row (its page's `writes_history` is empty) | 0 |
| timer | no automation or timer reads the skill name or description limits | 0 |
| shared-code | SkillsTab.tsx is used by the Settings modal alone (SettingsModal.tsx) | 0 |
| copy | no control copies a skill (the action page's copy case is n/a) | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- Before this slice the two boxes cut the text at 100 and 1024 with nothing on screen saying so (the gap rows), and nothing in the book said what a box shows as its text nears a limit: t.01 to t.04 are the change this slice makes, and t.05 is the part that already stood.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
