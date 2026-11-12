---
slice: slice.lb-623-hidden-sections-open-new-chat
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-623
made_at: 2026-11-12T18:30:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.hidden-sections-open-new-chat
skill_version: git:24bf3033 files:c680f140
---

# Today: an address in a section hidden this phase opens New Chat

Read on branch fix/lb-623-hidden-sections-open-new-chat. Sign-in returns a person to the address they
started from (routes/Login.tsx, routes/returnTo.ts), and the five sections hidden this phase (LB-573)
left the menu only: their routes in App.tsx still opened by address, so a person who started on
`/requests/new` landed on Contracts' New Request page after signing in. Every page inside the app's
frame now passes through one gate, ThisPhaseOnly, which reads railNav's HIDDEN_THIS_PHASE.

## 1. The ask
> First Page should open new chat … Expected : New chat opened

(Atlas LB-623. Sujal Aggarwal, in chat, 12 Nov 2026, chose "Hidden sections go to New Chat".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.start.r.a-hidden-section-address-opens-new-chat.hidden-page-opens | rule-differs | chat-thread.start.r.a-hidden-section-address-opens-new-chat | a hidden section's routes still open by address, so sign-in's return lands on a page the menu hides |

Seeds given to find_touched.py: chat-thread.start.r.a-hidden-section-address-opens-new-chat (and the gap row's own book id, the same rule).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | not touched | reached through chat-thread (thing of a seed); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.c.runs-a-flow | part-1-chat/chat-thread/00-about.md | not touched | reached through chat-thread (row of chat-thread); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.c.there-is-something-to-send | part-1-chat/chat-thread/00-about.md | not touched | reached through chat-thread (row of chat-thread); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.history.none | part-1-chat/chat-thread/00-about.md | not touched | reached through chat-thread (history rule of chat-thread); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.keep.until-the-page-reloads | part-1-chat/chat-thread/00-about.md | not touched | reached through chat-thread (keep rule of chat-thread); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.l.draft | part-1-chat/chat-thread/00-about.md | not touched | reached through chat-thread (row of chat-thread); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | not touched | reached through chat-thread (row of chat-thread); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.reach.running-turn | part-1-chat/chat-thread/00-about.md | not touched | reached through chat-thread (row of chat-thread, people part way through reach chat-thread); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.remove | part-1-chat/chat-thread/remove.md | not touched | reached through chat-thread (changes a link to chat-thread); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.remove~chat-turn.l.artifact-thread | part-1-chat/chat-thread/remove.md | not touched | reached through chat-thread (ripple on a link to chat-thread); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (seed action); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start.k.copy | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (row of chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start.k.input-while-busy | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (row of chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start.k.outside | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (row of chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start.k.same-time | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (row of chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start.k.time | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (row of chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start.k.who-may | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (row of chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start.r.a-hidden-section-address-opens-new-chat | part-1-chat/chat-thread/start.md | changes | the gap row's rule: an address in a hidden section must open New Chat; target text kept | t.01, t.02, t.03 |
| chat-thread.start.r.a-request-page-ask-leaves-this-surface | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (row of chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start.r.a-vault-ask-sends-a-sentence-nobody-typed | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (row of chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start.r.puts-the-message-first-and-then-runs | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (row of chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start.r.the-handle-counts-up-and-starts-again | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (row of chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start.r.the-same-vault-question-reopens-its-conversation | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (row of chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start.r.title-is-cut-at-38 | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (row of chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start.t.vault-ask-clavia | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (row of chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| chat-thread.start~chat-turn.s.running | part-1-chat/chat-thread/start.md | not touched | reached through chat-thread (row of chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| chat-turn.l.artifact-thread | part-1-chat/chat-turn/00-about.md | not touched | reached through chat-thread (points at chat-thread); the change is which page an address opens, in the router only | n/a: not touched |
| chat-turn.s.running | part-1-chat/chat-turn/00-about.md | not touched | reached through chat-thread (part-way state that reaches chat-thread); the change is which page an address opens, in the router only | n/a: not touched |
| screen.home-screen.send | screens/part-1-chat.md | not touched | reached through chat-thread (control calls chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| screen.request-page.ask-clavia | screens/part-4-requests.md | not touched | reached through chat-thread (control calls chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| screen.vault-file.ask-clavia | screens/part-1-chat.md | not touched | reached through chat-thread (control calls chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |
| screen.vault-page.ask-clavia | screens/part-1-chat.md | not touched | reached through chat-thread (control calls chat-thread.start); the change is which page an address opens, in the router only | n/a: not touched |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:App.tsx | n/a | n/a | yes | ThisPhaseOnly wraps the app's frame (Shell) and sends an address in a hidden section to `/` |
| fe:clavia/railNav.ts | n/a | n/a | yes | inHiddenSection says whether an address is a hidden section's page or under it, from HIDDEN_THIS_PHASE |
| fe:routes/Login.tsx | n/a | n/a | yes | unchanged: after sign-in it still goes to the return address |
| fe:routes/returnTo.ts | n/a | n/a | yes | unchanged: reads and checks the return address |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | An address in a section hidden this phase opens New Chat at `/`, replacing the address in history. | chat-thread.start.r.a-hidden-section-address-opens-new-chat | fe:App.tsx "return inHiddenSection(pathname) ?" | yes |
| t.02 | A hidden section's own page and every page under it count, whatever the case of the address; a section that only starts with the same letters does not. | chat-thread.start.r.a-hidden-section-address-opens-new-chat | fe:clavia/railNav.ts "path.startsWith(`${to}/`)) return true" | yes |
| t.03 | The gate wraps every page inside the app's frame, so the sections not hidden (New Chat, a conversation, History, Playbooks, Intake, Review, Settings) open as addressed. | chat-thread.start.r.a-hidden-section-address-opens-new-chat | fe:App.tsx "function ThisPhaseOnly({ children }: { children: ReactNode })" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON path; the gate reads only the address | 0 |
| used-by | grep for HIDDEN_THIS_PHASE in app/src: railNav.ts (the menu, and now inHiddenSection) and railNav.test.ts | 0 |
| history | the gate writes no history row and stores nothing | 0 |
| timer | none | 0 |
| shared-code | grep for links into /requests, /templates, /agents, /vault, /projects: the hidden sections' own screens, ReviewScreen's links back to Contracts, and the sample chat cards in chat/planner.ts and chat/sessions.ts; each now opens New Chat | 0 |
| copy | the routes outside the frame (sign-in pages, the requester view, a playbook's details page, the draft canvas, the Word pane) are not in a hidden section | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main a hidden section's routes open by address; t.01 to t.03 hold only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
