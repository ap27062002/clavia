---
slice: slice.legal-template-start-uploading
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

# Today: A Legal user uploads existing templates and keeps them as they are

## 1. The ask
Gap rows from prd-work/gaps/gaps.json for this slice:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.start-uploading | missing-action | legal-template.start-uploading | no backend automation writes legal_template; the front end is built on templates-fe with an in-memory api |

Seeds: legal-template.start-uploading.

What has no backend yet: everything this slice writes. `app/src/clavia/templates/api/chat.ts` is an in-memory
stand-in on the zustand store `data/templateStore.ts` (OWNERS.md: "There is no backend."). No automation writes
legal_template, no real file is opened, and the run's state is lost on a reload.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.start-uploading.r.who-may | part-3-templates/legal-template/start-uploading.md | reads | built on templates-fe from this rule | t.01, t.02, t.03 |
| legal-template.start-uploading.r.only-pdf-doc-docx | part-3-templates/legal-template/start-uploading.md | reads | built on templates-fe from this rule | t.04, t.05, t.06 |
| legal-template.start-uploading.r.a-renamed-file-names-its-template | part-3-templates/legal-template/start-uploading.md | reads | built on templates-fe from this rule | t.07, t.08 |
| legal-template.start-uploading.r.the-context-is-the-first-message | part-3-templates/legal-template/start-uploading.md | reads | built on templates-fe from this rule | t.09 |
| legal-template.start-uploading.r.upload-opens-a-chat | part-3-templates/legal-template/start-uploading.md | reads | built on templates-fe from this rule | t.10, t.11, t.12 |
| legal-template.start-uploading.r.runs-four-steps-and-asks-nothing-about-content | part-3-templates/legal-template/start-uploading.md | reads | built on templates-fe from this rule | n/a: no claim, see section 3 |
| legal-template.start-uploading.r.the-file-is-kept-as-it-is | part-3-templates/legal-template/start-uploading.md | reads | built on templates-fe from this rule | t.18 |
| legal-template.start-uploading.r.case-existing-template-file | part-3-templates/legal-template/start-uploading.md | reads | built on templates-fe from this rule | n/a: no claim, see section 3 |
| legal-template.start-uploading.r.the-working-steps-of-upload | part-3-templates/legal-template/start-uploading.md | reads | built on templates-fe from this rule | t.13, t.14, t.15, t.16, t.17 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | startUploading, readFilesSteps |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | fileKindOf, checkChatFiles, readFile |
| fe:clavia/templates/chat/UploadTemplatesDialog.tsx | n/a | n/a | yes | Upload Templates dialog → new chat |
| fe:clavia/templates/chat/FileDialog.tsx | n/a | n/a | yes | the shared file dialog: Rename, Remove, Context, Upload N Files |
| fe:clavia/templates/who.ts | n/a | n/a | yes | can(describe) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | who.ts lets only a Legal person describe, upload or extract, and take a new version from a file | legal-template.start-uploading.r.who-may | fe:clavia/templates/who.ts "action === 'describe' || action === 'take-a-new-version-from-a-file') return isLegal(p)" | yes |
| t.02 | the dialog refuses a non-Legal person on Upload and opens nothing | legal-template.start-uploading.r.who-may | fe:clavia/templates/chat/UploadTemplatesDialog.tsx "if (!can('describe', undefined, viewerNow())) return void toast('You do not have permission to do this.')" | yes |
| t.03 | startUploading and every card answer check the same right in the in-memory api | legal-template.start-uploading.r.who-may | fe:clavia/templates/api/chat.ts "allow('describe')" | yes |
| t.04 | only PDF, DOC and DOCX are taken | legal-template.start-uploading.r.only-pdf-doc-docx | fe:clavia/templates/api/chatLibrary.ts "return ext === 'pdf' || ext === 'doc' || ext === 'docx' ? ext : undefined" | yes |
| t.05 | a wrong type is refused with the Repository words | legal-template.start-uploading.r.only-pdf-doc-docx | fe:clavia/templates/api/chatLibrary.ts "'Only PDF, DOC or DOCX files can be added'" | yes |
| t.06 | a second file of the same name is refused | legal-template.start-uploading.r.only-pdf-doc-docx | fe:clavia/templates/api/chatLibrary.ts "'That file is already here'" | yes |
| t.07 | Rename in the dialog keeps the new name on the file as its label | legal-template.start-uploading.r.a-renamed-file-names-its-template | fe:clavia/templates/chat/FileDialog.tsx "onRename={(label) => setFiles((all) => all.map((x, j) => (j === i ? { ...x, label } : x)))}" | yes |
| t.08 | the template name is read from the label when the file was renamed | legal-template.start-uploading.r.a-renamed-file-names-its-template | fe:clavia/templates/api/chatLibrary.ts "const base = (file.label ?? file.name).replace(/\.[a-z0-9]+$/i, '')" | yes |
| t.09 | the first chat message is the Context note, else "Turn this into a template." / "Turn these N documents into templates." | legal-template.start-uploading.r.the-context-is-the-first-message | fe:clavia/templates/chat/UploadTemplatesDialog.tsx "const text = note || (picked.length === 1 ? 'Turn this into a template.'" | yes |
| t.10 | Upload closes the dialog and opens the new chat | legal-template.start-uploading.r.upload-opens-a-chat | fe:clavia/templates/chat/UploadTemplatesDialog.tsx "navigate(`/chat/${id}`)" | yes |
| t.11 | the button reads Upload or Upload N Files | legal-template.start-uploading.r.upload-opens-a-chat | fe:clavia/templates/chat/FileDialog.tsx "const go = up ? (n > 1 ? `Upload ${n} Files` : 'Upload') : 'Continue in Chat'" | yes |
| t.12 | an Upload with no file is refused | legal-template.start-uploading.r.upload-opens-a-chat | fe:clavia/templates/api/chat.ts "if (!files.length) throw new TemplateError('empty', 'Add a file first.'" | yes |
| t.13 | working step "Read your note" when there is a note | legal-template.start-uploading.r.the-working-steps-of-upload | fe:clavia/templates/api/chat.ts "if (r.note) steps.push(step('think', 'Read your note'))" | yes |
| t.14 | working step "Read N documents" with one row per file | legal-template.start-uploading.r.the-working-steps-of-upload | fe:clavia/templates/api/chat.ts "steps.push(step('read', `Read ${items.length} documents`" | yes |
| t.15 | working step "Grouped them into K templates" | legal-template.start-uploading.r.the-working-steps-of-upload | fe:clavia/templates/api/chat.ts "steps.push(step('think', `Grouped them into ${plural(r.groups.length, 'template')}`))" | yes |
| t.16 | working step "Found blanks · N already marked · M more suggested" | legal-template.start-uploading.r.the-working-steps-of-upload | fe:clavia/templates/api/chat.ts "steps.push(step('edit', 'Found blanks'" | yes |
| t.17 | working step "Matched <template>, which you keep" | legal-template.start-uploading.r.the-working-steps-of-upload | fe:clavia/templates/api/chat.ts "steps.push(step('template', `Matched ${kept.name}, which you keep`))" | yes |
| t.18 | the built wording comes from the made-up library for the contract type, not from the file (no file is really read) | legal-template.start-uploading.r.the-file-is-kept-as-it-is | fe:clavia/templates/api/chat.ts "const c = compose(g.type, written)" | no |

Unit tests run on 2026-11-30 (`bunx vitest run src/clavia/templates/api/chat.test.ts -t Upload`: 8 passed).
Tests named after this slice's proofs: proof.upload-four-files-opens-a-chat-and-reads, proof.upload-a-non-legal-person-cannot-start-upload.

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
| d.01 | t.18 | legal-template.start-uploading.r.the-file-is-kept-as-it-is | keep the file's own wording, language, jurisdiction, numbering and schedules | builds from the made-up library wording for the type; no file is read (in-memory backend) | wrong-fact |

## 7. Already true?
Answer: part
- The screens, cards and words are built on templates-fe against the in-memory api (t.01, t.02, t.03, t.04, t.05, t.06, t.07, t.08, t.09, t.10, t.11, t.12, t.13, t.14, t.15, t.16, t.17, t.18).
- Nothing is stored by a backend, and the rows in section 6 differ from the book.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The backend automation that replaces the in-memory api for this slice is not built. | yes (stored data shape) | t.01, t.02, t.03 |
| o.02 | builds from the made-up library wording for the type; no file is read (in-memory backend) (book: keep the file's own wording, language, jurisdiction, numbering and schedules) | no | t.18 |
