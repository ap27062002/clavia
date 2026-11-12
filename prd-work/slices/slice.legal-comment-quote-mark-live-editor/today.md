---
slice: slice.legal-comment-quote-mark-live-editor
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb591
made_at: 2026-11-11T10:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: opening a thread marks nothing in the live editor, and Word's quotes are not found

The code was read on origin/main 3424187f, before PR #476 (LB-270, Intake QA). On main,
`app/src/clavia/intake/CommentsPane.tsx` marked a thread's words with one `CSS.highlights` paint:
`useQuoteHighlight(pageRef, markedQuote, `${documentId}:${version}:${text.length}`, scrollRef)`, an effect
that ran when the thread was opened. The request's live editor draws its page itself, after the pane has
rendered, and redraws blocks when other people's or Word's words arrive; none of that re-ran the effect, so
the words were looked for on an empty page, or the mark held nodes since replaced. And on main
`quoteRange.ts` found a quote only by `text.indexOf(quote)`: a Word comment's quote carries a line break
between paragraphs and no tab, where the page runs paragraphs together and draws a tab as spaces, so such a
quote was never found, and `quotePosition` in `fe:data/intakeRecords.ts` sorted it last. The claims quote
the PR's code.

## 1. The ask
> Clicking a comment thread should mark its words in the document, as it does elsewhere

(Atlas LB-591, a child of LB-270 "Intake QA | Identified Issues". The PM's answer to
q.legal-comment-highlight-on-resolve: pm:answers.md "clicking a resolved thread from the list already
restores its highlight"; and to q.every-version-editable-comments: pm:answers.md "a thread stays on its
version, on its words".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-comment.sync-comment.r.a-native-comment-becomes-a-thread.quote-found | rule-differs | legal-comment.sync-comment.r.a-native-comment-becomes-a-thread | opening a thread in the live editor marked nothing, and a Word comment's quote with a line break or tab was never found on the page |

Seeds given to find_touched.py: legal-comment.f.quote.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-comment.f.quote | part-4-requests/legal-comment/00-about.md | reads | seed; the words a thread was made on, which the pane marks and looks for | t.02 |
| legal-comment | part-4-requests/legal-comment/00-about.md | not touched | the thing; the fix changes how its words are marked and found, nothing stored | n/a: nothing stored changes |
| legal-comment.sync-comment.r.a-native-comment-becomes-a-thread | part-4-requests/legal-comment/sync-comment.md | changes | added by reader: gap row; a Word comment's thread is anchored on the same words, so its quote must be found; text kept | t.02, t.03 |
| legal-comment.r.a-thread-stays-on-its-version-when-it-is-edited | part-4-requests/legal-comment/00-about.md | reads | added by reader: a thread stays on its words; a quote whose words are gone is not moved to other words | t.02 |
| q.legal-comment-highlight-on-resolve | part-4-requests/legal-comment/00-about.md | reads | added by reader: the PM's answer that clicking a thread restores the highlight on its words | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/CommentsPane.tsx | n/a | n/a | yes | added by reader: the comments pane; `useQuoteHighlight` marks the open thread's and the draft's words |
| fe:clavia/intake/quoteRange.ts | n/a | n/a | yes | added by reader: `findQuote` and `quoteSpan`, where a quote sits on the page |
| fe:data/intakeRecords.ts | n/a | n/a | yes | added by reader: `quotePosition`, the pane's order by where a quote sits |
| fe:clavia/intake/quoteRange.test.ts | n/a | n/a | yes | added by reader: the find's cases, Word's line breaks and tabs among them |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The open thread's mark is now painted again whenever the page changes, while a thread is open, and its words are scrolled into view once per thread opened; on main it was painted once. | q.legal-comment-highlight-on-resolve | fe:clavia/intake/CommentsPane.tsx "const watch = new MutationObserver(later)" | yes |
| t.02 | A quote is found as written first, then with the spacing left out on both sides; only spacing is forgiven, and a quote whose words are gone is still not found. On main only the exact words were found. | legal-comment.sync-comment.r.a-native-comment-becomes-a-thread | fe:clavia/intake/quoteRange.ts "export function findQuote(text: string, quote: string \| undefined)" | yes |
| t.03 | The pane's order by where a thread's words sit uses the same find, so the order and the mark agree. | legal-comment.sync-comment.r.a-native-comment-becomes-a-thread | fe:data/intakeRecords.ts "const at = findQuote(text, quote)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the quote is read from `legal_comment.quote`; nothing is written | 0 |
| used-by | grep for `quoteSpan`, `findQuote` and `quotePosition` in app/src: CommentsPane.tsx, quoteRange.ts and intakeRecords.ts | 1 |
| history | none: marking writes nothing | 0 |
| timer | a 60ms timer gathers repaints while the page changes; it writes nothing | 0 |
| shared-code | counted under used-by (h.01) | 0 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | the pane's thread order | the quote find | quoteRange.ts | a thread whose Word quote was sorted last is now sorted where its words sit | legal-comment.f.quote | fe:data/intakeRecords.ts "const at = findQuote(text, quote)" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

None for this change: the book anchors a thread on its words and the PM's answer keeps the highlight on a click (t.01, t.02).

## 7. Already true?
Answer: no
- On main the live editor marked nothing on a click (t.01) and Word's quotes with a break or tab were not found (t.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The book does not say whether a thread card shows its quoted words, whether every commented passage is marked while the pane is closed, or what a thread shows when its words are gone. Questions for the PM, not part of this fix. | no | t.01 |

## 9. Follow-up (2026-11-12): the mark's colour
QA after #476: a thread's marked words looked like highlighted words. The mark was `#FBEBC7`
(fe:clavia/clavia.css "::highlight(rqp-wc) { background: #FBEBC7; }"), beside the page highlighter
(fe:clavia/clavia.css ".rqp-live mark { padding: 0; border-radius: 0; background: #F4F08A; }") and a
blank (fe:clavia/clavia.css "::highlight(rqp-blank) { background: #FBF0CF; }"). Now lavender `#DCCBF5`,
as Word shades commented words; blue and green stay the insertions', red the deletions'. The book
names no colour (a screen detail, two-way), so no row changes. Same slice, same short path.
