---
id: chg.2026-12-01.templates-describe-asks-new-or-version
kind: change
title: Describe asks "a new template or a new version" with the Existing card of Upload and Extract
status: open
---

# Describe asks "a new template or a new version" with the Existing card of Upload and Extract

## 1. Why
Hitansh Chandra, for the PM team, on 2026-12-01: "Why is there a different behaviour, please make it
consistent in PRD as well as raise the issue, as at all places the agent is same, so the behaviour cannot
be different" (word for word in `prd-work/pm/request-2026-12-01-templates-describe-new-or-version.md`).
It is dec.2026-12-01.describe-asks-new-or-version-like-upload.

Describe now asks the same Existing card as Upload and Extract when the company keeps a published template
of the type with a close name, with the same permission check and outcome, all on the one action
legal-template.take-a-new-version-from-a-file (its id kept, its rules now read for all three flows). Existing
comes before Basis; Basis is asked only for a new template. A new version is drafted from the kept template's
last published wording into its draft, and Describe then makes no new template. Describe's own "Change it,
make a variant, or start a new one?" is gone. Case 16, a new jurisdiction, asks no Existing.

Two questions were left open for the PM team, and Hitansh Chandra answered both on 2026-12-01: Describe
marks "A new template, alongside it" Recommended unless the ask says to update, replace or make a new version
of <name> (q.legal-template-describe-which-existing-option-is-recommended); and in every flow Clavia judges
the jurisdiction from context before Existing: clearly new, no Existing; nothing pointing to a new one,
Existing as usual; really unclear, Clavia asks on Is that what you mean?
(q.legal-template-another-jurisdiction-asks-no-existing-in-every-flow). Nothing here is built. The ticket he asked for is raised outside the book.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended-in-describe | added | part-3-templates/legal-template/take-a-new-version-from-a-file.md | new, decided by Hitansh Chandra's answer of 2026-12-01 |
| legal-template.take-a-new-version-from-a-file.r.the-jurisdiction-is-judged-from-context | added | part-3-templates/legal-template/take-a-new-version-from-a-file.md | new, from Hitansh Chandra's answer of 2026-12-01 |
| legal-template.take-a-new-version-from-a-file.t.is-it-a-new-jurisdiction | added | part-3-templates/legal-template/take-a-new-version-from-a-file.md | new |
| legal-template.take-a-new-version-from-a-file.x.ana-asks-to-update-her-services-msa | added | part-3-templates/legal-template/take-a-new-version-from-a-file.md | new |
| legal-template.take-a-new-version-from-a-file.x.an-upload-for-germany-asks-no-existing | added | part-3-templates/legal-template/take-a-new-version-from-a-file.md | new |
| legal-template.take-a-new-version-from-a-file.x.ana-describes-a-services-msa-with-no-jurisdiction | added | part-3-templates/legal-template/take-a-new-version-from-a-file.md | new |
| legal-template.take-a-new-version-from-a-file.x.ben-extracts-contracts-clavia-cannot-place | added | part-3-templates/legal-template/take-a-new-version-from-a-file.md | new |
| kind.template-card.is-that-what-you-mean | changed | part-3-templates/kinds-template-card.md | also Upload and Extract, for a jurisdiction Clavia cannot place |
| legal-template.start-uploading.r.runs-four-steps-and-asks-nothing-about-content | changed | part-3-templates/legal-template/start-uploading.md | Is that what you mean? before Existing when unclear |
| legal-template.upload-group-and-name.r.the-order-after-build-these | changed | part-3-templates/legal-template/upload-group-and-name.md | the jurisdiction is judged first |
| conv.template-drafting.r.upload-asks-nothing-about-content | changed | conventions/template-drafting.md | Is that what you mean? before Existing when unclear |
| legal-template.take-a-new-version-from-a-file.x.grace-describes-a-mutual-nda-she-keeps | added | part-3-templates/legal-template/take-a-new-version-from-a-file.md | new |
| legal-template.take-a-new-version-from-a-file.x.ben-describes-a-mutual-nda-he-cannot-edit | added | part-3-templates/legal-template/take-a-new-version-from-a-file.md | new |
| legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists | changed | part-3-templates/legal-template/take-a-new-version-from-a-file.md | Upload, Extract and Describe |
| legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended | changed | part-3-templates/legal-template/take-a-new-version-from-a-file.md | points to Describe's rule |
| legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft | changed | part-3-templates/legal-template/take-a-new-version-from-a-file.md | Describe's drafted wording |
| legal-template.take-a-new-version-from-a-file.r.the-permission-check | changed | part-3-templates/legal-template/take-a-new-version-from-a-file.md | Describe goes on to Basis |
| legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template | changed | part-3-templates/legal-template/take-a-new-version-from-a-file.md | Describe ends with nothing made |
| legal-template.take-a-new-version-from-a-file.r.the-owner-and-share-list-stay | changed | part-3-templates/legal-template/take-a-new-version-from-a-file.md | the Describe chat too |
| legal-template.take-a-new-version-from-a-file.t.existing-question | changed | part-3-templates/legal-template/take-a-new-version-from-a-file.md | the same card in three flows |
| legal-template.describe-base-and-draft.r.basis-comes-after-existing | added | part-3-templates/legal-template/describe-base-and-draft.md | new |
| legal-template.describe-base-and-draft.r.a-new-version-is-drafted-from-the-kept-template | added | part-3-templates/legal-template/describe-base-and-draft.md | new |
| legal-template.describe-base-and-draft.t.saved-a-new-version | added | part-3-templates/legal-template/describe-base-and-draft.md | new |
| legal-template.describe-base-and-draft.r.basis-options | changed | part-3-templates/legal-template/describe-base-and-draft.md | only after a new template |
| legal-template.describe-base-and-draft.x.basis-from-two-published-ndas | changed | part-3-templates/legal-template/describe-base-and-draft.md | Existing first |
| legal-template.describe-read-the-ask.r.a-new-jurisdiction-asks-no-existing | added | part-3-templates/legal-template/describe-read-the-ask.md | new |
| legal-template.describe-read-the-ask.r.a-clear-kind | changed | part-3-templates/legal-template/describe-read-the-ask.md | Existing before the basis |
| legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction | changed | part-3-templates/legal-template/describe-read-the-ask.md | no Existing for a new jurisdiction |
| legal-template.describe-read-the-ask.x.an-msa-for-germany | changed | part-3-templates/legal-template/describe-read-the-ask.md | no Existing card |
| legal-template.start-describing.r.makes-one-draft-template | changed | part-3-templates/legal-template/start-describing.md | none on a new version |
| legal-template.start-describing.r.the-reply-says-what-it-was-based-on | changed | part-3-templates/legal-template/start-describing.md | the new-version line |
| conv.template-drafting.r.edge-one-like-it-exists | changed | conventions/template-drafting.md | one Existing card in every flow |
| conv.template-drafting.r.like-one-exists-comes-before-basis | changed | conventions/template-drafting.md | Existing, then Basis |
| conv.template-drafting.x.a-second-sales-nda | changed | conventions/template-drafting.md | the Existing card |
| kind.template-card.new-or-version | changed | part-3-templates/kinds-template-card.md | Describe too |
| kind.template-card.permission | changed | part-3-templates/kinds-template-card.md | Describe too |
| feat.template-describe.scope.new-or-version | added | part-3-templates/feature-template-describe.md | new |
| feat.template-describe.work.new-version | added | part-3-templates/feature-template-describe.md | new |
| feat.template-upload.scope.new-version | changed | part-3-templates/feature-template-upload.md | Describe asks it too |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.templates-describe-asks-new-or-version
why: Hitansh Chandra asked that Describe behave as Upload and Extract do when a close kept template exists, since Clavia is one agent
decisions: [dec.2026-12-01.describe-asks-new-or-version-like-upload]
added: [legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended-in-describe, legal-template.take-a-new-version-from-a-file.r.the-jurisdiction-is-judged-from-context, legal-template.take-a-new-version-from-a-file.t.is-it-a-new-jurisdiction, legal-template.take-a-new-version-from-a-file.x.ana-asks-to-update-her-services-msa, legal-template.take-a-new-version-from-a-file.x.an-upload-for-germany-asks-no-existing, legal-template.take-a-new-version-from-a-file.x.ana-describes-a-services-msa-with-no-jurisdiction, legal-template.take-a-new-version-from-a-file.x.ben-extracts-contracts-clavia-cannot-place, legal-template.take-a-new-version-from-a-file.x.grace-describes-a-mutual-nda-she-keeps, legal-template.take-a-new-version-from-a-file.x.ben-describes-a-mutual-nda-he-cannot-edit, legal-template.describe-base-and-draft.r.basis-comes-after-existing, legal-template.describe-base-and-draft.r.a-new-version-is-drafted-from-the-kept-template, legal-template.describe-base-and-draft.t.saved-a-new-version, legal-template.describe-read-the-ask.r.a-new-jurisdiction-asks-no-existing, feat.template-describe.scope.new-or-version, feat.template-describe.work.new-version]
changed: [kind.template-card.is-that-what-you-mean, legal-template.start-uploading.r.runs-four-steps-and-asks-nothing-about-content, legal-template.upload-group-and-name.r.the-order-after-build-these, conv.template-drafting.r.upload-asks-nothing-about-content, legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists, legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended, legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft, legal-template.take-a-new-version-from-a-file.r.the-permission-check, legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template, legal-template.take-a-new-version-from-a-file.r.the-owner-and-share-list-stay, legal-template.take-a-new-version-from-a-file.t.existing-question, legal-template.describe-base-and-draft.r.basis-options, legal-template.describe-base-and-draft.x.basis-from-two-published-ndas, legal-template.describe-read-the-ask.r.a-clear-kind, legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction, legal-template.describe-read-the-ask.x.an-msa-for-germany, legal-template.start-describing.r.makes-one-draft-template, legal-template.start-describing.r.the-reply-says-what-it-was-based-on, conv.template-drafting.r.edge-one-like-it-exists, conv.template-drafting.r.like-one-exists-comes-before-basis, conv.template-drafting.x.a-second-sales-nda, kind.template-card.new-or-version, kind.template-card.permission, feat.template-upload.scope.new-version]
removed: []
```

The rows are written in the book as section 2 gives them. Its two questions were answered on 2026-12-01;
the note stays open until the work is built.
