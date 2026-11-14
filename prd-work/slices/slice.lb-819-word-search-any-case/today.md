---
slice: slice.lb-819-word-search-any-case
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb819
made_at: 2026-11-14T15:00:00Z
status: draft
slice_kind: bug
---

# Today: Clavia in Word says a section is missing when its title is in capitals

The code was read on origin/main, with the hosted word.js 1.6.1 that app/index.html loads.

## 1. The ask
> Search Doc Text seems to miss headings written in capitals (for example "MONITORING PLATFORM USAGE AND DATA ANALYTICS" and "GENERAL LIMITATION OF LIABILITY").

(Atlas LB-819, Cority UAT, Word for the web, 14 Nov 2026; Yukta Agrawal on the ticket: search_doc_text in word.js uses matchCase: true.)

| gap id | kind | book id | code does |
|---|---|---|---|
| sibling-differs:legal-document.ask-in-pane.r.clavia-answers-from-the-document.word-search-misses-other-case | sibling-differs | legal-document.ask-in-pane.r.clavia-answers-from-the-document | the Word search tool matches case exactly, so a section title in capitals is not found |

Seeds: legal-document.ask-in-pane.r.clavia-answers-from-the-document (the side pane's rule; the Word add-in's Ask tab has no page of its own, f.2026-11-13-word-ask-tab-has-no-book-page).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.ask-in-pane.r.clavia-answers-from-the-document | part-4-requests/legal-document/ask-in-pane.md | reads | seed; Clavia reads the document and answers quoting it | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| https://assets.unifyapps.com/ms-addIns/tools/1.6.1/word.js | 1.6.1 | 1.6.1 | yes | `search_doc_text`: "Match is literal on case"; every body.search runs with `matchCase: true`; tools published on `window.WORD_TOOLS` and looked up by name on each call (`toolsByName[call.name]`) |
| fe:word/bridge/wordTools.ts | n/a | n/a | yes | waits for `window.WORD_TOOLS`; the pane polls it from its first render |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Word search tool finds a phrase only in the exact case asked, so "Monitoring Platform" misses "MONITORING PLATFORM USAGE AND DATA ANALYTICS", and Clavia says the section is not in the contract. | legal-document.ask-in-pane.r.clavia-answers-from-the-document | fe:word/bridge/wordTools.ts "which publishes itself as" | no |
| t.02 | word.js is not built in this repo: index.html loads the add-in team's hosted bundle, so its search cannot be changed here. | legal-document.ask-in-pane.r.clavia-answers-from-the-document | fe:word/bridge/wordTools.ts "This only waits for it" | yes |

## 5. Bug class
Book error, of the kind already recorded: the Word add-in's Ask tab has no book page
(f.2026-11-13-word-ask-tab-has-no-book-page), so no rule said Clavia in Word must find a section
whatever its case. The side pane's rule says it answers from the document. Found by a person (QA on
Cority UAT). The real fix is the add-in team's (word.js); Saumya Pandey is asked on the ticket who
owns it. Until then the pane asks again in capitals, small letters, Title Case and Sentence case.
The Q25 case ("personal information" vs "personal data", a topic in an incorporated DPA) is not a
case problem: it is the agent's instructions, for the agent side.
