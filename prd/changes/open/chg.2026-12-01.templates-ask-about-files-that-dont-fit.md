---
id: chg.2026-12-01.templates-ask-about-files-that-dont-fit
kind: change
title: Upload and Extract ask about a file that doesn't read like a contract, or doesn't match its name
status: open
---

# Upload and Extract ask about a file that doesn't read like a contract, or doesn't match its name

## 1. Why
Atlas LB-1612: in QA, Upload made a residential tenancy agreement named "Mutual NDA - standard.docx"
into a Mutual NDA template with no warning. The book (B8.4) said a file that doesn't read like a
contract template is left out silently, with no way back, and said nothing of a file whose content
doesn't match its name. Hitansh Chandra, for the PM team, on 2026-12-01: "This is fine, ideally it
should have asked the user", then "Confirm + change PRD" to the proposal that Clavia asks
(pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md). Because Clavia is one agent and
behaves the same in every flow, Extract asks the same way. Carried by
dec.2026-12-01.a-file-that-doesnt-fit-is-asked-about.

What the book settles around his words (said in the decision): the card comes after the files are
read and before the grouping card (with one file in Upload, before anything else); one question per
file, at most four to a card; Leave it out (Recommended) · Use it anyway · Something else, with no
"Use it as a <what it is>" button; a file that cannot be read or is password protected is not asked
about and keeps its message; Extract's unsigned, other-side's-paper and amendment rows keep their own
buttons. Nothing is built yet (`ours: no-code-yet`).

Proofs: proof.upload-four-files-builds-and-replies and proof.upload-files-that-cannot-be-used-make-nothing
prove rules whose sentences changed, so their agreed hash goes stale (P24); write-proofs re-reads them
(the memo is now asked about first, and a new row is needed for the tenancy file).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about | added | conventions/template-drafting.md | the shared rule: when, where in the flow, the card's words and options, what each answer does, what is not asked |
| conv.template-drafting.r.left-out-files-say-why | changed | conventions/template-drafting.md | a not-a-contract file is under Left out only after Leave it out; no button, brought back by saying so in the chat |
| conv.template-drafting.r.upload-asks-nothing-about-content | changed | conventions/template-drafting.md | Upload's cards now include the Doesn't fit card, which asks what a file is, not what it says |
| conv.template-drafting.r.what-the-grouping-cards-file-count-counts | changed | conventions/template-drafting.md | M also counts a file used anyway |
| conv.template-drafting.x.the-grouping-card | changed | conventions/template-drafting.md | the pricing memo is asked about first; Grace leaves it out |
| kind.template-card.does-not-fit | added | part-3-templates/kinds-template-card.md | the new card kind, and its row in the card table |
| kind.template-card.grouping | changed | part-3-templates/kinds-template-card.md | its not-a-contract reason comes after the Doesn't fit card |
| legal-template.upload-sort-out-other-files.r.file-not-a-contract | changed | part-3-templates/legal-template/upload-sort-out-other-files.md | asked about, then left out or used; never silently |
| legal-template.upload-sort-out-other-files.r.file-not-what-its-name-says | added | part-3-templates/legal-template/upload-sort-out-other-files.md | a file whose content doesn't match its name is asked about |
| legal-template.upload-sort-out-other-files.x.a-tenancy-agreement-named-mutual-nda | added | part-3-templates/legal-template/upload-sort-out-other-files.md | LB-1612's file: card, Leave it out, nothing made |
| legal-template.upload-sort-out-other-files.x.a-memo-and-a-locked-file | changed | part-3-templates/legal-template/upload-sort-out-other-files.md | the memo is asked about; the locked and damaged files are not |
| legal-template.upload-sort-out-other-files.t.does-not-fit | added | part-3-templates/legal-template/upload-sort-out-other-files.md | the card's words |
| legal-template.upload-sort-out-other-files.t.not-a-contract | changed | part-3-templates/legal-template/upload-sort-out-other-files.md | shown after Leave it out |
| legal-template.upload-sort-out-other-files.t.not-what-its-name-says | added | part-3-templates/legal-template/upload-sort-out-other-files.md | the reply line after Leave it out |
| legal-template.extract-check-the-contracts.r.file-that-doesnt-fit-is-asked-about | added | part-3-templates/legal-template/extract-check-the-contracts.md | Extract asks the same way; its other checks stay |
| legal-template.extract-check-the-contracts.t.does-not-fit | added | part-3-templates/legal-template/extract-check-the-contracts.md | the card's words in Extract |
| legal-template.start-uploading.r.runs-four-steps-and-asks-nothing-about-content | changed | part-3-templates/legal-template/start-uploading.md | the Doesn't fit card joins Upload's cards |
| legal-template.start-uploading.x.three-files-one-match | changed | part-3-templates/legal-template/start-uploading.md | the memo is asked about before the grouping card |
| feat.template-upload.scope.file-kinds | changed | part-3-templates/feature-template-upload.md | names the card |
| feat.template-upload.scope.reply | changed | part-3-templates/feature-template-upload.md | the card asks what a file is, not what it says |
| feat.template-extract.scope.checks | changed | part-3-templates/feature-template-extract.md | names the card |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.templates-ask-about-files-that-dont-fit
why: QA's LB-1612 made a tenancy agreement named Mutual NDA into a Mutual NDA template silently; the PM confirmed that Clavia must ask about a file that doesn't read like a contract or doesn't match its name, in Upload and in Extract alike
decisions: [dec.2026-12-01.a-file-that-doesnt-fit-is-asked-about]
added: [conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about, kind.template-card.does-not-fit, legal-template.upload-sort-out-other-files.r.file-not-what-its-name-says, legal-template.upload-sort-out-other-files.x.a-tenancy-agreement-named-mutual-nda, legal-template.upload-sort-out-other-files.t.does-not-fit, legal-template.upload-sort-out-other-files.t.not-what-its-name-says, legal-template.extract-check-the-contracts.r.file-that-doesnt-fit-is-asked-about, legal-template.extract-check-the-contracts.t.does-not-fit]
changed: [conv.template-drafting.r.left-out-files-say-why, conv.template-drafting.r.upload-asks-nothing-about-content, conv.template-drafting.r.what-the-grouping-cards-file-count-counts, conv.template-drafting.x.the-grouping-card, kind.template-card.grouping, legal-template.upload-sort-out-other-files.r.file-not-a-contract, legal-template.upload-sort-out-other-files.x.a-memo-and-a-locked-file, legal-template.upload-sort-out-other-files.t.not-a-contract, legal-template.start-uploading.r.runs-four-steps-and-asks-nothing-about-content, legal-template.start-uploading.x.three-files-one-match, feat.template-upload.scope.file-kinds, feat.template-upload.scope.reply, feat.template-extract.scope.checks]
removed: []
```

The rows read in full on their pages; the new shared rule:

#### conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about · A file that doesn't read like a contract, or doesn't match its name, is asked about
**If** a file given to Upload or Extract doesn't read like a contract template (Upload) or a contract (Extract), or its content doesn't match its name or the type the note gives it, **then the system shall** ask about it with a card (kind.template-card.does-not-fit) after Clavia has read the files and before the grouping card, or, with no grouping card, before anything else is asked or built; one question per such file, at most four to a card, each naming what Clavia thinks the file is: "<file> reads like a <what it is>, not a <type>. Leave it out, or use it anyway?"; its options are Leave it out (Recommended) · Use it anyway, and Something else; on Leave it out the file goes under Left out with its reason; on Use it anyway it is used as given and still goes through the flow's other checks; nothing is built before every such question is answered. A file that cannot be read or is password protected is not asked about.
