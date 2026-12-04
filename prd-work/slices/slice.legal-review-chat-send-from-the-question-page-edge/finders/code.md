---
finder: code
slice: slice.legal-review-chat-send-from-the-question-page-edge
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `startFromQuestion` throws `ReviewTablesNotYet` on an empty question, and the screen must instead never call it | keeping Send off and leaving the function's throw in place is fine only while no path reaches it with spaces; a stray call would show a not-built error where the book asks for silence | fe:data/reviewTables.ts "if (!question.trim()) throw new ReviewTablesNotYet" |
| code.2 | The page is a route under `LegalOnly`, and the review tables surface is sample data in the app, so nothing outside the browser may be called | a page that read a backend would break the ticket's own decision (the store is hard coded) and the 10,000-document target would never be measurable on the sample | fe:App.tsx "import ReviewTablesListScreen from '@/clavia/reviewTables/ReviewTablesListScreen'" |
| code.3 | The draft store exists and is per person, but its one write is gated to the Create page's own mode (`mode !== 'create'`), so the question-first page never reaches it | the fix is to let the question-first page write the same store too, without disturbing the Create page's path; a wrong reading could drop the Create page's draft or write the question-first page's words under the wrong key | fe:clavia/reviewTables/CreateReviewTablePage.tsx "if (stage !== 'ask' \|\| mode !== 'create') return" |

Every claim above about one code line is a quote of that line as it reads on main today.
