---
slice: slice.canvas-open-playbook
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory-2026-11-27/inventory.json
reader: today-reader-lb1152
made_at: 2026-11-29T18:20:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.playbook-chat-header-opens-its-playbook
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: a playbook's chat gets the header shortcut the main conversation has (LB-1152)

The code was read on origin/main (f4982109f) with this worktree's change in place; the `fe` root of
`prd-work/inventory.json` is the backend alone, so the quotes below were checked against
`prd-work/inventory-2026-11-27/inventory.json`, whose `fe` root is this checkout's `app/src`.

## 1. The ask
> Chat header has no Open button to bring a closed Playbook back

Atlas LB-1152 (automated QA run 2026-11-28, case qa.flow.chat-canvas.reopen-from-the-header-shortcut,
actor.lawyer), decided by engineering (Harshal Kotti) on 2026-11-29: give the playbook chat's header
the main chat header's quick link, `Open <the playbook's name>`, opening the playbook beside the chat
at its latest version. Recorded as
dec.2026-11-29.the-playbook-chats-header-opens-its-playbook, and the book's rows came with
chg.2026-11-29.playbook-chat-header-opens-its-playbook.

Seeds given to find_touched.py: canvas.open-playbook.t.playbook-chat-shortcut,
screen.playbook-chat.open-playbook, canvas.open-playbook.r.always-starts-at-the-latest-version,
canvas.open-playbook.t.shortcut, screen.thread-screen.artifact-shortcut.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.open-playbook.t.playbook-chat-shortcut | part-1-chat/canvas/open-playbook.md | changes | the screen text of the new header shortcut, added by the book change; its words are the main header's own on a second header | t.01, t.02 |
| screen.playbook-chat.open-playbook | screens/part-2-playbooks.md | changes | the playbook chat's header control, added by the book change; the code draws it now | t.02, t.03, t.04 |
| canvas.open-playbook | part-1-chat/canvas/open-playbook.md | reads | the action the shortcut starts; the change adds a start to it and no new behaviour | t.03 |
| canvas.open-playbook.r.always-starts-at-the-latest-version | part-1-chat/canvas/open-playbook.md | reads | the rule the shortcut relies on: the open writes `vi: null`, so the playbook opens at its latest version | t.05 |
| canvas.open-playbook.t.shortcut | part-1-chat/canvas/open-playbook.md | reads | the main conversation's own shortcut text, whose words and control the new row copies | t.05 |
| canvas.f.vi | part-1-chat/canvas/00-about.md | reads | named by the version rule: `vi: null` is what makes an open start at the latest version | t.05 |
| canvas | part-1-chat/canvas/00-about.md | reads | the thing of the action; no field or state of it changes | n/a: the change writes only what the open already wrote |
| canvas.open-playbook.x.always-starts-at-the-latest-version | part-1-chat/canvas/open-playbook.md | not touched | example of the version rule; the change neither tests nor changes it | n/a: the change adds a start, not behaviour |
| canvas.s.older-version | part-1-chat/canvas/00-about.md | not touched | the state of the version rule; an open beside a chat starts at the latest as before | n/a: the change adds no state |
| screen.thread-screen.artifact-shortcut | screens/part-1-chat.md | not touched | the main conversation's own header shortcut, whose shape the new control copies; it stays as it is | n/a: the change leaves the main header's shortcut alone |

## 3. Code read
The build in this worktree edits the first two files; the rest were read at origin/main f4982109f.

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybookAgentThread.tsx | main + this change | main + this change | yes | the playbook's chat: it mounts `CaseChatHeader` and passes it the playbook, the grant and the outputs; the change adds the quick link here |
| fe:clavia/chat/CaseChatHeader.tsx | main + this change | main + this change | yes | the shared header of a saved conversation (New Chat, /chat/c/<id>, the playbook chat and the assistant chat); the change adds the optional quick link and its button |
| fe:clavia/chat/ThreadScreen.tsx | main | main | yes | added by reader: the main conversation's header and its `ArtifactShortcut`, `aria-label={`Open ${a.name}`}` — the control and words the ticket says to copy |
| fe:clavia/playbooks/ImportAgentPlaybook.tsx | main | main | yes | added by reader: where `openCard.current` is set — `openArtifact(playbookArtifact(playbookKey), { route: pathname })`, beside the chat, not full screen |
| fe:clavia/artifact/artifactStore.ts | main | main | yes | added by reader: the canvas frame the open writes, with `vi: null`, which is what makes it start at the latest version |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The playbook chat passes its header a quick link named for the playbook: Clavia's playbook while the chat is a new one, else the playbook's name or Untitled playbook, opening whatever the reply's card opens (`openCard.current`). | canvas.open-playbook.t.playbook-chat-shortcut | fe:clavia/playbooks/PlaybookAgentThread.tsx "name: isNew ? \"Clavia's playbook\" : playbook?.name" | yes |
| t.02 | The shared header draws that quick link as an icon button whose aria-label and title are the name — `Open <the name>` — exactly the control and words the main conversation's header draws. | screen.playbook-chat.open-playbook | fe:clavia/chat/CaseChatHeader.tsx "aria-label={`Open ${quickLink.name}`}" | yes |
| t.03 | The quick link opens through the same `openCard` ref the Outputs and files row and the reply's card use, so it opens the playbook beside the chat on the address the person is on, never full screen and never another page. | canvas.open-playbook.r.ties-the-canvas-to-the-page-it-opened-on | fe:clavia/playbooks/ImportAgentPlaybook.tsx "openArtifact(playbookArtifact(playbookKey), { route: pathname })" | yes |
| t.04 | The quick link is optional: a chat that passes none draws no Open control, which is `quickLink ? ... : null`. So the assistant chat's own use of the shared header is unchanged. | screen.playbook-chat.open-playbook | fe:clavia/chat/CaseChatHeader.tsx "{quickLink ? (" | yes |
| t.05 | An open writes the canvas frame with `vi: null`, so a playbook brought back this way starts at its latest version, as the main conversation's shortcut already did. | canvas.open-playbook.r.always-starts-at-the-latest-version | fe:clavia/artifact/artifactStore.ts "set({ open: { artifact, vi: null, route, fromList, published, page }" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; the change writes one browser store (the canvas frame) and nothing else | 0 |
| used-by | grep app/src for `CaseChatHeader`: the playbook chat (this change), `ClaviaCopilot.tsx`, `AskAboutRequest.tsx` and `AssistantScreen.tsx`. The new prop is optional, so the other three mount it exactly as before | 0 |
| history | touched.json's actions write no history row (canvas.open-playbook writes_history is empty), and the shortcut starts that same action | 0 |
| timer | grep the two changed files for setTimeout or setInterval: none; the control opens on a press | 0 |
| shared-code | `CaseChatHeader.tsx` is shared by four calls; the change adds one optional prop and draws nothing when it is left out, so no other caller's screen moves | 0 |
| copy | grep app/src for `Open ${`: `ThreadScreen.tsx` draws its own shortcut, `CaseChatHeader.tsx` draws the new one; both name the same control in the same words, as the book's text row says | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the change adds one optional prop and one button; nothing keeps an id of it.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

None: the book's rows for this control arrived with
chg.2026-11-29.playbook-chat-header-opens-the-playbook, and the code draws them.

## 7. Already true?
Answer: no
- t.01, t.02: before this change the playbook chat's header passed no quick link and the shared header drew none, so a closed playbook had only the reply's card to bring it back. LB-1152's case found no control with the aria-label `Open <the playbook's name>`.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the book settles it (the decision of 2026-11-29), and nothing stored, sent, deleted or
permitted changes.
