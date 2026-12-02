---
slice: slice.lb-920-chat-boxes-grow
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-920
made_at: 2026-11-18T23:27:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-19.lb-920-chat-boxes-grow
skill_version: git:746d10f0 files:882d9a07
---

# Today: every chat box grows with each line to 168 pixels, and the Comments tab's document list stays on screen

Read on branch lb-920 (PR #797), and on origin/main with `git show origin/main:<path>`.
On main only the box docked under a conversation grew: Composer's fit effect began
`if (!mini || !el) return` and re-ran on `[text, mini]`, so New Chat's greeting box, Projects and a new playbook kept
their starting height and scrolled from the first extra line. On main the request page's Ask about <request key> box
was `type="text"` with `onKeyDown={(e) => e.key === 'Enter' && askClavia()}`, in a bar of `height: 40px`, and the ask
screen's first box was an input with `if (e.key === 'Enter') ask()`: both one line, neither took a new line. On main the
Comments tab's document list (PopMenu) flipped above its button with `const flip = innerHeight - r.bottom < m.offsetHeight + 16`,
whatever the room above, and had no height cap, so a long list ran off the top of the window.
On this branch every Composer box grows to the 168px cap and then scrolls, both ask boxes are textareas where Enter asks
and Shift+Enter is a new line and which grow to 168px, and PopMenu opens on the side with more room, never past the
window's edge, and scrolls; the document switcher caps it at 320px.

## 1. The ask
> every chat box should behave like the prototype's chat box: start at one line, grow with each line up to 168px, then scroll; and the Comments tab's document list on a request with many documents runs off the window.

(Atlas LB-920, raised by Harshal Baban Kotti on 2026-11-19.) The book said nothing of a box's height or of where a menu
opens, so write-prd added the rows first (chg.2026-11-19.lb-920-chat-boxes-grow); this slice builds them. Why we missed
it: the book had no rule for a box's height or a menu's placement, and write-prd records look and feel only when asked.
Corner sizes changed on this branch too; they are look and feel and not book rows, so they are out of this slice's scope.

| gap id | kind | book id | code does |
|---|---|---|---|
| seed:screen-composer-box-only-the-box | rule-differs | screen.composer.box | On origin/main only the box docked under a conversation grows: the fit effect in Composer.tsx returns at once when the box is not mini (if (!mini \|\| !el) return), so New Chat's greeting box, Projects and a new playbook keep their starting height and scroll from the first extra line instead of growing to 168 pixels. |
| seed:screen-request-page-ask-clavia-the | rule-differs | screen.request-page.ask-clavia | On origin/main the request page's Ask about <request key> box is an <input type=text> whose key handler asks on any Enter (e.key === 'Enter' && askClavia()), and the ask screen's first box in AskAboutRequest.tsx is also an <input> (if (e.key === 'Enter') ask()); neither takes a new line on Shift+Enter nor grows past one line. |
| seed:screen-request-page-tab-comments-the | rule-differs | screen.request-page.tab-comments | On origin/main PopMenu flips the list above its button whenever it does not fit below (const flip = innerHeight - r.bottom < m.offsetHeight + 16), whatever the room above, and sets its top to r.top - m.offsetHeight - 6 with no height cap; the .menu style has no max-height and the cmtdoc PopMenu passes none, so a request with many documents pushes the list off the top of the window. |

Seeds given to find_touched.py: screen.composer.box, screen.request-page.ask-clavia, screen.request-page.tab-comments (the gap rows' own book ids, and every row the book change changes).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.composer.box | screens/part-1-chat.md | changes | seed | t.01, t.02, t.03, t.04, t.05 |
| screen.request-page.ask-clavia | screens/part-4-requests.md | changes | seed | t.06, t.07, t.08, t.09 |
| screen.request-page.tab-comments | screens/part-4-requests.md | changes | seed | t.10, t.11, t.12, t.13 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: the chat box every Clavia chat draws; its fit effect sets the box's height from what is typed |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | added by reader: New Chat's greeting box (the full box) and the box docked under a conversation |
| fe:clavia/projects/ProjectPage.tsx | n/a | n/a | yes | added by reader: Projects' ask box, a Composer of one row |
| fe:clavia/playbooks/PlaybookCreateScreen.tsx | n/a | n/a | yes | added by reader: a new playbook's box, a Composer |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: the 168px cap of every chat box and of the two ask boxes, and the request page's ask bar |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: the Ask about <request key> box, and the Comments tab's document switcher |
| fe:clavia/assistant/AskAboutRequest.tsx | n/a | n/a | yes | added by reader: the ask screen's first box |
| fe:clavia/chat/PopMenu.tsx | n/a | n/a | yes | added by reader: the menu the document switcher opens; where it opens and how tall it may be |
| fe:word/word.css | n/a | n/a | yes | added by reader: the Word pane's own chat box (the SDK's) gets the same 168px cap; no book row names that box, see o.02 |
| fe:clavia/playbooks/playbook-create.css | n/a | n/a | yes | added by reader: only a corner size changes, look and feel, out of scope |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The fit effect now runs for every Composer box, not only the one docked under a conversation: it sets the height to what is typed, and again when the text, the width or a mode chip changes. | screen.composer.box | fe:clavia/chat/Composer.tsx "every box grows to fit what is typed" · fe:clavia/chat/Composer.tsx "el.style.height = 'auto'" · fe:clavia/chat/Composer.tsx "}, [text, sorted.length])" | yes |
| t.02 | Every chat box is capped at 168 pixels and scrolls inside itself past that. | screen.composer.box | fe:clavia/clavia.css "max-height: 168px; overflow-y: auto;" | yes |
| t.03 | A box starts at one row docked under a conversation, two rows otherwise, or the rows its host gives; the full box has a floor of 88 pixels. | screen.composer.box | fe:clavia/chat/Composer.tsx "rows={rows ?? (mini ? 1 : 2)}" · fe:clavia/clavia.css "padding: 19px 24px 7px; min-height: 88px;" | yes |
| t.04 | New Chat's greeting box is the full Composer, and once the chat has started it is the docked one. | screen.composer.box | fe:clavia/chat/CopilotDock.tsx "the opening's box is the reference's Home box" | yes |
| t.05 | Projects and a new playbook draw the same Composer, so their boxes grow too; Projects gives it one row. | screen.composer.box | fe:clavia/projects/ProjectPage.tsx "import Composer from '@/clavia/chat/Composer'" · fe:clavia/projects/ProjectPage.tsx "the ask box: the composer, already holding the project" · fe:clavia/playbooks/PlaybookCreateScreen.tsx "import Composer from '@/clavia/chat/Composer'" | yes |
| t.06 | The request page's Ask about <request key> box is a textarea of one row. | screen.request-page.ask-clavia | fe:clavia/intake/RequestPage.tsx "one line that grows with the question" · fe:clavia/intake/RequestPage.tsx "placeholder={`Ask about ${r.request_key}`}" | yes |
| t.07 | Enter asks and opens this request's ask screen with the words in the address; Shift+Enter, or Enter while a word is being composed, is a new line. | screen.request-page.ask-clavia | fe:clavia/intake/RequestPage.tsx "if (e.key !== 'Enter' \|\| e.shiftKey \|\| e.nativeEvent.isComposing) return" · fe:clavia/intake/RequestPage.tsx "const t = ask.trim()" · fe:clavia/intake/RequestPage.tsx "/ask?q=${encodeURIComponent(t)}`, { state: wayBack }" | yes |
| t.08 | Both ask boxes grow with their words by the stylesheet's field-sizing, up to 168 pixels, then scroll; the request page's bar grows with its box from 40 pixels. Nothing in the screens' code sets their height: a grep of RequestPage.tsx and AskAboutRequest.tsx for scrollHeight finds only another box's measure. | screen.request-page.ask-clavia | fe:clavia/clavia.css "display: block; resize: none; field-sizing: content;" · fe:clavia/clavia.css "line-height: 22px; min-height: 38px; max-height: 168px; overflow-y: auto;" · fe:clavia/clavia.css "max-width: 640px; min-height: 40px;" | yes |
| t.09 | The ask screen's first box, under What would you like to ask about <request key>?, is a textarea of one row where Enter asks and Shift+Enter is a new line. | screen.request-page.ask-clavia | fe:clavia/assistant/AskAboutRequest.tsx "What would you like to ask about {r.request_key}?" · fe:clavia/assistant/AskAboutRequest.tsx "Enter asks, Shift+Enter is a new line, as in every chat box" · fe:clavia/assistant/AskAboutRequest.tsx "if (e.key !== 'Enter' \|\| e.shiftKey \|\| e.nativeEvent.isComposing) return" | yes |
| t.10 | The Comments tab's document switcher is a PopMenu listing the request's documents, capped at 320 pixels. | screen.request-page.tab-comments | fe:clavia/intake/RequestPage.tsx "menu?.kind === 'cmtdoc' &&" · fe:clavia/intake/RequestPage.tsx "past about eight rows the list scrolls" | yes |
| t.11 | The menu opens below its button, and above it only when it does not fit below and there is more room above. | screen.request-page.tab-comments | fe:clavia/chat/PopMenu.tsx "const flip = h > below && above > below" | yes |
| t.12 | The menu never runs past the window's edge: the room on each side keeps 12 pixels from the edge, and the menu is never taller than the room on its side. | screen.request-page.tab-comments | fe:clavia/chat/PopMenu.tsx "const below = innerHeight - r.bottom - 6 - 12" · fe:clavia/chat/PopMenu.tsx "const shown = Math.min(h, room)" | yes |
| t.13 | A list taller than what it may show scrolls inside itself. | screen.request-page.tab-comments | fe:clavia/chat/PopMenu.tsx "m.style.maxHeight = `${shown}px`" · fe:clavia/chat/PopMenu.tsx "m.style.overflowY = 'auto'" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json has no JSON paths; the boxes and the menu store nothing | 0 |
| used-by | grep for `import Composer from '@/clavia/chat/Composer'`: CopilotDock, ThreadScreen, AssistantScreen, ProjectPage, PlaybookCreateScreen, all named by screen.composer.box (CommentsPane and PlaybookComments use the intake mentions box, not this one). grep for `maxHeight={` under clavia: only the document switcher passes a cap | 0 |
| history | the boxes and the menu write no history row | 0 |
| timer | none | 0 |
| shared-code | PopMenu is shared by 13 screens (grep for `<PopMenu`: Repository, History, Playbooks list, ListPage, ThreadScreen and others); each now opens on the side with more room and scrolls rather than leave the window, with no cap of its own. That is the same rule the book gives the document switcher, and no book row says otherwise for those menus | 1 |
| copy | grep for `mt-ask-in`: only the two ask boxes of this slice; `textarea.mt-ask-in` reaches only them | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | PopMenu | every other menu that opens through it | none, code only | nothing breaks: every PopMenu menu now opens on the side with more room and scrolls past the window's room, which only the document switcher's row names | screen.request-page.tab-comments | fe:clavia/chat/PopMenu.tsx "a menu taller than its side scrolls inside it" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main only the docked box grew (`if (!mini || !el) return`), both ask boxes were one-line inputs that asked on any Enter, and PopMenu flipped above with no cap (`const flip = innerHeight - r.bottom < m.offsetHeight + 16`); t.01 to t.13 hold only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The two ask boxes grow only through the stylesheet's field-sizing (t.08). A browser without it keeps them at one row, scrolling from the first extra line. Which browsers the app must serve is not in the book; a run in the browsers the team supports settles it. | no | t.08 |
| o.02 | The Word pane's own chat box (the SDK's) now stops growing at 168 pixels instead of the SDK's 264, as fe:word/word.css does on this branch. No book row names that box's height, so this change has no row; write-prd adds one or the change leaves the branch. | no | t.02 |

