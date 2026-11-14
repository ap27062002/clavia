---
slice: slice.lb-820-824-ask-chat
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-820-824 build agent
made_at: 2026-11-15T03:40:00Z
status: draft
slice_kind: bug
skill_version: git:3c1df3f5 files:a85c1012
---

# Today: Ask Clavia in Word shows routing narration in its answers (LB-824) and can hang 5+ minutes on a failed tool (LB-820)

## 1. The ask
> LB-824 "internal routing and reasoning text shows up in answers": answers open with routing/tool narration ("closest fit playbook is ... but let me check Tyson's named playbook too", "This is a named-clause check ... so I'll locate it directly", "Selection is non-empty -> route to CLAUSE ...", long streamed reasoning blocks). Should not show routing rules, "Let me…"/"Found it" lines, or playbook-selection narration.
> LB-820 "chat hangs for 5+ minutes when 'Get doc overview' fails": after "Failed to run Get doc overview" the turn never recovers (spinner 5+ min). Should: a client-side document tool that fails is retried once, then the agent answers from what was read or says the tool failed; never leave the turn spinning; a timeout on client tools.

Both reported directly on Atlas (LB-824, LB-820), tested on Word for the web, "Tyson _ Cority Hosted Software Agreement.docx", 14 Nov.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in | rule-differs | legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in | the prompt tells the model to narrate its steps in the reply itself, and the copilot showed full thought detail, so routing/reasoning text rode in the visible answer instead of staying in one folded line |
| rule-differs:legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls | rule-differs | legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls | a client tool (get_doc_overview, search_doc_text, read_doc_section) that word.js never answers leaves the copilot waiting with no time limit and no retry, so the turn spins |

Seeds given to find_touched.py: legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision behind the thoughts-summary rule | n/a: decision text only, no code claim |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | the thing itself; this slice touches none of its fields or links | n/a: out of scope, frontend-only fix |
| legal-document.ask-in-pane | part-4-requests/legal-document/ask-in-pane.md | reads | the action whose rule this slice's bug sits under | t.01, t.02 |
| legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in | part-4-requests/legal-document/ask-in-pane.md | changes | the code did not meet this rule: detail under the fold carried routing/reasoning text, not a plain step list | t.01 |
| legal-document.ask-in-pane.x.ana-sees-how-long-clavia-thought | part-4-requests/legal-document/ask-in-pane.md | reads | the example this rule gives | n/a: example text only |
| q.legal-document-ask-in-pane-thoughts-summary | part-4-requests/legal-document/ask-in-pane.md | reads | the question the rule answers | n/a: question text only |
| added by reader: legal-document.ask-in-pane.r.clavia-answers-from-the-document | part-4-requests/legal-document/ask-in-pane.md | reads | names the document tools LB-820's failing tool belongs to | t.03 |

Added row, why: `find_touched.py` opened only the seed rule's own page and the decision it names; it does not reach a sibling rule on the same page unless something names it. `legal-document.ask-in-pane.r.clavia-answers-from-the-document` is the rule that gives Clavia its document tools, which is what LB-820's failing tool is one of, so it is added here.

The 102 backend files `find_touched.py` also listed (every automation and object table naming `legal_request`, from the `legal-document` thing seed) are not read individually: this slice changes no backend entity, automation or AI agent, and no claim here needs one. They are the thing's general hidden-link fan-out, not anything this bug touches.

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:ask/copilotSettings.ts | n/a | n/a | yes | `WORD_COPILOT_SETTINGS.appearance` set `thoughtsVariant: 'inline'` and `enableThoughtDetails: true` |
| fe:ask/wordSystemPrompt.txt | n/a | n/a | yes | line 11 told the model "While working, narrate steps in a few words each so the user has visibility" |
| fe:ask/AskScreen.tsx | n/a | n/a | yes | mounts the copilot with `WORD_COPILOT_SETTINGS` spread in, for both the Word pane and the request document's Ask Clavia tab (`DocAsk.tsx`) |
| fe:word/bridge/wordTools.ts | n/a | n/a | yes | `callWordTool` races a 15s `unanswered` timeout against the bundle's own `tool.execute(input)`, but that only covers calls routed through this file's own bridge, not the word.js-registered `clientTools:invoke`/`clientTools:result` pair the copilot itself uses for get_doc_overview, search_doc_text and read_doc_section |
| fe:documentHost/web/clientTools.ts | n/a | n/a | yes | the same `clientTools:*` event protocol word.js speaks for Word; neither side times out an unanswered call |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The appearance settings turned on full thought detail (`enableThoughtDetails: true`) with the fold inline, so the step list under "Thought for Ns…" carried the model's own routing and tool-selection reasoning rather than a plain step list. | legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in | fe:copilotSettings.ts "enableThoughtDetails: true" | no |
| t.02 | The Word system prompt told the model to narrate its own steps in the reply text itself, in a few words each, which is where the routing lines ("closest fit playbook is…", "Selection is non-empty -> route to…") came from — not from the thoughts fold at all. | legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in | fe:wordSystemPrompt.txt "narrate steps in a few words" | no |
| t.03 | Clavia's document tools (get_doc_overview and the rest) are the word.js-registered `clientTools:invoke`/`clientTools:result` pair; nothing in this app answers a call word.js never answers, so the copilot waits with no limit. | legal-document.ask-in-pane.r.clavia-answers-from-the-document | fe:documentHost/web/clientTools.ts "page → copilot  clientTools:result" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's `json_paths`: both point at `legal-document` fields (`lastEdited.userId`, `signing.envelopeId`) unrelated to the thoughts fold or client tools | 0 |
| used-by | grepped `app/src` for `WORD_COPILOT_SETTINGS`, `wordCopilotAddOns`, `clientTools:invoke` | 0 (none this slice does not already list: AskScreen.tsx, DocAsk.tsx, clientTools.ts, word.js) |
| history | this rule writes no history row; the fix touches no stored record | 0 |
| timer | none; the add is this slice's own new watchdog timer, not an existing one | 0 |
| shared-code | `copilotSettings.ts`/`AskScreen.tsx` are shared by the Word pane and the request document's (not-yet-enabled) Ask Clavia tab, `DocAsk.tsx` | 1 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | legal-document.ask-in-pane (Word pane) | DocAsk.tsx (request document's Ask Clavia tab, LB-553, drawn off today) | `AskScreen.tsx`'s `WORD_COPILOT_SETTINGS` spread | a fix to the Word pane's thoughts or prompt reaches `DocAsk.tsx` too, even though that tab is not live yet | legal-document.ask-in-pane | fe:AskScreen.tsx "Every setting of the old no-code copilot" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in | the reply's steps fold under one line, and stay folded until opened | routing and tool-selection reasoning rode in the visible answer and in the opened fold, not a plain step summary | wrong-fact |

## 7. Already true?
Answer: no
- t.01 and t.02 show the code did not meet `legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in`. t.03 is not in the book at all.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Should a client document tool that never answers get a book rule of its own (what the agent says, that the turn must still finish), rather than staying an implementation detail of the Word add-in? | no | t.03 |
