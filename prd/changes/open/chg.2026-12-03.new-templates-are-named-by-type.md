---
id: chg.2026-12-03.new-templates-are-named-by-type
kind: change
title: A new template is named by its type and the word Template, with a number when the name is taken
status: open
---

# A new template is named by its type and the word Template, with a number when the name is taken

## 1. Why
Vinay Khatri decided on 2026-12-03, on Atlas LB-2139 (prd-work/pm/request-2026-12-03-templates-named-by-type.md),
answering "2" (change the book) to the factory's question there, that a new template is named by its agreement type and
the word Template ("Mutual NDA Template"), with a number when the name is taken ("Mutual NDA Template (2)"), the same in
Describe, Upload and Extract, and that the book changes where it disagrees. Carried by
dec.2026-12-03.new-templates-are-named-by-type.

The ticket's "Make another the same way: it is named Mutual NDA Template (2)" counts a Draft's name as taken, so
conv.template-drafting.r.what-counts-as-a-taken-name now counts every template not being deleted, of any status, as
the server's `uniqueName` already does; it supersedes Hitansh Chandra's answer of 2026-11-27 ("only published
templates"). The Publish check (legal-template.c.name-is-free) is unchanged. A template filed under Other keeps its
flow's name, which the ticket does not say; the PM team confirms both in the review.

Proofs: these agreed rows prove a rule whose sentence changed or expect a name the rule no longer gives, so their
agreed hash goes stale (P24) and write-proofs re-reads them. Each expects a name cut from the description or the file,
"MSA (Germany)", "One-way NDA (they disclose)", "Master Services Agreement", or two same-named Drafts with no number,
or reads only Published names (P0) to work out the number: proof.describe-a-mutual-nda-from-the-create-page,
proof.describe-a-name-a-published-template-has-gets-a-number, proof.describe-an-msa-for-germany-compares-ours-and-asks-the-base,
proof.describe-points-the-ask-already-answers-are-not-asked, proof.describe-two-people-describe-a-mutual-nda-at-once,
proof.describe-who-shares-must-be-answered-and-makes-a-one-way-nda, proof.extract-lost-connection-while-building-makes-one,
proof.extract-msas-checks-and-grouping-card, proof.extract-msas-draft-read-back, proof.extract-msas-plan-and-wording-card,
proof.extract-msas-skip-builds-what-most-agreed, proof.extract-msas-use-it-anyway-and-said-so,
proof.extract-one-signed-contract-acme, proof.extract-renamed-file-and-taken-name, proof.extract-two-laws-two-templates,
proof.journey-ben-extracts-an-msa, proof.tpl-describe-asked-in-new-chat-through-a-lost-connection-makes-one-template,
proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat, proof.upload-a-renamed-single-file-names-its-template,
proof.upload-a-signed-copy-of-a-kept-template-recommends-a-new-one, proof.upload-two-people-upload-the-same-name-at-once.
A test user cannot list a template they may not open, so a row that works out the number from the Templates list
must make its own names unique (a run tag) or report blocked. They were not rewritten here: proofs are written from
the book by an agent that does not build it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| conv.template-drafting.r.how-the-name-is-set | changed | conventions/template-drafting.md | the type's short name and "Template", nothing else, every flow; Other keeps its flow's name; why: request |
| conv.template-drafting.r.a-taken-name-gets-a-number | changed | conventions/template-drafting.md | "Mutual NDA Template (2)", then (3); why: request |
| conv.template-drafting.r.what-counts-as-a-taken-name | changed | conventions/template-drafting.md | every template not being deleted, any status, seen or not; Publish unchanged; why: request |
| q.legal-template-what-counts-as-a-taken-name | changed | conventions/template-drafting.md | its answer notes it was superseded; why: request |
| conv.template-drafting.x.details-set-in-three-flows | changed | conventions/template-drafting.md | Mutual NDA Template; the Other ones keep their names; why: request |
| conv.template-drafting.x.a-second-mutual-nda-from-clavia | changed | conventions/template-drafting.md | a Draft's and an Archived template's names are taken; why: request |
| conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany | changed | conventions/template-drafting.md | "Your MSA Template is ready"; why: request |
| legal-template.describe-name-and-use-files.r.the-name-from-the-description | changed | part-3-templates/legal-template/describe-name-and-use-files.md | the type and "Template"; only Other is cut from the description; no country added; why: request |
| legal-template.describe-name-and-use-files.r.one-way-nda-names | changed | part-3-templates/legal-template/describe-name-and-use-files.md | both are One-way NDA Template; why: request |
| legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once | changed | part-3-templates/legal-template/describe-name-and-use-files.md | the second saved gets (2); at the same moment both may share it; why: request |
| legal-template.upload-group-and-name.r.how-upload-names-a-template | changed | part-3-templates/legal-template/upload-group-and-name.md | the type and "Template", each template by its own type; Other from the file; why: request |
| legal-template.upload-group-and-name.r.the-note-is-followed-where-it-can-be | changed | part-3-templates/legal-template/upload-group-and-name.md | a note's names apply only to Other templates; why: request |
| legal-template.upload-group-and-name.x.reseller-agreement-standard-terms-v3 | changed | part-3-templates/legal-template/upload-group-and-name.md | filed under Other, so named from the file; why: request |
| legal-template.upload-group-and-name.x.two-people-upload-the-same-msa | changed | part-3-templates/legal-template/upload-group-and-name.md | MSA Template, the second (2); why: request |
| legal-template.upload-group-and-name.x.two-msa-files-make-two-msa-templates | added | part-3-templates/legal-template/upload-group-and-name.md | two MSAs and a DPA in one Upload: MSA Template, MSA Template (2), DPA Template; why: request |
| legal-template.start-uploading.r.a-renamed-file-names-its-template | changed | part-3-templates/legal-template/start-uploading.md | a rename names only a template filed under Other; why: request |
| legal-template.start-uploading.x.a-renamed-file | changed | part-3-templates/legal-template/start-uploading.md | the MSA is MSA Template, the Other one takes the new name; why: request |
| legal-template.extract-build-and-reply.r.how-extract-names-a-template | changed | part-3-templates/legal-template/extract-build-and-reply.md | the type and "Template", no role or law; Other by the kind read; why: request |
| legal-template.extract-build-and-reply.x.two-msas-two-laws | changed | part-3-templates/legal-template/extract-build-and-reply.md | MSA Template and MSA Template (2); why: request |
| legal-template.extract-check-the-contracts.x.four-msas | changed | part-3-templates/legal-template/extract-check-the-contracts.md | MSA Template throughout; why: request |
| legal-template.start-extracting.x.a-renamed-contract | changed | part-3-templates/legal-template/start-extracting.md | MSA Template, not the typed name; why: request |
| legal-template.start-describing (two examples) | changed | part-3-templates/legal-template/start-describing.md | Mutual NDA Template; why: request |
| legal-template.x.graces-nda-starts-at-v1 | changed | part-3-templates/legal-template/00-about.md | Mutual NDA Template; why: request |
| legal-template-version (an example's given) | changed | part-3-templates/legal-template-version/00-about.md | Clavia drafts "Mutual NDA Template"; why: request |
| legal-template.describe-read-the-ask.x.an-msa-for-germany | changed | part-3-templates/legal-template/describe-read-the-ask.md | MSA Template, no country; why: request |
| legal-template.describe-use-the-question-sets.x.questions-mutual-nda | changed | part-3-templates/legal-template/describe-use-the-question-sets.md | both One-way NDAs are One-way NDA Template; why: request |
| legal-template.start-reworking-with-chat.x.a-german-msa-in-the-same-chat | changed | part-3-templates/legal-template/start-reworking-with-chat.md | MSA Template; why: request |
| legal-template.take-a-new-version-from-a-file.x.ben-describes-a-mutual-nda-he-cannot-edit | changed | part-3-templates/legal-template/take-a-new-version-from-a-file.md | Mutual NDA Template (2); why: request |
| legal-template.start-describing.t.taken-name | changed | part-3-templates/legal-template/start-describing.md | a name another template of any status has takes a number; why: request |
| legal-template.start-extracting.t.taken-name | changed | part-3-templates/legal-template/start-extracting.md | the same; why: request |
| legal-template.start-uploading.t.taken-name | changed | part-3-templates/legal-template/start-uploading.md | the same; why: request |
| feat.template-describe.scope.name | changed | part-3-templates/feature-template-describe.md | the type and "Template"; why: request |
| feat.template-upload.scope.dialog | changed | part-3-templates/feature-template-upload.md | a rename names only an Other template; why: request |
| journeys (the templates journeys) | changed | journeys.md | Ana's template is Mutual NDA Template; Lena's are One-way NDA Template and DPA Template; Ben's is MSA Template; why: request |
| dec.2026-12-03.new-templates-are-named-by-type | added | decisions/dec.2026-12-03.new-templates-are-named-by-type.md | new; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.new-templates-are-named-by-type
why: Vinay Khatri, 2026-12-03, Atlas LB-2139: a new template is named by its type and the word Template, with a number when the name is taken, the same in Describe, Upload and Extract
decisions: [dec.2026-12-03.new-templates-are-named-by-type]
added: [dec.2026-12-03.new-templates-are-named-by-type, legal-template.upload-group-and-name.x.two-msa-files-make-two-msa-templates]
changed: [conv.template-drafting.r.how-the-name-is-set, conv.template-drafting.r.a-taken-name-gets-a-number, conv.template-drafting.r.what-counts-as-a-taken-name, q.legal-template-what-counts-as-a-taken-name, conv.template-drafting.x.details-set-in-three-flows, conv.template-drafting.x.a-second-mutual-nda-from-clavia, conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany, legal-template.describe-name-and-use-files.r.the-name-from-the-description, legal-template.describe-name-and-use-files.r.one-way-nda-names, legal-template.describe-name-and-use-files.x.two-people-describe-a-mutual-nda-at-once, legal-template.upload-group-and-name.r.how-upload-names-a-template, legal-template.upload-group-and-name.r.the-note-is-followed-where-it-can-be, legal-template.upload-group-and-name.x.reseller-agreement-standard-terms-v3, legal-template.upload-group-and-name.x.two-people-upload-the-same-msa, legal-template.start-uploading.r.a-renamed-file-names-its-template, legal-template.start-uploading.x.a-renamed-file, legal-template.extract-build-and-reply.r.how-extract-names-a-template, legal-template.extract-build-and-reply.x.two-msas-two-laws, legal-template.extract-check-the-contracts.x.four-msas, legal-template.start-extracting.x.a-renamed-contract, legal-template.x.graces-nda-starts-at-v1, legal-template.describe-read-the-ask.x.an-msa-for-germany, legal-template.describe-use-the-question-sets.x.questions-mutual-nda, legal-template.start-reworking-with-chat.x.a-german-msa-in-the-same-chat, legal-template.take-a-new-version-from-a-file.x.ben-describes-a-mutual-nda-he-cannot-edit, feat.template-describe.scope.name, feat.template-upload.scope.dialog, legal-template.start-describing.t.taken-name, legal-template.start-extracting.t.taken-name, legal-template.start-uploading.t.taken-name]
removed: []
```
