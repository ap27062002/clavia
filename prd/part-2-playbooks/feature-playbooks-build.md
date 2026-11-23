---
id: feat.playbooks-build
kind: feature
title: Build and change a playbook
part: part-2-playbooks
depth: full
status: draft
actors: [actor.lawyer, actor.legal-admin, actor.clavia]
---

# Build and change a playbook

## 1. Job
When legal agrees how it negotiates a kind of contract, I want to write that down clause by clause, by hand or with Clavia, so I can give reviewers one place that says what we accept and what we do not.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.playbooks-build.scope.create | in | Build manually: a new draft playbook with one blank clause, ready to type into | some lawyers know the clauses and want to write them straight away | fe:clavia/playbooks/NewPlaybookDialog.tsx "const created = await create({ playbookKey: newPlaybookKey() })" |
| feat.playbooks-build.scope.import-from-eb | in | Build with AI: Clavia drafts the playbook in its chat, and the app brings Clavia's playbook in as ours | a first draft from sample contracts saves hours | fe:clavia/playbooks/ImportAgentPlaybook.tsx "const result = await importFromEb({ artifactIds: [agent.artifactId] })" |
| feat.playbooks-build.scope.only-legal-creates | in | only people on the Legal side make a playbook; others may only view the ones shared with them | the PM said so on 2026-11-02 | pm:answers.md "the Legal team only: any Legal role (Admin, Senior, Junior) may create a playbook" |
| feat.playbooks-build.scope.clauses | in | each clause has a title, a Starting Position, a Not acceptable line and its fallbacks, any number in order with no product ceiling (obj-lb-playbook-clause.r.any-number-of-fallbacks); today's screen and store stop at four, the store's cap | these are the parts of a clause a reviewer reads | pm:request-2026-11-09-any-number-of-fallbacks.md "up to four Fallbacks not, any no of fallbacks" · fe:data/playbooks.ts "export const MAX_FALLBACKS = 4" |
| feat.playbooks-build.scope.sections | in | clauses sit in named sections; a person adds, renames, moves and deletes sections and clauses | a long playbook needs groups | fe:clavia/playbooks/PlaybookView.tsx "A section with that name already exists." |
| feat.playbooks-build.scope.autosave | in | typing is saved 700 ms after it stops, with no Save button | people lose work when they forget to save | fe:clavia/playbooks/usePlaybookEditor.ts "const SAVE_AFTER_MS = 700" |
| feat.playbooks-build.scope.server-checks-the-editor | in | every write goes through an automation that checks the person may edit. Today the browser writes most rows itself, which is a gap | the PM said so on 2026-11-02 | pm:answers.md "every playbook write (clauses, name, audience, link) goes through an automation" |
| feat.playbooks-build.scope.rename | in | rename a playbook from its title, its title menu or the Rename dialog | a playbook's name is how people find it | fe:clavia/playbooks/playbookRowDialogs.tsx "await edit({ playbook_key: row.playbook_key, op: 'rename', name: to })" |
| feat.playbooks-build.scope.edit-description | in | say when the playbook should be used; Clavia reads it to pick a playbook | Clavia needs it to match a contract | fe:clavia/playbooks/playbookEdits.ts "if (draft.description !== saved.description) return { op: 'set_description', description: draft.description }" |
| feat.playbooks-build.scope.on-clause-change | in | every clause change stamps the playbook's last-changed time | the list sorts and shows by it | be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json "playbook.on_clause_change" |
| feat.playbooks-build.scope.add | in | add a clause, or a section with one blank clause | a playbook grows one clause at a time | fe:clavia/playbooks/playbookEdits.ts "return { op: 'add_clause', clauseKey: c.id, section, afterKey, fields: clauseWords(c) }" |
| feat.playbooks-build.scope.edit | in | change a clause's title, Starting Position, Not acceptable line and fallbacks | these are the words a reviewer reads | fe:clavia/playbooks/playbookEdits.ts "if (Object.keys(fields).length) return { op: 'edit_clause', clauseKey: c.id, fields }" |
| feat.playbooks-build.scope.remove | in | delete a clause or a section, after a question asks first | a wrong clause must be able to go | fe:clavia/playbooks/playbookEdits.ts "if (gone.length) return { op: 'remove_clauses', clauseKeys: gone }" |
| feat.playbooks-build.scope.reorder | in | drag a clause or a section to a new place | the order is the order a reviewer reads | fe:clavia/playbooks/playbookModel.ts "section_order: sections.indexOf(section) + 1," |
| feat.playbooks-build.scope.rename-section | in | rename a section, which renames it on every clause in it | a section's name is shared by its clauses | fe:clavia/playbooks/PlaybookView.tsx "A section with that name already exists." |
| feat.playbooks-build.scope.save-chat-id | in | a playbook keeps the id of its chat, so every editor on every device opens the same chat | today the chat is found only in one browser | pm:answers.md "the playbook keeps the id of its chat" |
| feat.playbooks-build.scope.comments | in | comment on a playbook or one of its clauses in a side panel, reply, resolve, edit and delete, as ChargePoint UAT's artifact comments do; a failed read says so and shows no old thread as current (obj-lb-playbook.r.the-comments-panel-says-a-read-failed). The action pages of Legal Playbook \| Comments are not written yet | a playbook is agreed by several lawyers, who talk about its words where they are | pm:request-2026-11-02-playbook-comments.md "pm said to keep the same behaviour as the charge point uat" |
| feat.playbooks-build.scope.agent-playbook | out | editing Clavia's own copy of the playbook (`e_playbook`) | the agent writes it, never this app; the app only brings it in | be:entities/WORKFLOW_DEFINITION/6a6748003e134e549715ae8c_188.json "e_playbook" |
| feat.playbooks-build.scope.hidden-fields | out | screens for what a clause covers and for each card's drafting words | they are stored and not shown; q.obj-lb-playbook-clause-covers-and-drafting-hidden is open | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "What the clause covers. Stored, not shown." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.playbooks-build.step.new | press New Playbook | screen.playbooks-list-screen.new-playbook | n/a: it opens the New Playbook menu and writes nothing |
| feat.playbooks-build.step.by-hand | choose Build manually | screen.new-playbook-menu.build-manually | obj-lb-playbook.create |
| feat.playbooks-build.step.with-clavia | choose Build with AI and describe the playbook | screen.new-playbook-menu.build-with-ai | n/a: it opens the playbook chat and writes nothing |
| feat.playbooks-build.step.bring-in | open the playbook card under Clavia's reply | screen.playbook-chat.reply-card | obj-lb-playbook.lb-playbook-import-from-eb |
| feat.playbooks-build.step.name | type the playbook's name | screen.playbook-view.title | obj-lb-playbook.rename |
| feat.playbooks-build.step.rename | rename it from the title menu | screen.playbook-artifact.rename | obj-lb-playbook.rename |
| feat.playbooks-build.step.description | say when the playbook should be used | screen.playbook-view.description | obj-lb-playbook.edit-description |
| feat.playbooks-build.step.add-clause | add a clause | screen.playbook-view.add-clause-after | obj-lb-playbook-clause.add |
| feat.playbooks-build.step.add-section | add a section | screen.playbook-view.add-section | obj-lb-playbook-clause.add |
| feat.playbooks-build.step.write-clause | write the Starting Position | screen.playbook-view.starting-position | obj-lb-playbook-clause.edit |
| feat.playbooks-build.step.add-fallback | add a fallback | screen.playbook-view.add-fallback | obj-lb-playbook-clause.edit |
| feat.playbooks-build.step.rename-section | rename a section | screen.playbook-view.section-name | obj-lb-playbook-clause.rename-section |
| feat.playbooks-build.step.move | drag a clause or a section to a new place | screen.playbook-view.drag | obj-lb-playbook-clause.reorder |
| feat.playbooks-build.step.delete-clause | delete a clause, after the question asks first | screen.confirm-delete-clause.delete | obj-lb-playbook-clause.remove |
| feat.playbooks-build.step.delete-section | delete a section, after the question asks first | screen.confirm-delete-section.delete | obj-lb-playbook-clause.remove |
| feat.playbooks-build.step.undo | undo a delete | screen.playbook-view.undo-delete | obj-lb-playbook-clause.add |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.playbooks-build.work.reply-ends | when Clavia's reply ends, a newer agent playbook is brought in, with nobody pressing anything | actor.clavia | obj-lb-playbook.lb-playbook-import-from-eb |
| feat.playbooks-build.work.first-turn | the first turn of a playbook's chat stores the chat's id on the playbook | actor.lawyer | obj-lb-playbook.save-chat-id |
| feat.playbooks-build.work.stamp | every clause change stamps the playbook's last-changed time | actor.lawyer | obj-lb-playbook.lb-playbook-on-clause-change |

## 5. Targets
None: no target with a number has been set for Playbooks yet. The 700 ms save and the 4 fallbacks are rules on the thing pages, not targets.

## 6. Slices
None: no slice is written yet for part-2-playbooks.

## 7. Questions about scope
None: depth is full, from [dec.2026-11-02.playbooks-depth](../decisions/dec.2026-11-02.playbooks-depth.md). Who may create and edit comes from [dec.2026-11-02.who-may-see-and-change-a-playbook](../decisions/dec.2026-11-02.who-may-see-and-change-a-playbook.md).
