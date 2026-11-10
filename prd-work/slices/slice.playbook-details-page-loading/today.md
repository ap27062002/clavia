---
slice: slice.playbook-details-page-loading
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb571
made_at: 2026-11-11T10:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: a page being read shows nothing, or says its record is gone

The code below is `main` before this PR (origin/main 03eb1b6a, 2026-11-11). This file was written after the
build, when CI asked for the slice path; the claims were read from that commit, not from the fix.

## 1. The ask
> Loading states to be added at all steps and pages in the application.

(QA, on LB-571. The screenshot on the ticket could not be opened.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.playbook-details-page.k.before-first-answer.says-it-is-opening | rule-differs | screen.playbook-details-page.k.before-first-answer | draws nothing until the link name and the person are read |
| rule-differs:obj-lb-playbook.r.a-link-opens-one-playbook.gone-waits-for-the-reads | rule-differs | obj-lb-playbook.r.a-link-opens-one-playbook | says the playbook no longer exists for the render before the draft is seeded |
| rule-differs:screen.playbook-chat-gate.k.before-first-answer.circular-loader | rule-differs | screen.playbook-chat-gate.k.before-first-answer | an empty frame |
| rule-differs:screen.home-screen.k.before-first-answer.circular-loader | rule-differs | screen.home-screen.k.before-first-answer | an empty block |
| rule-differs:screen.thread-screen.k.before-first-answer.circular-loader | rule-differs | screen.thread-screen.k.before-first-answer | an empty block |
| rule-differs:screen.request-page.ask-clavia.ask-screen-circular-loader | rule-differs | screen.request-page.ask-clavia | blank while its code loads; with no question in the address, then only the way back |

Seeds: the six book ids above.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.playbook-details-page.k.before-first-answer | screens/part-2-playbooks.md | changes | seed | t.01 |
| obj-lb-playbook.r.a-link-opens-one-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | changes | seed | t.01, t.02 |
| screen.playbook-chat-gate.k.before-first-answer | screens/part-2-playbooks.md | changes | seed | t.03 |
| screen.home-screen.k.before-first-answer | screens/part-1-chat.md | changes | seed | t.04 |
| screen.thread-screen.k.before-first-answer | screens/part-1-chat.md | changes | seed | t.05 |
| screen.request-page.ask-clavia | screens/part-4-requests.md | changes | seed | t.06 |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the thing of the rule; no field of it changes | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybookDetailsPage.tsx | n/a | n/a | yes | the link page and its wait |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | `PlaybookArtifactLive`: opening, blocked, gone |
| fe:clavia/playbooks/usePlaybookEditor.ts | n/a | n/a | yes | seeds the draft in an effect, a render after the reads answer |
| fe:clavia/playbooks/PlaybookChatGate.tsx | n/a | n/a | yes | waits for the playbook and the person |
| fe:clavia/home/HomeScreen.tsx | n/a | n/a | yes | New Chat and `/chat/c/<id>` |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | a playbook's conversation |
| fe:clavia/assistant/AskAboutRequest.tsx | n/a | n/a | yes | the request's ask screen |
| fe:App.tsx | n/a | n/a | yes | the ask route's lazy boundary |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | the circular loader this reuses |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The link page draws nothing while it is read. | screen.playbook-details-page.k.before-first-answer | fe:clavia/playbooks/PlaybookDetailsPage.tsx "{state === 'loading' ? null" | no |
| t.02 | With the reads answered and the draft not yet seeded, the viewer falls through to "no longer exists". | obj-lb-playbook.r.a-link-opens-one-playbook | fe:clavia/playbooks/usePlaybookEditor.ts "playbook: draft && draft.id === playbookKey ? draft : undefined," | no |
| t.03 | The gate draws an empty frame while it reads. | screen.playbook-chat-gate.k.before-first-answer | fe:clavia/playbooks/PlaybookChatGate.tsx "me.loading) return <div className=" | no |
| t.04 | New Chat draws an empty block until the copilot's code is there and while a conversation's draft is read. | screen.home-screen.k.before-first-answer | fe:clavia/home/HomeScreen.tsx "!own && loading) return <div className=" | no |
| t.05 | A playbook's conversation draws an empty block while its code loads. | screen.thread-screen.k.before-first-answer | fe:clavia/chat/ThreadScreen.tsx "<Suspense fallback={<div className=" | no |
| t.06 | On the address with no question and no conversation, the ask screen draws only the way back while the request is read. From a request's Ask box the typed words already stand there, so only the code load was blank. | screen.request-page.ask-clavia | fe:clavia/assistant/AskAboutRequest.tsx "return <Frame>{header}</Frame>" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing is kept: these are words and a ring on screen | 0 |
| used-by | grep for the `rqp-page-loading` class and `pbv-gone` in app/src | 0 |
| history | the waits write nothing | 0 |
| timer | none | 0 |
| shared-code | the ring moves to one component that the request page also draws | 1 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | RequestPage | the circular loader | RequestPage.tsx | nothing: the same markup and label through one component | screen.request-page.ask-clavia | fe:clavia/intake/RequestPage.tsx "A circular loader in the middle of the page until the request is read" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.playbook-details-page.k.before-first-answer | before: nothing shows while it is read; now Opening the playbook… | nothing | wrong-fact |
| d.02 | t.02 | obj-lb-playbook.r.a-link-opens-one-playbook | a key that names no playbook says it no longer exists | also says so for a playbook a render from drawing | wrong-fact |
| d.03 | t.03 | screen.playbook-chat-gate.k.before-first-answer | before: an empty frame; now the loader | an empty frame | wrong-fact |
| d.04 | t.04 | screen.home-screen.k.before-first-answer | before: one empty block; now the loader | an empty block | wrong-fact |
| d.05 | t.05 | screen.thread-screen.k.before-first-answer | before: an empty block; now the loader | an empty block | wrong-fact |
| d.06 | t.06 | screen.request-page.ask-clavia | says nothing of the wait | blank while its code loads; with no question in the address, then only the way back | wrong-fact |

## 7. Already true?
Answer: no
- Most pages already say they are loading; these six do not (t.01, t.02, t.03, t.04, t.05, t.06).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open. Only what the screen shows while a read runs; nothing kept changes.