## 9. Follow-up (2026-11-19, PR 2)
- Look and feel only, no book row: once its words wrap, the small box under a conversation stacks as the full box does (words on top across the whole width, its buttons in a row under them), and every box's scroll bar runs down the box's right edge. The request page's Ask bar turns from a capsule to a 16 px box once it wraps. Asked by Harshal Baban Kotti on LB-920 with three screenshots.

## 10. Follow-up (2026-11-19, PR 3)
- Asked by Harshal Baban Kotti on LB-920 in chat: every chat box should behave like Claude's chat box (claude.ai): words always on top, the buttons always in a row under them, and the box grows much taller before it scrolls.
- Book row changed first by write-prd: chg.2026-11-19.lb-920-chat-boxes-grow-taller. screen.composer.box now grows with each line up to 384 pixels or 40% of the window's height, whichever is smaller, then scrolls (fe:clavia/clavia.css "--ask-max: min(384px, 40vh);"); this replaces t.02's 168px for every Composer box. screen.request-page.ask-clavia states its own 168 pixel cap for the two Ask about boxes (fe:clavia/clavia.css "line-height: 22px; min-height: 38px; max-height: 168px; overflow-y: auto;"), unchanged in the code.
- Look and feel only, no book row: the box under a conversation always lays out as the full box, words on top across the whole box, + on the left and the model picker and send on the right in a row under them, empty or not; no switch from one row to two.
- Still the same slice and short path: the same three gap rows, no door word, no stored field; code.3 and code.4 above read with the new cap (the docked box's inline height, and the request page's dock, which keeps 168px).

