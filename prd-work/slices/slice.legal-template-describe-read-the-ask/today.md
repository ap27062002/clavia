---
slice: slice.legal-template-describe-read-the-ask
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer-describe
made_at: 2026-11-30T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-describe
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Today: Describe reads the ask: its kind, its language and its files

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json`:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.describe-read-the-ask | missing-action | legal-template.describe-read-the-ask | see section 4 |

Seeds given to find_touched.py: legal-template.describe-read-the-ask. There is no backend yet: `api/chat.ts` is a canned, in-memory stand-in on the zustand store `data/templateStore.ts`. It reads the ask and file names with word lists, not a model, and the real Describe agent and its automation replace it function for function later.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.describe-read-the-ask.r.a-clear-kind | part-3-templates/legal-template/describe-read-the-ask.md | reads | the slice builds it; the book row stays | t.05 |
| legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types | part-3-templates/legal-template/describe-read-the-ask.md | reads | the slice builds it; the book row stays | t.03, t.04 |
| legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction | part-3-templates/legal-template/describe-read-the-ask.md | reads | the slice builds it; the book row stays | t.06 |
| legal-template.describe-read-the-ask.r.too-little-to-know-the-kind | part-3-templates/legal-template/describe-read-the-ask.md | reads | the slice builds it; the book row stays | t.02 |
| legal-template.describe-read-the-ask.r.not-a-template-ask | part-3-templates/legal-template/describe-read-the-ask.md | reads | the slice builds it; the book row stays | t.01 |
| legal-template.describe-read-the-ask.r.a-specific-deal-drafts-the-template | part-3-templates/legal-template/describe-read-the-ask.md | reads | the slice builds it; the book row stays | t.07 |
| legal-template.describe-read-the-ask.r.a-language-asked-for | part-3-templates/legal-template/describe-read-the-ask.md | reads | the slice builds it; the book row stays | t.08 |
| legal-template.describe-read-the-ask.r.files-only | part-3-templates/legal-template/describe-read-the-ask.md | reads | the slice builds it; the book row stays | t.09 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | the canned Describe flow |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | word readers, question sets, file reader |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | the Describe tests named after proofs |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | An ask that is not for a template (review, summarise, explain…) with no files makes nothing and replies with the book words and an Open New Chat suggestion. | legal-template.describe-read-the-ask.r.not-a-template-ask | fe:clavia/templates/api/chat.ts "This makes templates. For that, start a new chat." | yes |
| t.02 | An ask of fewer than 4 words with no type, no outside kind and no file asks Kind first and drafts nothing. | legal-template.describe-read-the-ask.r.too-little-to-know-the-kind | fe:clavia/templates/api/chat.ts "if (!typed && !d.outside && !d.followed && words.length < 4) {" | yes |
| t.03 | A kind outside the contract types (consulting, PoC, licence…) is never turned into a type; Is that what you mean? is asked first. | legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types | fe:clavia/templates/api/chatLibrary.ts "if (OUTSIDE_KIND.test(words)) return undefined" | yes |
| t.04 | Such a kind is filed under Other and the reply says so. | legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types | fe:clavia/templates/api/chat.ts "aren't one of your contract types, so I filed this under Other" | yes |
| t.05 | A clear kind is set from a fixed list of word patterns, not read by a model. | legal-template.describe-read-the-ask.r.a-clear-kind | fe:clavia/templates/api/chatLibrary.ts "return TYPE_WORDS.find(([re]) => re.test(words))?.[1]" | no |
| t.06 | A type the company keeps, asked for a jurisdiction none of its published templates has, adds a "Read the law of" step; there is no side-by-side comparison of every company template. | legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction | fe:clavia/templates/api/chat.ts "Read the law of ${d.jurisdiction}" | no |
| t.07 | A named counterparty is not written in; the reply says it is left as a field. | legal-template.describe-read-the-ask.r.a-specific-deal-drafts-the-template | fe:clavia/templates/api/chat.ts "is left as a field, since it changes from deal to deal." | yes |
| t.08 | A language named in the ask sets the Language and the name suffix; the wording itself is composed in English. | legal-template.describe-read-the-ask.r.a-language-asked-for | fe:clavia/templates/api/chat.ts "d.language = languageFrom(r.ask) ?? followed?.language ?? 'English'" | no |
| t.09 | Files with no words are allowed; the type is then taken from the followed file. | legal-template.describe-read-the-ask.r.files-only | fe:clavia/templates/api/chat.ts "d.type = typed ?? followed?.type ?? 'other'" | yes |

Proof rows of these rules: proof.describe-a-mutual-nda-from-the-create-page (test in app); proof.describe-files-only-send-is-off-then-the-file-is-the-ask (no test yet); proof.describe-review-this-contract-makes-nothing (test in app); proof.describe-just-contract-asks-kind-first (no test yet); proof.describe-a-consulting-agreement-is-filed-under-other (test in app); proof.describe-an-nda-with-northwind-keeps-the-deal-values-as-fields (no test yet); proof.describe-an-msa-for-germany-compares-ours-and-asks-the-base (no test yet); proof.describe-a-mutual-nda-in-german (no test yet). `bunx vitest run src/clavia/templates/api/chat.test.ts src/clavia/templates/api/chatGaps.test.ts` was run on 2026-11-30 while writing this slice: 2 files, 46 tests passed.

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the run state `Run.d` in api/chat.ts: it holds the basis pick id while the card is open | 0 |
| used-by | grep for the Describe functions in app/src/clavia | 0 |
| history | logActivity / makeDraft in api/chat.ts | 0 |
| timer | grep setTimeout / latency in api/chat.ts: only the canned latency | 0 |
| shared-code | chatLibrary.ts readers are shared with Upload, Extract and Edit with Chat | 0 |
| copy | grep for a second copy of the readers in app/src/clavia | 0 |

### Found
None: the run state is in memory and dies with the chat; nothing stored points at another record here.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.05 | legal-template.describe-read-the-ask.r.a-clear-kind | no fixed list maps words to a type | a fixed regex list (canned stand-in for the agent) | wrong-fact |
| d.02 | t.06 | legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction | compare every company template of the type side by side, read the law, suggest and ask | a "Read the law of" step only; no comparison table, no law-based questions | wrong-fact |
| d.03 | t.08 | legal-template.describe-read-the-ask.r.a-language-asked-for | draft the template in that language | Language is set, wording stays English | wrong-fact |

## 7. Already true?
Answer: part
- the front end is built and its claims agree with the book except t.05, t.06, t.08 (section 6); there is no backend.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | a fixed regex list (canned stand-in for the agent) where the book says no fixed list maps words to a type: owed to the backend or agent task (tasks.md) | no | t.05 |
| o.02 | a "Read the law of" step only; no comparison table, no law-based questions where the book says compare every company template of the type side by side, read the law, suggest and ask: owed to the backend or agent task (tasks.md) | no | t.06 |
| o.03 | Language is set, wording stays English where the book says draft the template in that language: owed to the backend or agent task (tasks.md) | no | t.08 |
