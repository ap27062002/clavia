---
id: proof-review.template-upload.round-2
kind: proof-review
slice: feat.template-upload
feature: feat.template-upload
for_slice: slice.legal-template-list
reviewed_by: proof-reviewer-tpl-batch-a2-upload-r2
round: 2
status: done
---

# Proof review: feat.template-upload, round 2

Scope: the rows `feature_proofs.py agree prd --feature feat.template-upload --slice prd-work/slices/slice.legal-template-list` asks a section 2 row for (`rows_of_feature` with the slice's ids): 1 row, `draft`, proving the slice's 2 rules legal-template.upload.r.makes-one-draft-per-template and legal-template.upload.r.the-person-owns-each-template-and-no-one-else-is-added. The long-content row proof.tpl-make-dialogs-and-share-long-names-stay-inside-at-two-widths is outside the slice's agree set but is named by the states rows of screen.upload-templates-dialog and screen.create-template-page, so it gets a line too, as in round 1. `list` and `check` with `--slice` exit 0 (P20 to P30 all 0).

Round 1 re-checked:
- pr1.01 (wording, NDA fields, v1 version rows not read): fixed. The row now reads both wordings with clause quotes, MSA's fields Customer only, NDA's fields Party A and Party B only, and exactly 1 legal-template-version row per template, number 1, made by clavia (legal-template-version.f.made-by), no published by, wording and fields equal to its draft's, with fail-if words for each.
- pr1.02 (type, language, jurisdiction not read): partly fixed. Language English is read; type and jurisdiction are still not read. Raised to blocking as pr2.03 (see there why).
- pr1.03 (twelve users, wrong words): fixed. The long-content row's setup now starts "needs a second test user: twelve second test users of the company, which the run's tenant setup provides".
- pr1.04 (legal-admin second role): fixed on both rows: "needs a second test user: actor.legal-admin, only when M0 is not Edit in Clavia".

States: screen.upload-templates-dialog names the upload row for normal, empty ('Drop your templates here', Upload off) and error (notes.txt refused, no row listed), n/a for deleted-item with a real reason (the dialog reads no record), and the long-content row; screen.create-template-page names the long-content row. All hold.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 5 |
| findings, blocking | 4 |
| findings, not blocking | 1 |

Rules and journey steps checked: legal-template.upload.r.makes-one-draft-per-template, legal-template.upload.r.the-person-owns-each-template-and-no-one-else-is-added, legal-template.history.created (named in the first rule's sentence), journey.lena-keeps-the-template-library step 5, and legal-template.share.r.the-owner-is-first-and-stays for the long-content row.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | (a) Upload always stores Square brackets, as Describe and Extract do, never reading the file's blanks; (b) Upload always stores language English; (c) type left Other (or one fixed type) for every upload, and Clavia writes a jurisdiction it guessed; (d) the Activity line written twice, or with Clavia (or a raw id) as the one who created it, since v1 is made by clavia; (e) one template for both files, each its own chat, empty wording, no v1 row, a key dropped in the 74-character Name, someone on a share list; (f) a build refusing PDF or DOC as well as TXT | two files in one Upload must make exactly 2 rows with one conversation, the Upload chat's id; 0 rows start with <tag> before, so the count reads only this run. The 74-character Name is typed without a pause and read whole after a reload. Wording, fields and the v1 rows are now read (pr1.01 fixed), each v1 made by clavia. Share lists must hold only actor.lawyer. But both msa.docx and nda.docx mark their blanks in square brackets, which conv.template-drafting.r.how-the-placeholder-style-is-set also gives a file that uses none, and both are in English, so (a) and (b) pass (pr2.01, pr2.02); type and jurisdiction are not read, so (c) passes (pr2.03); the Activity is read as 'holds one line' with no who and no fail-if for a blank, 'not found' or raw id, so (d) passes (pr2.04); only notes.txt is refused and only .docx files are added, so (f) passes (pr2.05) | yes: (a), (b), (c), (d) and (f) pass; (e) is caught | fix |
| proof.tpl-make-dialogs-and-share-long-names-stay-inside-at-two-widths | a chip or file row cut with no hover; Upload 14 Files or Rename cut at 390 px; the renamed row shows the old name; the Share list spills out of its dialog or the owner is not first; the page scrolls sideways at 390 px | 14 files of 120 characters, a 600-character ask and twelve users with 60-character names are more than fit in each box; the row reads at 1280 px and 390 px and measures in the browser, so each list must scroll inside its dialog and each name end in '…' with a hover. The twelve users now come from the run's tenant setup under 'needs a second test user' (pr1.03 fixed), and the owner actor.lawyer is checked first with no remove | no: the measured layout and the owner-first check catch each | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | wrong-build-passes | the rule sets the placeholder style 'from the file' (conv.template-drafting.r.how-the-placeholder-style-is-set: the file's own style, and Square brackets when it uses none or mixes them). Both test files use square brackets, the same value a build that never reads the file stores, so that build passes | write nda.docx's blanks as {{Party A}} and {{Party B}} (and nothing else in braces) and expect stored: the NDA's placeholder style Double braces, the MSA's Square brackets; fail if: both hold the same style | yes |
| pr2.02 | proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | wrong-build-passes | brother of pr2.01: the language is set 'from the file' (conv.template-drafting.r.how-the-language-is-set: in Upload, the document's language), and both files are in English, so a build that always stores English passes | write one file in another language (say nda.docx in German, its clause quotes in German) and expect that template's language German and the other's English; fail if: both hold the same language | yes |
| pr2.03 | proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | weak-expected | still open from pr1.02, raised to blocking: the rule's sentence names 'its type ... and jurisdiction ... set from the file', and the row reads neither, so a build that stores Other (or one fixed type) and a guessed jurisdiction passes. A rule part that is not shown blocks under the card's section 5 | give msa.docx a title line 'Master Services Agreement' so its closest type is certain; add stored: the MSA's type msa, the NDA's type mutual_nda (legal-template.f.type), and each jurisdiction blank, since neither file names a governing law (legal-template.f.jurisdiction: blank when unclear); fail if: a type is Other or the two share a type, or a jurisdiction is not blank | yes |
| pr2.04 | proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | weak-expected | the rule writes one Activity line (legal-template.history.created: who, when, and how it was made). The row reads only that the Activity 'holds one line' starting 'created the template (uploaded ', with no who, no stored row, and no fail-if for 'not found', a blank name or a raw id (card pass 5). Since v1 is made by clavia, a build that names Clavia, or writes the line twice, passes | expect screen: each Activity has exactly one 'created the template (uploaded …)' line, naming actor.lawyer's display name as the one who did it, with its file's name; stored: exactly 1 legal-template history row of kind created per template, by actor.lawyer; fail if: a second created line, Clavia or no one named as the creator, a blank name, 'not found', or a raw id | yes |
| pr2.05 | proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | wrong-build-passes | the row also proves legal-template.upload.r.only-pdf-doc-docx, but adds only .docx files and refuses only .txt, so a build that refuses PDF or DOC passes. Not blocking here: that rule is not one of the slice's two, so it blocks when the whole feature agrees the row | add a .pdf and a .doc file that the dialog accepts (listed as rows, Upload counts them), or move that rule to a row of its own with one file of each type | no |
