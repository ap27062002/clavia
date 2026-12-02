---
id: proof-review.template-upload.round-1
kind: proof-review
slice: feat.template-upload
feature: feat.template-upload
for_slice: slice.legal-template-list
reviewed_by: proof-reviewer-tpl-batch-a-r1
round: 1
status: done
---

# Proof review: feat.template-upload, round 1

Scope: the rows `feature_proofs.py agree prd --feature feat.template-upload --slice prd-work/slices/slice.legal-template-list` asks a section 2 row for (`rows_of_feature` with the slice's ids from `prove.slice_ids`, run by this reviewer): 1 row, `draft`. The slice asks rows for 2 rules: legal-template.upload.r.makes-one-draft-per-template and legal-template.upload.r.the-person-owns-each-template-and-no-one-else-is-added. Upload is built by its own slice. The long-content row proof.tpl-make-dialogs-and-share-long-names-stay-inside-at-two-widths is outside this slice's agree set (its rules are not the slice's), but the states rows of screen.upload-templates-dialog and screen.create-template-page name it, so it gets a line too. States: screen.upload-templates-dialog names the upload row for normal, empty ('Drop your templates here', Upload off) and error (notes.txt refused), n/a for deleted-item with a real reason (it reads no record), and the long-content row; all hold.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 1 |
| findings, not blocking | 3 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | one template for both files; each template its own chat; the rename lost; a key dropped in the fast-typed Name; placeholder style not read from the file; someone added to a share list; both templates stored with empty wording and no version row v1 | two files in one Upload must make exactly 2 rows with the same conversation, the Upload chat. msa.docx's blanks are in square brackets, so 'placeholder style square brackets' is read from the file. The 74-character Name is typed without a pause and read whole after a reload. 0 rows start with <tag> before. Each share list must hold only actor.lawyer. MSA must hold the field Customer. But NDA's fields, either template's wording and the v1 version rows are not read (pr1.01) | yes: two template rows with empty wording, no version rows, and NDA with no fields pass | fix |
| proof.tpl-make-dialogs-and-share-long-names-stay-inside-at-two-widths | a chip or file row cut with no hover; a button cut at 390 px; the Share list spills out of its dialog; the owner not first | 14 files of 120 characters, a 600-character ask and twelve 60-character names, read at 1280 px and 390 px and measured in the browser, more than fit, so the lists must scroll inside. But it counts on twelve test users already on the tenant, made once by the tenant admin, and its 'needs twelve more test users' is not the 'needs a second test user' words dev-loop's test reads (pr1.03) | no for the layout, if it can run | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | weak-expected | the rule saves each template 'with ... its wording and fields', at v1; the row reads MSA's field only, and no wording or legal-template-version row of either, so two template rows with empty wording and no version rows pass | add stored: each template's wording is not empty and holds its file's clause 4 '4. Term. This agreement lasts 30 days.'; the NDA's fields are Party A and Party B; each has exactly 1 legal-template-version row, number 1, made by actor.lawyer, whose wording equals its draft's; fail if: a wording is empty or a v1 version row is missing | yes |
| pr1.02 | proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | weak-expected | type, language and jurisdiction 'set from the file' are not read | add stored: MSA's type MSA, NDA's type NDA, language English for both | no |
| pr1.03 | proof.tpl-make-dialogs-and-share-long-names-stay-inside-at-two-widths | not-runnable | the setup counts on twelve users already on the tenant ('made once by the tenant admin for tests') and says 'needs twelve more test users', not the 'needs a second test user' words, so dev-loop's test may try it on a shared tenant with one user. Not blocking here: the row is outside this slice's agree set; it blocks when its own feature agrees it | write 'needs a second test user' and name the twelve as test users the run's tenant setup provides, or make the long names with fewer people and more rows | no |
| pr1.04 | every row | not-runnable | the setup picks Edit in Clavia in Settings › Templates as actor.legal-admin when it is not picked, a second role, with no 'needs a second test user'; earlier reviews accepted these words (feat.templates-library, pr3.72) | say 'needs a second test user (actor.legal-admin) when the mode is not Edit in Clavia', or stop the run as blocked when M0 is not Edit in Clavia | no |
