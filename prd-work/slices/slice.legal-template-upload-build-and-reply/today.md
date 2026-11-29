---
slice: slice.legal-template-upload-build-and-reply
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

# Today: Upload builds each template as a Draft and replies with what to check

## 1. The ask
Gap rows from prd-work/gaps/gaps.json for this slice:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.upload-build-and-reply | missing-action | legal-template.upload-build-and-reply | no backend automation writes legal_template; the front end is built on templates-fe with an in-memory api |

Seeds: legal-template.upload-build-and-reply.

What has no backend yet: everything this slice writes. `app/src/clavia/templates/api/chat.ts` is an in-memory
stand-in on the zustand store `data/templateStore.ts` (OWNERS.md: "There is no backend."). No automation writes
legal_template, no real file is opened, and the run's state is lost on a reload.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.upload-build-and-reply.r.the-building-steps | part-3-templates/legal-template/upload-build-and-reply.md | reads | built on templates-fe from this rule | t.01, t.02, t.03 |
| legal-template.upload-build-and-reply.r.makes-one-draft-per-template | part-3-templates/legal-template/upload-build-and-reply.md | reads | built on templates-fe from this rule | t.04, t.05 |
| legal-template.upload-build-and-reply.r.things-to-look-at | part-3-templates/legal-template/upload-build-and-reply.md | reads | built on templates-fe from this rule | t.06 |
| legal-template.upload-build-and-reply.r.the-reply-of-upload | part-3-templates/legal-template/upload-build-and-reply.md | reads | built on templates-fe from this rule | t.07, t.08 |
| legal-template.upload-build-and-reply.r.nothing-usable-makes-nothing | part-3-templates/legal-template/upload-build-and-reply.md | reads | built on templates-fe from this rule | t.09 |
| legal-template.upload-build-and-reply.r.the-person-owns-each-template-and-no-one-else-is-added | part-3-templates/legal-template/upload-build-and-reply.md | reads | built on templates-fe from this rule | t.10, t.11 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | buildGroups, makeDraft, noneUsable, answerTemplateCard |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | one building step per new template, "Made <name> · N fields" | legal-template.upload-build-and-reply.r.the-building-steps | fe:clavia/templates/api/chat.ts "flow === 'upload' ? `Made ${t.name}`" | yes |
| t.02 | the building step of a file that went into a kept template's draft | legal-template.upload-build-and-reply.r.the-building-steps | fe:clavia/templates/api/chat.ts "`Saved a new version of ${need(g.keptId).name} in its draft`" | yes |
| t.03 | a card answered twice is refused, so a lost answer sent again makes no second template | legal-template.upload-build-and-reply.r.the-building-steps | fe:clavia/templates/api/chat.ts "throw new TemplateError('already-settled', 'That card was already answered.'" | yes |
| t.04 | each new template is a Draft at v1 made by Clavia | legal-template.upload-build-and-reply.r.makes-one-draft-per-template | fe:clavia/templates/api/chat.ts "t.versions = [{ number: 1, madeBy: 'clavia'" | yes |
| t.05 | every template Clavia makes gets square brackets, whatever style the file used | legal-template.upload-build-and-reply.r.makes-one-draft-per-template | fe:clavia/templates/api/chat.ts "placeholderStyle: 'square'," | no |
| t.06 | Things to look at is one fixed canned line, the same for every upload | legal-template.upload-build-and-reply.r.things-to-look-at | fe:clavia/templates/api/chat.ts "'**Things to look at:** No clause on sub-processors" | no |
| t.07 | the reply says what was made | legal-template.upload-build-and-reply.r.the-reply-of-upload | fe:clavia/templates/api/chat.ts "made.length === 1 ? `Made ${names[0]} as a draft.` : `Made ${made.length} templates as drafts.`" | yes |
| t.08 | the reply ends as Upload's reply ends | legal-template.upload-build-and-reply.r.the-reply-of-upload | fe:clavia/templates/api/chat.ts "lines.push('Tell me what to change, and publish it when it reads right.')" | yes |
| t.09 | every file left out: nothing is made | legal-template.upload-build-and-reply.r.nothing-usable-makes-nothing | fe:clavia/templates/api/chat.ts "'None of the files could be used:'" | yes |
| t.10 | the uploader owns each template made | legal-template.upload-build-and-reply.r.the-person-owns-each-template-and-no-one-else-is-added | fe:clavia/templates/api/chat.ts "owner: me," | yes |
| t.11 | the share list is copied from the chat, which is empty for an Upload chat | legal-template.upload-build-and-reply.r.the-person-owns-each-template-and-no-one-else-is-added | fe:clavia/templates/api/chat.ts "sharedWith: r.chatShare.filter((s) => s.userId !== me)" | yes |

Unit tests run on 2026-11-30 (`bunx vitest run src/clavia/templates/api/chat.test.ts -t Upload`: 8 passed).
Tests named after this slice's proofs: proof.upload-four-files-builds-and-replies, proof.upload-files-that-cannot-be-used-make-nothing.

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
| d.01 | t.05 | legal-template.upload-build-and-reply.r.makes-one-draft-per-template | the placeholder style is set from the file (the style it already uses for its blanks) | always square brackets | wrong-fact |
| d.02 | t.06 | legal-template.upload-build-and-reply.r.things-to-look-at | what the check found against market samples and the law of the template's jurisdiction | one fixed canned line about sub-processors and notices, for every upload | wrong-fact |

## 7. Already true?
Answer: part
- The screens, cards and words are built on templates-fe against the in-memory api (t.01, t.02, t.03, t.04, t.05, t.06, t.07, t.08, t.09, t.10, t.11).
- Nothing is stored by a backend, and the rows in section 6 differ from the book.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The backend automation that replaces the in-memory api for this slice is not built. | yes (stored data shape) | t.01, t.02, t.03 |
| o.02 | always square brackets (book: the placeholder style is set from the file (the style it already uses for its blanks)) | no | t.05 |
| o.03 | one fixed canned line about sub-processors and notices, for every upload (book: what the check found against market samples and the law of the template's jurisdiction) | no | t.06 |
