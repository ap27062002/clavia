---
slice: slice.chat-thread-tag-in-an-ask
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-tag-in-an-ask
made_at: 2026-11-29T10:38:32Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-compose-an-ask
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: typing @, or pressing Tag, tags a person in the thread or a resource at the cursor

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:chat-thread.tag-in-an-ask | missing-action | chat-thread.tag-in-an-ask | There is no Tag control, and typing @ opens nothing: the trigger scan only listens for / (skills) because AGENTS_IN_CHAT is false, and when on, @ lists agents, not the people in the thread or resources. No @ menu of people and resources, no mirrored search line, no View all. |

Ticket LB-1436 (parent LB-1434). The rows are already in the book, decided (chg.2026-11-29.split-compose-an-ask moved them whole out of chat-thread.compose-an-ask); none of them is built.

Seeds given to find_touched.py: chat-thread.tag-in-an-ask (the gap row's book_id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | changes | thing of the seed action; chg.2026-11-29.split-compose-an-ask changed it (its actions table names chat-thread.tag-in-an-ask) | t.02 |
| chat-thread.c.runs-a-flow | part-1-chat/chat-thread/00-about.md | not touched | row of chat-thread | n/a: which flow a conversation runs does not change what the box's @ menu offers |
| chat-thread.c.there-is-something-to-send | part-1-chat/chat-thread/00-about.md | reads | row of chat-thread; a tag sitting in the box is part of what Send takes | n/a: the send condition is chat-thread.ask's; this slice only puts a tag into the words |
| chat-thread.history.none | part-1-chat/chat-thread/00-about.md | reads | history rule of chat-thread; tagging writes no history row | t.11 |
| chat-thread.keep.until-the-page-reloads | part-1-chat/chat-thread/00-about.md | not touched | keep rule of chat-thread | n/a: a tag lives in the unsent box and is kept by nothing |
| chat-thread.l.draft | part-1-chat/chat-thread/00-about.md | not touched | link of chat-thread | n/a: the intake draft store is not read by the box's @ menu |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | not touched | link of chat-thread | n/a: the playbook a conversation is about is not offered in the @ menu by any row of this slice |
| chat-thread.reach.running-turn | part-1-chat/chat-thread/00-about.md | reads | the part-way state this action's part-way row names | t.13 |
| chat-thread.remove | part-1-chat/chat-thread/remove.md | not touched | changes a link to chat-thread | n/a: deleting a conversation is not reached by tagging in its box |
| chat-thread.remove~chat-turn.l.artifact-thread | part-1-chat/chat-thread/remove.md | not touched | ripple on a link to chat-thread | n/a: tagging holds no link, so no ripple of another action changes |
| chat-thread.remove~legal-template.l.conversation | part-1-chat/chat-thread/remove.md | not touched | ripple on a link to chat-thread | n/a: tagging holds no link, so no ripple of another action changes |
| chat-thread.tag-in-an-ask | part-1-chat/chat-thread/tag-in-an-ask.md | changes | seed action; the book_change added it; nothing of it is built | t.01, t.02 |
| chat-thread.tag-in-an-ask.k.copy | part-1-chat/chat-thread/tag-in-an-ask.md | changes | case the book_change added | t.11 |
| chat-thread.tag-in-an-ask.k.deleted-link | part-1-chat/chat-thread/tag-in-an-ask.md | changes | case the book_change added | t.11 |
| chat-thread.tag-in-an-ask.k.empty-input | part-1-chat/chat-thread/tag-in-an-ask.md | changes | case the book_change added; points at the rule | t.10 |
| chat-thread.tag-in-an-ask.k.outside | part-1-chat/chat-thread/tag-in-an-ask.md | changes | case the book_change added | t.11 |
| chat-thread.tag-in-an-ask.k.same-time | part-1-chat/chat-thread/tag-in-an-ask.md | changes | case the book_change added | t.11 |
| chat-thread.tag-in-an-ask.k.time | part-1-chat/chat-thread/tag-in-an-ask.md | changes | case the book_change added | t.11 |
| chat-thread.tag-in-an-ask.k.who-may | part-1-chat/chat-thread/tag-in-an-ask.md | changes | case the book_change added | t.12 |
| chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | part-1-chat/chat-thread/tag-in-an-ask.md | changes | the one rule of the action; the book_change moved it here; not built | t.02, t.03, t.04, t.05, t.06, t.07 |
| chat-thread.tag-in-an-ask~chat-turn.s.running | part-1-chat/chat-thread/tag-in-an-ask.md | changes | part-way row the book_change added | t.13 |
| chat-thread.template-thread | part-1-chat/chat-thread/template-thread.md | not touched | changes a link to chat-thread | n/a: a template's conversation is not reached by tagging |
| chat-thread.template-thread~legal-template.l.conversation | part-1-chat/chat-thread/template-thread.md | not touched | ripple on a link to chat-thread | n/a: tagging holds no link |
| chat-turn.l.artifact-thread | part-1-chat/chat-turn/00-about.md | not touched | points at chat-thread | n/a: tagging writes no turn |
| chat-turn.s.running | part-1-chat/chat-turn/00-about.md | reads | the state of the part-way row | t.13 |
| legal-template.clone | part-3-templates/legal-template/clone.md | not touched | changes a link to chat-thread | n/a: a Templates action, not reached by the chat box's @ menu |
| legal-template.clone~legal-template.l.conversation | part-3-templates/legal-template/clone.md | not touched | ripple on a link to chat-thread | n/a: tagging holds no link |
| legal-template.delete | part-3-templates/legal-template/delete.md | not touched | changes a link to chat-thread | n/a: a Templates action, not reached by the chat box's @ menu |
| legal-template.delete~legal-template.l.conversation | part-3-templates/legal-template/delete.md | not touched | ripple on a link to chat-thread | n/a: tagging holds no link |
| legal-template.describe | part-3-templates/legal-template/describe.md | not touched | changes a link to chat-thread | n/a: a Templates action, not reached by the chat box's @ menu |
| legal-template.describe~legal-template.l.conversation | part-3-templates/legal-template/describe.md | not touched | ripple on a link to chat-thread | n/a: tagging holds no link |
| legal-template.extract | part-3-templates/legal-template/extract.md | not touched | changes a link to chat-thread | n/a: a Templates action, not reached by the chat box's @ menu |
| legal-template.extract~legal-template.l.conversation | part-3-templates/legal-template/extract.md | not touched | ripple on a link to chat-thread | n/a: tagging holds no link |
| legal-template.l.conversation | part-3-templates/legal-template/00-about.md | not touched | points at chat-thread | n/a: tagging holds no link |
| legal-template.upload | part-3-templates/legal-template/upload.md | not touched | changes a link to chat-thread | n/a: a Templates action, not reached by the chat box's @ menu |
| legal-template.upload~legal-template.l.conversation | part-3-templates/legal-template/upload.md | not touched | ripple on a link to chat-thread | n/a: tagging holds no link |
| screen.composer.tag | screens/part-1-chat.md | changes | the control that starts the action; the book_change changed it to call chat-thread.tag-in-an-ask; not drawn today | t.01 |
| chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed | part-1-chat/chat-thread/tag-in-an-ask.md | changes | added by reader: the rule's one example; chg.2026-11-29.split-compose-an-ask changed it (moved it here), but find_touched.py did not list it | t.02, t.03, t.06, t.07 |
| feat.chat-composer.step.tag | part-1-chat/feature-chat-composer.md | changes | added by reader: the journey step chg.2026-11-29.split-compose-an-ask pointed at this action; find_touched.py did not list it | t.02 |
| feat.chat-composer.scope.inline-tagging | part-1-chat/feature-chat-composer.md | reads | added by reader: the home feature row named in the action's front matter and the gap row | n/a: the scope row says what is in; the rule carries the behaviour |
| feat.chat-composer.scope.agents-and-skills-are-not-listed | part-1-chat/feature-chat-composer.md | reads | added by reader: the scope row that keeps Agents, Skills and Projects out of the @ menu; q.chat-composer-skills-left-out-against-the-skill-chip is answered (keep them out) | n/a: settled by the answered question; the rule carries it |
| screen.composer.token-menu | screens/part-1-chat.md | changes | added by reader: its @ half still says @ opens the agent picker, which the decided tag rule (no Agents in the @ menu) and today's code (@ opens nothing) both contradict | t.02, t.03 |
| screen.composer.token-pick | screens/part-1-chat.md | changes | added by reader: its @ half still says picking an agent adds a chip that joins the words, with Assistant first; the tag rule says a pick replaces the @ text with a tag | t.03, t.06 |
| chat-thread.ask.r.pills-are-flattened-into-the-text | part-1-chat/chat-thread/ask.md | reads | added by reader: what Send does with what sits in the box; a tag's fate on send is the send's (k.deleted-link) | t.08 |

## 3. Code read
The fe code was read at origin/main d9c79ed7 (an export of `app/src` at that commit, before the uncommitted build in this worktree's `app/`; origin/main has since moved to 37ad5fb4, and every fe file cited here is byte-identical at both). The be files are the worktree's `backend/`.

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: the one chat box; its control row, the trigger scan, the token menu, `tokChoose`, pills and `submit` |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: `.tokmenu` places the token menu above the box at a fixed left |
| fe:clavia/chat/composer-plus.css | n/a | n/a | yes | added by reader: the enterprise + menu and pill styles; nothing about an @ menu or a tag |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | added by reader: mounts Composer for a conversation (with `copilot` only when an agent answers) and hides it from a person who may not send |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | added by reader: New Chat's dock, mounts Composer with `copilot` always set |
| fe:clavia/chat/ChatComments.tsx | n/a | n/a | yes | added by reader: the one place that already reads a chat's people (owner plus role grants), for its Members count |
| fe:data/chatShare.ts | n/a | n/a | yes | added by reader: `peopleGrants` and `useChatRoleMappings`, the chat's people as grants |
| fe:clavia/intake/mentions.ts | n/a | n/a | yes | added by reader: intake comments' own @ people picker (scan, insert `@Name `, who it lists), not used by the chat box |
| fe:clavia/intake/CommentsPane.tsx | n/a | n/a | yes | added by reader: the intake comment Composer that uses mentions.ts, with a `people` list and `storesMentions` |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: names table legal_template; tagging in the chat box reads and writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: names table legal_template; tagging calls no automation |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: names table legal_template; tagging calls no automation |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: names table legal_template; tagging calls no automation |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: names table legal_template; tagging calls no automation |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: names table legal_template; tagging calls no automation |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: names table legal_template; tagging calls no automation |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: names table legal_template; tagging calls no automation |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: names table legal_template; tagging calls no automation |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: names table legal_template; tagging calls no automation |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_template; types for automations, none called by tagging |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_template; data source bindings, none read by the chat box's token menu |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_template; intake actions, not reached from the chat box |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The box draws no Tag control: its control row is Add (+), the tool pills, Dictate (or Stop) and Send. The word "Tag" does not appear in Composer.tsx (grepped: zero hits), and no button puts an @ into the box. | screen.composer.tag | fe:clavia/chat/Composer.tsx "aria-label={cp ? 'Add attachments' : 'Add'}" · fe:clavia/chat/Composer.tsx "aria-label=\"Send message\" title={cp" | no |
| t.02 | Typing @ opens nothing. A module switch turns the agent trigger off, and while it is off the scan's pattern tests only "/"; the menu therefore opens for a skill and never for @. | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | fe:clavia/chat/Composer.tsx "const AGENTS_IN_CHAT = false" · fe:clavia/chat/Composer.tsx "setTok({ kind: m[2] === '@' ? 'who' : 'skill'" | no |
| t.03 | When the switch is on, @ lists Assistant first and then seven agent names written into the file; it lists no person and no resource. So the only @ list the code has is the one the rule forbids (Agents). | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | fe:clavia/chat/Composer.tsx "[{ n: 'Assistant', bot: true }, ...AGENTS.map" · fe:clavia/chat/Composer.tsx "const AGENTS = ['NDA Reviewer', 'Contract Redliner'" | no |
| t.04 | The token menu is not placed at the cursor and does not open downward: it is pinned 16px from the box's left edge and drawn above the box. | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | fe:clavia/clavia.css "position: absolute; left: 16px; bottom: calc(100% + 8px)" | no |
| t.05 | The menu has no search line mirroring what was typed, no heading per resource kind and no View all: it draws a "Skills" heading for "/" only, the matching rows, or "Nothing matches.". "View all" does not appear anywhere under clavia/chat (grepped: zero hits). | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | fe:clavia/chat/Composer.tsx "{tok?.kind === 'skill' && <div className=\"hd\">Skills</div>}" · fe:clavia/chat/Composer.tsx "<div className=\"none\">Nothing matches.</div>" | no |
| t.06 | Choosing a row cuts the trigger and what was typed after it out of the words, and adds a pill in the row above the box (an agent pill for @, a skill pill for "/"); nothing is written at the cursor in place of the @ text. | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | fe:clavia/chat/Composer.tsx "setText(text.slice(0, tok.from) + text.slice(box.current.selectionStart))" · fe:clavia/chat/Composer.tsx "pick(tok.kind === 'who' ? 'agents' : 'skills', name)" | no |
| t.07 | The chat box reads no people of its thread. A chat's people (its owner and everyone given a role on it) are read only by the Comments box, for its Members count, and by Share Chat; Composer.tsx imports nothing from chatShare (grepped for chatShare, useChatRoleMappings and peopleGrants: zero hits in Composer.tsx). | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | fe:clavia/chat/ChatComments.tsx "const members = [...new Set([ownerId, ...peopleGrants(mappings)" | no |
| t.08 | On Send, every pill except a skill chip is joined, by label, into one line in front of the words, and a skill chip rides by its id; there is no tag kind, so nothing says what a tag would become on send. | chat-thread.ask.r.pills-are-flattened-into-the-text | fe:clavia/chat/Composer.tsx "const m = line.length ? line.map((p) => p.label)" · fe:clavia/chat/Composer.tsx "const line = sorted.filter((p) => !p.skillId)" | yes |
| t.09 | Two different chat boxes share the one Composer: New Chat's dock always passes `copilot`, and a conversation's own box passes it only when an agent answers; the trigger scan and token menu are the same code in both branches. | screen.composer.tag | fe:clavia/chat/CopilotDock.tsx "copilot={{ agentId: CLAVIA_AGENT_ID }}" · fe:clavia/chat/ThreadScreen.tsx "copilot={agent?.agentId ? { agentId: agent.agentId } : undefined}" | yes |
| t.10 | With nothing typed after a trigger, the list keeps every row (the filter passes all when the query is empty); for @ this never runs today, because @ opens nothing (t.02). | chat-thread.tag-in-an-ask.k.empty-input | fe:clavia/chat/Composer.tsx "return all.filter((x) => !s" | no |
| t.11 | The open menu and what was typed after its trigger live only in the box's own state, in this one browser tab: nothing is stored, copied, sent out or timed until Send, and no history row is written. | chat-thread.tag-in-an-ask.k.same-time | fe:clavia/chat/Composer.tsx "const [tok, setTok] = useState" | yes |
| t.12 | A person the chat lets read and comment but not send gets no box at all, so who may tag is who may write a message. | chat-thread.tag-in-an-ask.k.who-may | fe:clavia/chat/ThreadScreen.tsx "hidden={!!chatCase && !chatCase.can.canSend}" | yes |
| t.13 | Typing in the box while a reply is still running is not blocked: every keystroke runs the trigger scan whatever the reply is doing, and the running reply is not touched by it. | chat-thread.tag-in-an-ask~chat-turn.s.running | fe:clavia/chat/Composer.tsx "scan(e.target.value, e.target.selectionStart)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's `json_paths` is empty; grepped Composer.tsx for any stored or serialized pill, token or tag (the sent message is one string plus `extra` of attachments, defaultTools and skillIds); nothing names a person or a resource id | 0 |
| used-by | searched for a used-by list or edge that names a person or a resource from the chat box; none, because the box stores no tag | 0 |
| history | read `submit()` and chat-thread.history.none; the box writes no history row, and the token menu writes nothing at all | 0 |
| timer | read the token menu's close on blur (`setTimeout(() => setTok(null), 120)`) and the dictation timers; none decides what a tag is | 0 |
| shared-code | grepped app/src at origin/main for `<Composer` and `copilot=`: Composer.tsx is one component under New Chat's dock, a conversation's box, and other screens' boxes; and the chat's people are read by ChatComments and ShareChat through chatShare | 2 |
| copy | grepped app/src for `@`-mention code: intake comments have their own @ people picker (`mentions.ts`), a second, separate implementation of "type @, pick a person, write @Name" | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | chat-thread.tag-in-an-ask (New Chat's dock) | every other mount of Composer (a conversation's own box with or without an agent, and other screens' boxes) | n/a: not stored, one shared component `app/src/clavia/chat/Composer.tsx` | building the @ tag menu and the Tag control in this one file changes every box that mounts it, including ones no row of this slice names | screen.composer.tag | fe:clavia/chat/ThreadScreen.tsx "copilot={agent?.agentId ? { agentId: agent.agentId } : undefined}" |
| h.02 | shared-code | chat-thread (its people: owner plus role grants) | the @ menu's "people in the current thread" | n/a: read live from the chat's role mappings, not stored by the box | the only list of a chat's people today is the Comments box's; if the @ menu builds its own, the two can disagree about who is in the thread | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | fe:data/chatShare.ts "export function peopleGrants(mappings: RoleMapping[])" |
| h.03 | copy | intake comments' @ picker | the chat box's @ tag menu | n/a: code only; intake stores a mention as `{userId, name}` on its activity line, the chat box stores nothing | intake's picker lists "everybody who uses the app except you" and writes `@Name ` into the words; a second picker in chat that lists the thread's people may drift from it in trigger, insert and keyboard behaviour | none | fe:clavia/intake/mentions.ts "export function scanMention(value: string, caret: number)" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.composer.tag | a Tag control (an @ with the tooltip Tag), second in the control row | no Tag control is drawn; the row is Add, tool pills, Dictate and Send | wrong-fact |
| d.02 | t.02 | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | typing @ opens a menu at the cursor | `AGENTS_IN_CHAT = false` makes the scan test "/" only; @ opens nothing | wrong-fact |
| d.03 | t.03 | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | the people in the thread first, then two items per resource kind; Agents, Skills and Projects are not listed | the only @ list in the code (behind the switch) is Assistant and seven agents | wrong-fact |
| d.04 | t.04 | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | the menu opens at the cursor, downward, kept on screen | the token menu sits at a fixed left above the box | wrong-fact |
| d.05 | t.05 | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | a mirrored search line at the top, a heading per resource kind and a sticky View all that opens the source picker | none of the three exists; only a "Skills" heading for "/" | wrong-fact |
| d.06 | t.06 | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | choosing an item replaces the @ text with a tag | a pick cuts the trigger text out and adds a pill above the box | wrong-fact |
| d.07 | t.07 | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | the menu lists the people in the current thread | the box reads no people; only the Comments box and Share Chat read a chat's people | wrong-fact |
| d.08 | t.10 | chat-thread.tag-in-an-ask.k.empty-input | an @ with nothing after it opens the menu as the rule says | @ opens nothing, empty or not | wrong-fact |
| d.09 | t.02, t.03 | screen.composer.token-menu | "@ for an agent ... opens the agent picker under the box for @" | @ opens nothing today, and the decided tag rule says the @ menu lists no agents | wrong-fact |
| d.10 | t.03, t.06 | screen.composer.token-pick | "the agent's ... own name, with Assistant first on the @ list"; for @ the pick adds a chip that joins the words | @ opens nothing today; the decided tag rule says a pick replaces the @ text with a tag | wrong-fact |

## 7. Already true?
Answer: no
- Nothing of the action is built: there is no Tag control (t.01), @ opens nothing (t.02), the only @ list the code has is the agents the rule leaves out (t.03), the menu is not at the cursor (t.04), has no search line, headings or View all (t.05), a pick makes a pill rather than a tag (t.06), and the box reads no people of the thread (t.07).
- What already holds: the menu state stays in the tab and nothing is stored or sent until Send (t.11), who may tag is who may write (t.12), and typing during a running reply is not blocked (t.13).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Who are "the people in the current thread"? The code's only list is the Comments box's Members: the chat's owner plus everyone given a role on it (h.02). Is that the list, is the person typing left out (as intake's picker leaves you out), and what does a conversation shared with nobody, or a plain conversation with no platform case, show in the people part? | no | t.07 |
| o.02 | What does a tag become when the message is sent? The book says the send owns it (chat-thread.tag-in-an-ask.k.deleted-link) but no row of chat-thread.ask names a tag: words "@Name" in the line (as intake writes them), a carried id Clavia reads, or a pill flattened like the others. And is a tagged person told, or given access to the conversation? That would send to a real person and change who can read a chat. | yes | t.08 |
| o.03 | Which resource kinds the @ menu shows, and which two items per kind (most recent, most used, first by name)? The rule names "two items per resource kind under a heading each" and View all "opens the source picker"; the source picker is chat-thread.attach-context's (slice.chat-thread-attach-context), so this slice either waits for it or builds View all against it. | no | t.05 |
| o.04 | What does pressing the Tag control do: put an @ at the cursor and open the menu (as intake's button does), or open the menu with nothing written? The screen row says only that typing @ "opens the same menu at the cursor". | no | t.01 |
| o.05 | Composer.tsx is one shared component (h.01): does the @ tag menu and the Tag control go in every box that mounts it, or only New Chat's and a conversation's? And the `AGENTS_IN_CHAT` path (an @ list of agents) has to go or be kept off for good, since the decided rule leaves Agents out. | no | t.02, t.09 |
