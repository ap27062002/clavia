---
slice: slice.lb-1276-playbook-download-docx
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1276-reader
made_at: 2026-11-29T17:50:00Z
status: draft
slice_kind: bug
---

# Today: a Playbooks row's Download saves an HTML .doc, not a Word .docx

The code was read on origin/main (9f4621e8a), before this slice's change.

## 1. The ask
> The Playbook download gives a `.docx` file, the kind Word makes today. It holds the same sections, clauses, positions and fallbacks as now. Change `app/src/clavia/playbooks/downloadPlaybook.tsx`: build a small `.docx` with `jszip` (`document.xml`, styles for title and section titles) instead of the `HTML` `.doc`. Name it `<playbook>.docx`, and save it as `application/vnd.openxmlformats-officedocument.wordprocessingml.document`.

(Atlas LB-1276, decided by engineering, Harshal Kotti, 2026-11-29; no PM answer is needed. The automated QA run
of 2026-11-28 filed it, case qa.flow.playbooks-list.download-owner-gets-current, whose expected result is
`screen: one .docx file is downloaded`.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version.lb-1276 | rule-differs | obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | builds an HTML string and saves it as `application/msword` under a `.doc` name |
| rule-differs:feat.playbooks-list.step.download.lb-1276 | rule-differs | feat.playbooks-list.step.download | the same HTML `.doc`, not the Word `.docx` the step names |

Seeds given to find_touched.py: obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version, feat.playbooks-list.step.download.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | part-2-playbooks/obj-lb-playbook/00-about.md | changes | seed; the row now says a Word `.docx` (dec.2026-11-29.a-playbook-download-is-a-docx), and today's code saves an HTML `.doc` | t.01, t.03 |
| feat.playbooks-list.step.download | part-2-playbooks/feature-playbooks-list.md | changes | seed; the step now says "download it as a Word `.docx` file", and the file it gets is not one | t.02 |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the thing whose clauses the file holds; nothing about the thing changes | n/a: the thing page is not changed; only how its file is built |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/downloadPlaybook.tsx | n/a | n/a | yes | builds the file: `playbookAsWord` returns an HTML string, `playbookFileName` names it `.doc`, `save` writes the `application/msword` blob |
| fe:clavia/playbooks/playbookListRules.ts | n/a | n/a | yes | `isOwner(row, me)` decides whether the row's Download gives the playbook as it reads now or the version published |
| fe:lib/saveFile.ts | n/a | n/a | yes | `saveBlob` and `safeFileName` save the file under a made-up link; `withExtension` already maps `wordprocessingml` to `.docx` |
| fe:clavia/playbooks/downloadPlaybook.test.ts | n/a | n/a | yes | its own test asserts the `.doc` name and the `<h1>/<h2>/<h3>` body, so it must change with the file |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Download builds an HTML document of the playbook and saves it as a blob of type `application/msword`, whose name ends `.doc`: it is not a Word `.docx`. | obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | fe:clavia/playbooks/downloadPlaybook.tsx "type: 'application/msword'" | no |
| t.02 | The file's name is the playbook's with `.doc` on the end, so the step's "a Word `.docx` file" is not what a person gets. | feat.playbooks-list.step.download | fe:clavia/playbooks/downloadPlaybook.tsx "'Untitled playbook'}.doc`" | no |
| t.03 | Which playbook the file holds is already right: the owner's rows are read as clauses (`mine`), anyone else's from the version published, and when there is nothing to give it says "Couldn't download this playbook. Try again." and saves nothing. | obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | fe:clavia/playbooks/downloadPlaybook.tsx "usePlaybookVersions(mine ? undefined : row.playbook_key)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; the file is made from the playbook already read and stores nothing | 0 |
| used-by | grep app/src for playbookAsWord, playbookFileName and PlaybookDownload: the Playbooks list screen and this file's own test are the only users | 0 |
| history | the Download writes nothing, so it writes no history | 0 |
| timer | nothing here is timed; the file is built on the click | 0 |
| shared-code | saveBlob and safeFileName are shared by every download; this slice changes neither, it changes the bytes handed to them | 0 |
| copy | grep app/src for `application/msword`: the template page's own Download (TemplatePage.tsx) makes the same HTML `.doc`, left as it is — its book row is a template's, not a playbook's | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the file is built in the browser from the playbook already read, and nothing is stored or read back.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | a Word `.docx` file of the playbook (dec.2026-11-29.a-playbook-download-is-a-docx) | an HTML string saved as `application/msword` under a `.doc` name | wrong-fact |

d.01 is a code error. The book row now says the file's kind (dec.2026-11-29.a-playbook-download-is-a-docx,
decided by engineering on 2026-11-29: the row's words become a Word `.docx`), and the code must follow it.

## 7. Already true?
Answer: no
- t.01 and t.02: the file is HTML named `.doc` and typed `application/msword`, not a `.docx`.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
