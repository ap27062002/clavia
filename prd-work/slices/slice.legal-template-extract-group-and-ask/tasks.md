---
id: tasks.legal-template-extract-group-and-ask
kind: tasks
slice: slice.legal-template-extract-group-and-ask
change: chg.2026-11-30.extract-group-and-ask-as-built
planned_by: slice-writer agent (Opus 5.5, templates-next-step)
status: draft
---

# Tasks: slice.legal-template-extract-group-and-ask

Written after the build. The front end is done on templates-fe with an in-memory backend; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-extract | feature-template-extract.md, scope dialog |
| depth | not weighed: written after the build | n/a |
| rows to cover | 8 rules | chg.md |
| proofs | proof.extract-msas-checks-and-grouping-card, proof.extract-msas-plan-and-wording-card, proof.extract-msas-skip-builds-what-most-agreed, proof.extract-a-tie-goes-to-the-newest, proof.extract-a-note-settles-the-wording, proof.extract-something-else-followed-or-asked-again, proof.extract-two-laws-two-templates, proof.extract-long-names-fit, proof.extract-one-signed-contract-acme | prd/proofs.md |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: groupItems, groupingCard | frontend (in-memory API) | the grouping | fe:clavia/templates/api/chat.ts "function groupItems(r: Run, flow:" | new, searched: groupItems in app/src |
| code-app: nextGroupStep, groupQuestionAnswer | frontend (in-memory API) | the plan, the wording question, the blanks card | fe:clavia/templates/api/chat.ts "function nextGroupStep(r: Run, flow:" | new, searched: nextGroupStep in app/src |
| code-app: GroupingCard, QuestionCard, BlanksCard | frontend | the three cards | fe:clavia/templates/chat/GroupingCard.tsx "export default function GroupingCard" | new, searched: Card in app/src/clavia/templates/chat |
| ai_agent: Extract | agent | compares the contracts clause by clause | none yet | new, searched: extract in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:extract-grouping-card | the grouping card always first, Build these to go on | frontend | code-app: groupingCard + GroupingCard | legal-template.extract-group-and-ask.r.the-grouping-card-is-always-shown | proof.extract-msas-checks-and-grouping-card, proof.extract-one-signed-contract-acme, proof.extract-long-names-fit | none | frontend | ua:code-app-agent | none | none | done on templates-fe |
| task:extract-wording-question | the wording question when a template has more than one contract and no note settled it; skip keeps what most agreed | frontend | code-app: nextGroupStep, groupQuestionAnswer | legal-template.extract-group-and-ask.r.the-wording-question, legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest | proof.extract-msas-skip-builds-what-most-agreed, proof.extract-a-note-settles-the-wording | task:extract-grouping-card | frontend | ua:code-app-agent | none | none | done on templates-fe (tie owed) |
| task:extract-blanks-card | the blanks card, one group per template, first contract's value with +N and "Also" | frontend | code-app: BlanksCard, blanksFor | legal-template.extract-group-and-ask.r.a-blanks-row-shows-the-first-contracts-value | proof.extract-msas-skip-builds-what-most-agreed, proof.extract-long-names-fit | task:extract-wording-question | frontend | ua:code-app-agent | Show N more after 8 rows (one group) or 5 (several) | none | done on templates-fe |
| task:test-extract-wording | vitest named after proof.extract-msas-skip-builds-what-most-agreed | test | test: api/chat.test.ts, describe "Extract (LB-1503)" | legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest | proof.extract-msas-skip-builds-what-most-agreed | task:extract-wording-question | test | ua:code-app-agent | none | none | done on templates-fe (written; not run while writing this file) |
| task:extract-side-in-key | add side to the grouping key, Extract only | frontend | code-app: groupItems | legal-template.extract-group-and-ask.r.same-four-make-one-template | proof.extract-two-laws-two-templates | none | frontend | ua:code-app-agent | none | none | owed (today.md d.01) |
| task:extract-option-basis | each wording option shows its wording and basis; one row per difference | frontend | code-app: nextGroupStep + QuestionCard | legal-template.extract-group-and-ask.r.the-wording-options-show-wording-and-basis | proof.extract-msas-plan-and-wording-card | task:extract-agent-compare | frontend | ua:code-app-agent | none | none | owed (today.md d.03) |
| task:extract-agent-compare | the Extract agent compares the contracts clause by clause: counts per section, + Add, shape cards, ties, Something else | backend | ai_agent: Extract | legal-template.extract-group-and-ask.r.the-plan-counts-contracts-per-section, legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest, legal-template.extract-group-and-ask.r.something-else-is-followed-or-asked-once | proof.extract-msas-plan-and-wording-card, proof.extract-a-tie-goes-to-the-newest, proof.extract-something-else-followed-or-asked-again | none | agent | ua:agent-builder | none: reads only the contracts added | none | owed |

## 4. Rows that need no build
None: written after the build; every row above has a task.

## 5. Read limits
| limit | where | reads | handled by |
|---|---|---|---|
| 8 / 5 blanks rows before Show N more | fe:clavia/templates/chat/BlanksCard.tsx | blanks rows | task:extract-blanks-card |

## 6. Notes for the person
- The plan counts, ties and Something else are canned or missing until the Extract agent exists.