## 11. Fix (2026-11-19, PR 4)
- Code error, the book is right: below the cap a box with a line height such as 26.4px was a fraction of a pixel short of its words at some line counts, so a scroll bar came and went while typing (seen by Harshal Baban Kotti on New Chat at about six lines, with scroll bars always shown). The box now scrolls only once it is at its cap.

## 12. Follow-up (2026-11-19, PR 5)
- Asked by Harshal Baban Kotti on LB-920 in chat: 384 pixels or 40% of the window is too tall; every chat box should stop where the request page's Ask bar does, at 168 pixels.
- Book row changed first by write-prd: chg.2026-11-19.lb-920-chat-boxes-back-to-168. screen.composer.box now grows with each line up to 168 pixels, then scrolls, the same as screen.request-page.ask-clavia (fe:clavia/clavia.css "--ask-max: 168px;"); section 10's 384 pixel cap is gone and t.02's 168px holds again for every Composer box. screen.request-page.ask-clavia now says the chat boxes stop at the same 168 pixels.
- Still the same slice and short path: the same three gap rows, no door word, no stored field; the layout of section 10 and the scroll fix of section 11 are unchanged.

## 13. Follow-up (2026-11-29, LB-1409)
- Atlas LB-1409, "Ask PM: New Chat's empty box is two text rows tall at 768 px", raised by Harshal Baban Kotti on 2026-11-28. On f4982109 the New Chat greeting box was drawn two text rows tall before anything was typed: Composer asked for `rows={rows ?? (mini ? 1 : 2)}` (fe:clavia/chat/Composer.tsx line 919) and `.ask textarea` carried `min-height: 88px`, over two lines (fe:clavia/clavia.css line 424). The book's own row and the agreed proof proof.new-chat-composer-stays-one-row-at-two-widths both say one row at 1280 px and at 1024 px, so the code was wrong, not the book.
- Book first by hand on this run (write-prd's way): the engineering decision dec.2026-11-29.new-chat-box-holds-one-line (Harshal Kotti, 2026-11-29, option A) says the empty box draws one text line with the buttons row under it and grows as the person types. screen.composer.box tightened so it no longer reads as if New Chat's greeting box takes a taller height from its host; chg.2026-11-29.lb-1409-new-chat-box-one-line records it.
- Code: app/src/clavia/chat/Composer.tsx asks for `rows={rows ?? 1}` (the host's own `rows` still wins, so Projects keeps its 1), and app/src/clavia/clavia.css takes `min-height` off the shared `.ask textarea` and puts the 53px one-line floor on New Chat's greeting box alone (`.thread-dock.lb-copilot-dock.is-opening > .ask textarea`), one line of its 16.5px/1.6 words plus its own padding — so Projects (0), a new playbook (56px) and the docked box (32px) keep their own floors instead of the 53px reaching every `.ask textarea`. Tests read both files (app/src/clavia/chat/composerBox.test.ts) and draw the empty box and read it (app/src/clavia/chat/composerBox.dom.test.ts).
- Review comments on PR #987 (LB-1409), fixed on this branch: (2) the one-line floor scoped to the New Chat box alone, above; (3) the unrelated `eslint-disable-next-line react-hooks/exhaustive-deps` dropped from Composer.tsx's + menu effect; (4) a DOM test added beside the source-grep one; (5) this decision named in the slice's `chg.md` `decisions:`.
- Still the same slice and short path: the same three gap rows, no door word, no stored field.
