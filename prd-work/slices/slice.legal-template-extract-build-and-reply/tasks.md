---
id: tasks.legal-template-extract-build-and-reply
kind: tasks
slice: slice.legal-template-extract-build-and-reply
change: chg.2026-11-30.extract-build-and-reply-as-built
planned_by: slice-writer agent (Opus 5.5, templates-next-step)
status: draft
---

# Tasks: slice.legal-template-extract-build-and-reply

Written after the build. The front end is done on templates-fe with an in-memory backend; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-extract | feature-template-extract.md, scope dialog |
| depth | not weighed: written after the build | n/a |
| rows to cover | 7 rules, 2 ripple rows, 1 history row | chg.md, cases.md |
| proofs | proof.extract-msas-skip-builds-what-most-agreed, proof.extract-msas-draft-read-back, proof.extract-two-laws-two-templates, proof.extract-renamed-file-and-taken-name, proof.extract-one-signed-contract-acme, proof.extract-unreadable-and-lone-amendment-left-out, proof.extract-lost-connection-while-building-makes-one, proof.extract-lost-connection-nothing-made-then-try-again, proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns | prd/proofs.md |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: buildGroups | frontend (in-memory API) | the building steps and the reply | fe:clavia/templates/api/chat.ts "function buildGroups(r: Run, flow:" | new, searched: buildGroups in app/src |
| code-app: makeDraft | frontend (in-memory API) | stores the Draft, owner, style, conversation, activity | fe:clavia/templates/api/chat.ts "function makeDraft(" | new, searched: makeDraft in app/src |
| automation: Extract build | automation | stores legal_template rows on the platform | none yet | new, searched: extract and legal_template writers in backend/entities |
| ai_agent: Extract | agent | writes the wording clause by clause, removes signatures | none yet | new, searched: extract in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:extract-build-drafts | one Draft at v1 per template: name, square style, owner, empty share list, this chat as conversation, created line; one building step each | frontend | code-app: buildGroups + makeDraft | legal-template.extract-build-and-reply.r.the-building-step, legal-template.extract-build-and-reply.r.how-extract-names-a-template, legal-template.extract-build-and-reply.r.makes-one-draft-per-group, legal-template.extract-build-and-reply.r.the-person-owns-what-extract-builds, legal-template.extract-build-and-reply~legal-template.l.owner, legal-template.extract-build-and-reply~legal-template.l.conversation | proof.extract-msas-draft-read-back, proof.extract-two-laws-two-templates, proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns | none | frontend | ua:code-app-agent | none | none | done on templates-fe |
| task:extract-reply | the reply: head, differences per template with counts, left out, no differed part for one contract | frontend | code-app: buildGroups | legal-template.extract-build-and-reply.r.the-reply-of-extract, legal-template.extract-build-and-reply.r.one-contract-has-no-differed-part | proof.extract-msas-skip-builds-what-most-agreed, proof.extract-one-signed-contract-acme | task:extract-build-drafts | frontend | ua:code-app-agent | none | none | done on templates-fe (closing words, tie line and note rule owed) |
| task:test-extract-build | vitest named after proof.extract-msas-skip-builds-what-most-agreed (one made, "I kept what most of them agreed") | test | test: api/chat.test.ts, describe "Extract (LB-1503)" | legal-template.extract-build-and-reply.r.makes-one-draft-per-group, legal-template.extract-build-and-reply.r.the-reply-of-extract | proof.extract-msas-skip-builds-what-most-agreed | task:extract-reply | test | ua:code-app-agent | none | none | done on templates-fe (written; not run while writing this file) |
| task:extract-reply-words | the reply ends "Open it beside this chat to check it, or ask me to change it.", says a tie went to the most recently signed, and names the rule a note chose | frontend | code-app: buildGroups | legal-template.extract-build-and-reply.r.the-reply-of-extract | proof.extract-a-note-settles-the-wording, proof.extract-a-tie-goes-to-the-newest | none | frontend | ua:code-app-agent | none | none | owed (today.md d.03, d.04) |
| task:extract-one-activity-line | one Activity line per template built | frontend | code-app: makeDraft | legal-template.extract-build-and-reply.r.makes-one-draft-per-group | proof.extract-msas-draft-read-back | none | frontend | ua:code-app-agent | none | q.slice-extract-build-activity-lines | owed |
| task:extract-build-automation | the real build stores each Draft (legal_template v1, fields, activity) and survives a lost connection without a second template | backend | automation: Extract build | legal-template.extract-build-and-reply.r.makes-one-draft-per-group, legal-template.extract-build-and-reply.r.the-building-step | proof.extract-lost-connection-while-building-makes-one, proof.extract-lost-connection-nothing-made-then-try-again, proof.extract-msas-draft-read-back | none | automation | ua:automation-agent | none: one write per template | none | owed |
| task:extract-agent-wording | the Extract agent writes each clause by the chosen rule from the contracts and removes certificate pages, signature images and envelope ids | backend | ai_agent: Extract | legal-template.extract-build-and-reply.r.wording-per-clause-and-what-is-removed | proof.extract-msas-draft-read-back | none | agent | ua:agent-builder | none: reads only the contracts added | none | owed |

## 4. Rows that need no build
None: written after the build; every row above has a task.

## 5. Read limits
None: one write per template built.

## 6. Notes for the person
- No template is stored on a server until task:extract-build-automation is done.
