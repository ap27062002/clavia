---
slice: slice.legal-template-take-a-new-version-from-a-file
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer-upload (Claude Opus 5.5)
made_at: 2026-11-30T01:20:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-upload
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Today: An uploaded file can become a new version of a template already kept

## 1. The ask
Gap rows from prd-work/gaps/gaps.json for this slice:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.take-a-new-version-from-a-file | missing-action | legal-template.take-a-new-version-from-a-file | no backend automation writes legal_template; the front end is built on templates-fe with an in-memory api |

Seeds: legal-template.take-a-new-version-from-a-file.

What has no backend yet: everything this slice writes. `app/src/clavia/templates/api/chat.ts` is an in-memory
stand-in on the zustand store `data/templateStore.ts` (OWNERS.md: "There is no backend."). No automation writes
legal_template, no real file is opened, and the run's state is lost on a reload.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists | part-3-templates/legal-template/take-a-new-version-from-a-file.md | reads | built on templates-fe from this rule | t.01, t.02, t.03 |
| legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended | part-3-templates/legal-template/take-a-new-version-from-a-file.md | reads | built on templates-fe from this rule | t.04 |
| legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft | part-3-templates/legal-template/take-a-new-version-from-a-file.md | reads | built on templates-fe from this rule | t.07 |
| legal-template.take-a-new-version-from-a-file.r.the-permission-check | part-3-templates/legal-template/take-a-new-version-from-a-file.md | reads | built on templates-fe from this rule | t.05, t.06, t.10 |
| legal-template.take-a-new-version-from-a-file.r.an-editors-new-version-goes-into-the-draft | part-3-templates/legal-template/take-a-new-version-from-a-file.md | reads | built on templates-fe from this rule | n/a: no claim, see section 3 |
| legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template | part-3-templates/legal-template/take-a-new-version-from-a-file.md | reads | built on templates-fe from this rule | t.08 |
| legal-template.take-a-new-version-from-a-file.r.the-owner-and-share-list-stay | part-3-templates/legal-template/take-a-new-version-from-a-file.md | reads | built on templates-fe from this rule | t.09 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | groupItems (close match), nextGroupStep (Existing), groupQuestionAnswer, takeVersionInto, takeANewVersionFromAFile |
| fe:clavia/templates/who.ts | n/a | n/a | yes | can(take-a-new-version-from-a-file) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | a kept template is matched by the same type and a close name (wording is not compared) | legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists | fe:clavia/templates/api/chat.ts "const close = kept.find((t) => t.type === g.type && g.type !== 'other' && (sameName(t.name, g.name)" | no |
| t.02 | the Existing question words | legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists | fe:clavia/templates/api/chat.ts "question: `You already keep ${kept.name}. Make a new template, or a new version of ${kept.name}?`" | yes |
| t.03 | working step "Matched <template>, which you keep" | legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists | fe:clavia/templates/api/chat.ts "steps.push(step('template', `Matched ${kept.name}, which you keep`))" | yes |
| t.04 | A new version is Recommended for a blank template in Upload; otherwise A new template | legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended | fe:clavia/templates/api/chat.ts "const blank = g.items.every((i) => i.shape === 'blank') && flow === 'upload'" | yes |
| t.05 | the permission check on the card: owner, Legal Admin or Editor | legal-template.take-a-new-version-from-a-file.r.the-permission-check | fe:clavia/templates/api/chat.ts "if (!mayChangeRole(kept, viewerNow().person)) {" | yes |
| t.06 | the permission card words, with Make a new template and Stop here | legal-template.take-a-new-version-from-a-file.r.the-permission-check | fe:clavia/templates/api/chat.ts "question: `You can't edit ${kept.name}. Ask ${personName(store(), kept.owner)} to add you as an Editor, or make this a new template instead.`" | yes |
| t.07 | a new version replaces the kept template's draft wording and fields and saves a version made by Clavia | legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft | fe:clavia/templates/api/chat.ts "return saveClaviaVersion(keptId)" | yes |
| t.08 | Stop here makes nothing for that template and goes on | legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template | fe:clavia/templates/api/chat.ts "return nextGroupStep(r, flow, [], [`Nothing was made for ${g.name}.`])" | yes |
| t.09 | only blocks and fields change; owner, share list and chat stay | legal-template.take-a-new-version-from-a-file.r.the-owner-and-share-list-stay | fe:clavia/templates/api/chat.ts "/** A new version goes into the kept template's draft, saved as a version made by Clavia; owner, share and conversation stay. */" | yes |
| t.10 | the same action as a direct api call, with the same refusals | legal-template.take-a-new-version-from-a-file.r.the-permission-check | fe:clavia/templates/api/chat.ts "export async function takeANewVersionFromAFile(id: string, file: ChatFile, opts: { replaceUnpublished?: boolean } = {})" | yes |

Unit tests run on 2026-11-30 (`bunx vitest run src/clavia/templates/api/chat.test.ts -t Upload`: 8 passed).
Tests named after this slice's proofs: proof.upload-no-edit-right-and-stop-here, proof.upload-a-commenter-cannot-put-in-a-new-version, proof.upload-four-files-builds-and-replies.

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep for template ids kept inside other stored data in api/chat.ts (Run.made, chatId) | 0 |
| used-by | grep startUploading / takeANewVersionFromAFile callers in app/src | 0 |
| history | logActivity calls in api/chat.ts makeDraft / saveClaviaVersion | 0 |
| timer | grep setTimeout in api/chat.ts | 0 |
| shared-code | readFile, groupItems, buildGroups are shared with Extract | 0 |
| copy | n/a: Upload copies nothing from another template | 0 |

### Found
None: the in-memory api keeps no hidden id links for this slice; the shared Upload/Extract code is named in section 3.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists | the same contract type and a close name or wording | the same type and a close name only; wording is never compared | wrong-fact |

## 7. Already true?
Answer: part
- The screens, cards and words are built on templates-fe against the in-memory api (t.01, t.02, t.03, t.04, t.05, t.06, t.07, t.08, t.09, t.10).
- Nothing is stored by a backend, and the rows in section 6 differ from the book.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The backend automation that replaces the in-memory api for this slice is not built. | yes (stored data shape) | t.01, t.02, t.03 |
| o.02 | the same type and a close name only; wording is never compared (book: the same contract type and a close name or wording) | no | t.01 |
