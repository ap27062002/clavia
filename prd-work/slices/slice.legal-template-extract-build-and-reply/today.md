---
slice: slice.legal-template-extract-build-and-reply
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer agent (Opus 5.5, templates-next-step)
made_at: 2026-11-30T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-extract
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Today: Extract builds the templates and replies

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.extract-build-and-reply | missing-action | legal-template.extract-build-and-reply | (gap row, written before the build) no template built from signed contracts |

Seeds given to find_touched.py: legal-template.extract-build-and-reply.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.extract-build-and-reply.r.the-building-step | part-3-templates/legal-template/extract-build-and-reply.md | reads | the step per template, a lost answer | t.01, t.02 |
| legal-template.extract-build-and-reply.r.how-extract-names-a-template | same | reads | the name | t.03 |
| legal-template.extract-build-and-reply.r.wording-per-clause-and-what-is-removed | same | reads | the wording | t.04 |
| legal-template.extract-build-and-reply.r.makes-one-draft-per-group | same | reads | what is stored, the activity line | t.05, t.06 |
| legal-template.extract-build-and-reply.r.the-reply-of-extract | same | reads | the reply | t.07, t.08, t.09 |
| legal-template.extract-build-and-reply.r.one-contract-has-no-differed-part | same | reads | one contract | t.10 |
| legal-template.extract-build-and-reply.r.the-person-owns-what-extract-builds | same | reads | owner, share list | t.11 |
| legal-template.extract-build-and-reply~legal-template.l.owner | same | reads | ripple: owner kept | t.11 |
| legal-template.extract-build-and-reply~legal-template.l.conversation | same | reads | ripple: the chat is the conversation | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | buildGroups, makeDraft, answerTemplateCard |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes (skimmed) | compose: the canned wording |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | proof.extract-msas-skip-builds-what-most-agreed |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | One step per template: "Built <name> from N contracts · M fields". | legal-template.extract-build-and-reply.r.the-building-step | fe:clavia/templates/api/chat.ts "`Built ${t.name} from ${plural(g.items.length, 'contract')}`" | yes |
| t.02 | A card answered a second time is refused, so a repeated answer builds nothing twice. | legal-template.extract-build-and-reply.r.the-building-step | fe:clavia/templates/api/chat.ts "throw new TemplateError('already-settled', 'That card was already answered.'" | yes |
| t.03 | The name is the contract type, with the jurisdiction or language added when two templates of one type would clash; a taken name gets a number (freeName). The other party's role as a name is not modelled. | legal-template.extract-build-and-reply.r.how-extract-names-a-template | fe:clavia/templates/api/chat.ts "const base = flow === 'upload' ? g.items[0]!.title : g.type === 'other' ? cap(g.items[0]!.kindLabel) : typeLabel(g.type)" | yes |
| t.04 | The wording is the type's canned standard text with the kept blanks filled; it is not taken clause by clause from the contracts, and nothing is removed because nothing is read. | legal-template.extract-build-and-reply.r.wording-per-clause-and-what-is-removed | fe:clavia/templates/api/chat.ts "const c = compose(g.type, written)" | no |
| t.05 | Each template is stored as a Draft at v1, placeholder style square brackets, this chat as its conversation, owner the person, activity "created" with "built" and "N signed contracts". | legal-template.extract-build-and-reply.r.makes-one-draft-per-group | fe:clavia/templates/api/chat.ts "from: flow === 'extract' ? plural(g.items.length, 'signed contract') : g.items[0]!.file.name," | yes |
| t.06 | A second Activity line, "clavia-saved-a-version" v1, is written next to the created line; the rule names one line each. | legal-template.extract-build-and-reply.r.makes-one-draft-per-group | fe:clavia/templates/api/chat.ts "logActivity(t.id, 'clavia-saved-a-version', { who: 'clavia', version: 1, aboutUserId: me })" | no |
| t.07 | The reply starts "Built <name> as a draft." or "Built N templates as drafts.", then the differences per template with counts and who differed, then "Left out: ..." when any. | legal-template.extract-build-and-reply.r.the-reply-of-extract | fe:clavia/templates/api/chat.ts "lines.push(made.length === 1 ? `Built ${names[0]} as a draft.`" | yes |
| t.08 | The reply ends "Certificate pages, signature images and envelope ids were removed." and "It is a draft. Tell me what to change, and publish it when it reads right.", not "Open it beside this chat to check it, or ask me to change it.". No tie line is ever written. | legal-template.extract-build-and-reply.r.the-reply-of-extract | fe:clavia/templates/api/chat.ts "lines.push('Certificate pages, signature images and envelope ids were removed.')" | no |
| t.09 | When a note settled the wording ("Keep the most recent wording"), the question is skipped but no rule is stored, so the reply says "I kept what most of them agreed". | legal-template.extract-build-and-reply.r.the-reply-of-extract | fe:clavia/templates/api/chat.ts "const how = g.wording && g.wording !== 'What most of them agreed' ? g.wording.toLowerCase() : 'what most of them agreed'" | no |
| t.10 | A template built from one contract has no "differed" part in the reply. | legal-template.extract-build-and-reply.r.one-contract-has-no-differed-part | fe:clavia/templates/api/chat.ts "if (g.into === 'stop' || g.items.length < 2) continue" | yes |
| t.11 | The person who pressed Continue in Chat owns each template; the share list is empty (the Extract chat is never shared at start). | legal-template.extract-build-and-reply.r.the-person-owns-what-extract-builds | fe:clavia/templates/api/chat.ts "sharedWith: r.chatShare.filter((s) => s.userId !== me)" | yes |
| t.12 | Nothing is stored on a server: templates go to the zustand store. | none | fe:clavia/templates/OWNERS.md "There is no backend." | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | chatId on the template | 1 |
| used-by | templatesOfChat, waitingCardOf | 0 |
| history | logActivity in makeDraft | 2 |
| timer | none | 0 |
| shared-code | buildGroups and makeDraft shared with Upload and Describe | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-template | the Extract chat | `chatId` | the conversation link if the chat is deleted | legal-template.extract-build-and-reply~legal-template.l.conversation | fe:clavia/templates/api/chat.ts "chatId: r.chatId," |
| h.02 | history | legal-template | activity | `created` with `from` | none in this slice | legal-template.extract-build-and-reply.r.makes-one-draft-per-group | fe:clavia/templates/api/chat.ts "logActivity(t.id, 'created', { detail: how, ...(p.from ? { from: p.from } : {}) })" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | legal-template.extract-build-and-reply.r.wording-per-clause-and-what-is-removed | each clause by the chosen rule from the contracts | canned standard wording | wrong-fact |
| d.02 | t.06 | legal-template.extract-build-and-reply.r.makes-one-draft-per-group | one Activity line each | two lines (created and clavia-saved-a-version) | wrong-fact |
| d.03 | t.08 | legal-template.extract-build-and-reply.r.the-reply-of-extract | ends "Open it beside this chat to check it, or ask me to change it."; a tie line when a tie went to the newest | other closing words, an extra removed-pages line, no tie line | wrong-fact |
| d.04 | t.09 | legal-template.extract-build-and-reply.r.the-reply-of-extract | the reply names the rule the note chose | says "what most of them agreed" whatever the note said | wrong-fact |
| d.05 | t.12 | none | stored by the platform | in-memory only | missing-in-book |

## 7. Already true?
Answer: part
- Built: the building step, no double build, the name, the Draft with its owner, style, conversation and created line, the reply's head and the one-contract case (t.01 to t.03, t.05, t.07, t.10, t.11). Different: t.04, t.06, t.08, t.09.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Fix the reply: the book's closing words, a tie line, and the rule the note chose. | no | t.08, t.09 |
| o.02 | Is the second Activity line (clavia-saved-a-version) wanted on a template Clavia builds, or only the created line? | no | t.06 |
| o.03 | The real automation stores the Draft and the agent writes the wording clause by clause. | yes: stored data shape (legal_template); already decided in the book | t.04, t.12 |
