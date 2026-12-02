---
id: tasks.chat-thread-tag-in-an-ask
kind: tasks
slice: slice.chat-thread-tag-in-an-ask
change: chg.2026-11-29.tag-in-an-ask
planned_by: main-session (lb-1434 tag slice)
status: draft
skill_version: git:37cdd11a5 files:882d9a07
---

# Tasks: slice.chat-thread-tag-in-an-ask

Written by hand. `plan-tasks/scripts/start.py` writes nothing yet: the slice's proof row for
chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out was rewritten for the
new sentence (3 review rounds, prd-work/proofs/feat.chat-composer-tag-in-an-ask-review.md) but is not
agreed, so P20 still stops the step. `weigh.py` and `check.py` have not run; section 1 holds counts
read by hand, not the script's. Re-run start.py, weigh.py and check.py once the row is agreed.

Status words in the `task` cell: **done** = built by a commit on branch lb-1434 (named); **left** =
not built, with the question or reason it waits on.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.chat-composer | features.md "feat.chat-composer ... part-1-chat \| full" |
| depth | full | features.md |
| rows to cover | 27 (by hand: 11 cases.md rows, 16 chg.md changed ids) | cases.md, chg.md, decisions |
| rows that need no build | not counted (weigh.py not run) | section 4 |
| rows to build | not counted | rows to cover minus section 4 |
| proofs | 1 in this slice (draft), plus the 5 attach-context rows the slice reads | prd/proofs.md |
| build items | 1 | section 2 |
| layers | 1 (page) | section 2 |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | not run | weigh.py |
| first range | not run | size-first.json |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: Legal Brain app | page | the composer's Tag control, the @ menu, its reads and its source picker | fe:clavia/chat/Composer.tsx "const startTag = () => {" | fe |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:tag-reads-people-and-playbooks | **done** (8e3607e4c): in `app/src/clavia/chat/tagSources.ts` (+ `tagSources.test.ts`) the @ menu reads the chat's owner and by-name shares and the live playbooks the person may see (visiblePlaybooks), newest first, two per kind, in the source picker's tab order; Web, Templates, Review tables and Artifacts are named but fill only from a real read, so the template seed never shows | frontend | code-app: Legal Brain app | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out, chat-thread.tag-in-an-ask.k.which-resource-kinds | proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out | none | page | ua:code-app-agent | limit 200 playbooks newest first (PLAYBOOKS_LIMIT), see task:playbook-read-past-200 | none |
| task:at-menu-in-composer | **done** (8e3607e4c, 4bcfc6fb8): in `Composer.tsx` typing @ at the start of a word, or pressing Tag (`startTag`), opens the menu at the cursor with the search line, People then two per kind, a sticky View all; Agents, Skills and Projects are never listed; Enter on a bare @ takes the marked row | frontend | code-app: Legal Brain app | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out, screen.composer.tag, chat-thread.tag-in-an-ask.k.enter-on-a-bare-at | proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out | task:tag-reads-people-and-playbooks | page | ua:code-app-agent | none: menu shows at most two per kind | none |
| task:pick-adds-a-chip | **done** (8e3607e4c): `addTag` takes the @word out and adds one chip keyed by `tagId` (`kind:id`), so two people with one name stay two chips; Backspace at the start of the box removes the last chip | frontend | code-app: Legal Brain app | screen.composer.token-pick, chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed | proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out | task:at-menu-in-composer | page | ua:code-app-agent | none: one chip per pick | none |
| task:view-all-opens-source-picker | **done** (8e3607e4c): the View all row opens `SourcePicker.tsx` with the tabs All, Web, Playbooks, Templates, Review tables, Artifacts; picked items land as chips | frontend | code-app: Legal Brain app | screen.composer.token-menu | proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out | task:at-menu-in-composer | page | ua:code-app-agent | none: lists what the reads already hold | none |
| task:tag-waits-while-box-is-busy | **left**: Tag shakes and puts no @ while Improve Prompt runs or dictation listens; a typed @ during dictation stays plain text and opens no menu; the next @ or Tag works once the box is free (today `startTag` has no busy check) | frontend | code-app: Legal Brain app | chat-thread.tag-in-an-ask.k.while-the-box-is-busy | none yet (decision dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy step 10; no agreed row) | task:at-menu-in-composer | page | ua:code-app-agent | none: one box | none |
| task:conversation-box-passes-its-chat | **left**: a conversation's own box (ThreadScreen) hands the composer its conversation, so its @ menu lists the people; boxes with no conversation list only resources (today only CopilotDock passes `caseId`) | frontend | code-app: Legal Brain app | chat-thread.tag-in-an-ask.k.which-boxes | none yet (decision dec.2026-11-29.tag-is-in-every-box-and-a-box-with-no-conversation-lists-only-resources step 10) | task:tag-reads-people-and-playbooks | page | ua:code-app-agent | none: one share list per chat | none |
| task:a-read-fails-says-so | **left**: when the people, names or playbook read fails, the @ menu says that list could not be loaded, never "Nothing matches.", and Send still works (tagSources returns no error state today) | frontend | code-app: Legal Brain app | chat-thread.tag-in-an-ask.k.a-read-fails | none yet | task:tag-reads-people-and-playbooks | page | ua:code-app-agent | none: one read per kind | none |
| task:who-gets-tag | **left**: draw Tag (and the bar) only for the people the PM names | frontend | code-app: Legal Brain app | chat-thread.tag-in-an-ask.k.who-may-the-bar | none yet | none | page | ua:code-app-agent | none | q.chat-composer-who-may-use-the-bar-controls |
| task:what-a-sent-tag-becomes | **left**: what a tag becomes on Send (as built: chip names joined in front of the text, nobody told, nothing granted) | frontend | code-app: Legal Brain app | chat-thread.tag-in-an-ask.k.what-a-tag-becomes, chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed | none yet | task:pick-adds-a-chip | page | ua:code-app-agent | none | q.chat-thread-tag-in-an-ask-what-a-tag-becomes |
| task:who-the-people-are | **left**: which people the People heading lists (typer, emails, Contributors, teams) | frontend | code-app: Legal Brain app | chat-thread.tag-in-an-ask.k.who-the-people-are | none yet | task:tag-reads-people-and-playbooks | page | ua:code-app-agent | none | q.chat-thread-tag-in-an-ask-who-the-people-are |
| task:playbook-read-past-200 | **left**: the @ menu finds a live playbook older than the newest 200 (likely: send the typed words to the server as a search) | frontend | code-app: Legal Brain app | chat-thread.tag-in-an-ask.k.playbook-read-cap | none yet | task:tag-reads-people-and-playbooks | page | ua:code-app-agent | limit 200 (PLAYBOOKS_LIMIT), replaced by a server search; figure from engineering | q.chat-composer-load-in-numbers |
| task:test-tag-at-the-cursor | **left**: a screen test runs proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out once it is agreed | test | test: proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out (screen) | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out | task:at-menu-in-composer, task:pick-adds-a-chip, task:view-all-opens-source-picker | test | ua:test-author-agent | none: the row's own 5 playbooks | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| chat-thread.tag-in-an-ask~chat-turn.s.running | a tag is made in the box below a running reply and reaches no turn | see chat-thread.tag-in-an-ask~chat-turn.s.running | Grace tags while a reply still draws (proof.composer-a-running-reply-keeps-drawing-while-the-box-is-used) | task:test-tag-at-the-cursor |
| chat-thread.tag-in-an-ask.k.same-time, chat-thread.tag-in-an-ask.k.copy, chat-thread.tag-in-an-ask.k.outside, chat-thread.tag-in-an-ask.k.time, chat-thread.tag-in-an-ask.k.deleted-link, chat-thread.tag-in-an-ask.k.empty-input | n/a rows: a tag is stored nowhere and reads nothing again | see chat-thread.tag-in-an-ask | the tag proof's own run | task:test-tag-at-the-cursor |

## 5. Read limits
| limit | where | reads | handled by |
|---|---|---|---|
| 200 | fe:clavia/chat/tagSources.ts "limit: PLAYBOOKS_LIMIT," | live playbooks, newest first | task:playbook-read-past-200 (waits on q.chat-composer-load-in-numbers) |

## 6. Notes
- Proof review for this slice's one row ran 3 rounds; the fixes for round 3's pr3.01 and pr3.02 were made after round 3 and are not reviewed. Four attach-context rows the --slice check reads are stale (P24) because that slice changed their rule; they are that slice's to agree.
- New proof rows are owed for the three decisions (busy box, which boxes, which kinds) before tasks `task:tag-waits-while-box-is-busy`, `task:conversation-box-passes-its-chat` and `task:a-read-fails-says-so` can name one.
