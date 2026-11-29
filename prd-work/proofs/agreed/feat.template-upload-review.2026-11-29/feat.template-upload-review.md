---
id: proof-review.template-upload.round-3
kind: proof-review
slice: feat.template-upload
feature: feat.template-upload
for_slice: slice.legal-template-list
reviewed_by: proof-reviewer-tpl-batch-a2-upload-r3
round: 3
status: done
---

# Proof review: feat.template-upload, round 3

Scope: the rows `feature_proofs.py agree prd --feature feat.template-upload --slice prd-work/slices/slice.legal-template-list` asks a section 2 row for (`rows_of_feature` with the slice's ids): 1 row, `draft`, proving the slice's 2 rules legal-template.upload.r.makes-one-draft-per-template and legal-template.upload.r.the-person-owns-each-template-and-no-one-else-is-added. The long-content row proof.tpl-make-dialogs-and-share-long-names-stay-inside-at-two-widths is outside the slice's agree set but is named by the states rows of screen.upload-templates-dialog and screen.create-template-page, so it gets a line too, as in rounds 1 and 2. `list` and `check` with `--slice` exit 0 (P20 to P30 all 0).

Earlier findings re-checked:
- pr1.01 (wording, NDA fields, v1 version rows): fixed in round 2, still fixed.
- pr1.02 / pr2.03 (type and jurisdiction not read): fixed. msa.docx is headed 'Master Services Agreement' and its clause 10 names England and Wales; nda.docx is headed 'Gegenseitige Geheimhaltungsvereinbarung' and names no governing law; the test reads the company's contract types (MSA and Mutual NDA) at the start; stored expects type MSA with jurisdiction England and Wales, and type Mutual NDA with jurisdiction blank, with fail-if words for Other, a blank MSA jurisdiction and a swapped value.
- pr1.03 (twelve users): fixed in round 2, still fixed.
- pr1.04 (legal-admin second role): fixed in round 2, still fixed.
- pr2.01 (placeholder style): fixed. nda.docx's only blanks are {{Partei A}} and {{Partei B}}, with no other brace or bracket; stored expects the NDA double braces and the MSA square brackets; fail if the NDA is in square brackets.
- pr2.02 (language): fixed. nda.docx is all in German; stored expects German for the NDA and English for the MSA; fail if the NDA is in English.
- pr2.04 (Activity line): fixed. screen: exactly one 'created the template (uploaded <file>)' line per template, reading actor.lawyer's display name; stored: exactly 1 history row of kind created per template, by actor.lawyer; fail if: missing, doubled, Clavia or no one named, 'not found', a blank name or a raw id.
- pr2.05 (PDF and DOC never added): still open, not blocking (legal-template.upload.r.only-pdf-doc-docx is not one of the slice's two rules). Carried as pr3.06.

States: screen.upload-templates-dialog names the upload row for normal, empty ('Drop your templates here', Upload off) and error (notes.txt refused, no row listed), n/a for deleted-item with a real reason (the dialog reads no record and lists only the files being added), and the long-content row; screen.create-template-page names the long-content row for long-content. All hold.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 5 |
| findings, blocking | 1 |
| findings, not blocking | 5 |

Rules and journey steps checked: legal-template.upload.r.makes-one-draft-per-template, legal-template.upload.r.the-person-owns-each-template-and-no-one-else-is-added, legal-template.history.created (named in the first rule's sentence), journey.lena-keeps-the-template-library step 5, and legal-template.share.r.the-owner-is-first-and-stays for the long-content row.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | (a) placeholder style always Square brackets, or taken from the first file for both; (b) language always English, or the chat's language; (c) type Other for every upload, or a guessed jurisdiction; (d) the Activity line doubled, or naming Clavia because v1 is made by clavia; (e) every group B suggestion (30 days, monthly, England and Wales) made a field too; (f) the template saved at Build these and saved again at Apply, leaving two version rows; (g) the owner added to the share list as an Editor, or the Upload chat shared with the Legal team; (h) the first template not the one opened beside the chat; (i) a fixed description for every template; (j) the owner taken from a value the page sends; plus every round 1 and round 2 build again | two files in one Upload must make exactly 2 rows with one conversation, the Upload chat; 0 rows start with <tag> before, so the count reads only this run. Only msa.docx uses square brackets and only nda.docx double braces, and only nda.docx is German and names no governing law, so (a), (b) and (c) each give one template a value the row fails. Exactly one created line and one history row by actor.lawyer catch (d); 'fields Customer and no other' and 'Partei A and Partei B and no other' catch (e); exactly 1 v1 version row equal to its draft catches (f); the Share dialog and the stored chat share (the template's share list is its conversation's chat share, dec.2026-11-29.the-template-share-list-is-the-chat-share) holding only actor.lawyer catch (g). (h) is read from the order of the two cards; (i) and (j) pass but the rule names no description words and no value the page sends, so they are not faults of this row. But the action says she 'leaves every row unticked' on the blanks card, while the book ticks every blank already marked (conv.template-drafting.r.already-marked-blanks-are-placeholders), so Customer, Partei A and Partei B start ticked: a prover who obeys unticks them and a right build then has no field Customer, failing 'its fields Customer and no other' (pr3.01). The history line's file name after a rename is not settled by the book (pr3.03) | a right build can fail (pr3.01); every wrong build tried is caught except (i) and (j), which the rule does not ask | fix |
| proof.tpl-make-dialogs-and-share-long-names-stay-inside-at-two-widths | a chip or file row cut with no hover; Upload 14 Files or Rename cut at 390 px; the renamed row shows the old name; the Share list spills out of its dialog or the owner is not first or has a remove; the page scrolls sideways at 390 px; the list scrolls but its last row is hidden under the buttons | 14 files of 120 characters, a 600-character ask and twelve users with 60-character names are more than fit in each box; the row reads at 1280 px and 390 px and measures in the browser, so each list must scroll inside its dialog to all 14 rows and each name end in '…' with a hover; the owner actor.lawyer is checked first with no remove. Its setup makes '<tag> MSA (UK)' with 'its one field Customer' after 'she leaves every row unticked', the same contradiction as pr3.01 (pr3.02), which does not touch what this row measures | no: the measured layout and the owner-first check catch each | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | wrong-answer | the action says 'on the blanks card she leaves every row unticked and presses Apply', but the book ticks every blank already marked in the file (conv.template-drafting.r.already-marked-blanks-are-placeholders: 'ticked on the blanks card'; kinds-template-value-group: 'Already-marked blanks are ticked whatever their group'), so [Customer], {{Partei A}} and {{Partei B}} start ticked. The step cannot be done as written: a prover who makes every row unticked turns Customer, Partei A and Partei B off, and a right build then fails 'its fields Customer and no other' and 'Partei A and Partei B and no other' | write 'on the blanks card she leaves every row as it stands (Customer, Partei A and Partei B ticked, as marked in the files; every suggested row unticked) and presses Apply'; optionally add screen: the blanks card shows those three rows ticked and every other row unticked before Apply | yes |
| pr3.02 | proof.tpl-make-dialogs-and-share-long-names-stay-inside-at-two-widths | wrong-answer | brother of pr3.01: its setup reads 'she leaves every row unticked and presses Apply; Clavia saves ... its one field Customer'. Outside the slice's agree set, and the row measures layout only, so not blocking here. The same words are in 54 rows of other features' setups in prd/proofs.md, 42 of them 'leaves every row unticked (unticking any ticked one)', which turns a marked blank off and contradicts the 'its one field Customer' they expect | use the pr3.01 words here; the main session hands the 54 brothers to the features that own them | no |
| pr3.03 | proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | wrong-answer | both files are renamed in the dialog, and the Activity is expected to read 'uploaded ' then 'msa.docx' or 'nda.docx'. The book does not say whether '<file>' in legal-template.history.created is the file's own name or the name it was given in the dialog (screen.upload-templates-dialog.file-rename 'renames the file here'; legal-template.upload.r.how-upload-names-a-template 'the file's name, or the name it was given in the dialog'), so a right build that writes the new name fails | accept either the file's own name or the name typed for it, and fail only on the other file's name, a blank, 'not found' or a raw id; and write the open point to prd-work/findings for write-prd | no |
| pr3.04 | proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | weak-expected | the Rename on nda.docx says only 'types <tag> NDA (UK)', not 'selects the whole name' as it does for msa.docx, so a run that types after the old name makes 'nda<tag> NDA (UK)' and fails a right build | say 'selects the whole name and types' for nda.docx too | no |
| pr3.05 | proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | weak-expected | the jurisdiction is one value from the book's searchable list with flags (legal-template.f.jurisdiction), and the row expects the words 'England and Wales'; a right build that stores the list's own entry spelled another way ('England & Wales') fails | expect 'the jurisdiction list's entry for England and Wales' | no |
| pr3.06 | proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | wrong-build-passes | still open from pr2.05: the row proves legal-template.upload.r.only-pdf-doc-docx but adds only .docx files and refuses only .txt, so a build that refuses PDF or DOC passes. Not one of the slice's two rules, so it blocks when the whole feature agrees the row | add a .pdf and a .doc file the dialog accepts, or move that rule to a row of its own | no |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr3.01 | F-2026-11-29-663962: proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat says 'on the blanks card she leaves every row unticked and presses Apply', but blanks already marked in a file start ticked (conv.template-drafting.r.already-marked-blanks-are-placeholders), so a prover who unticks [Customer], {{Partei A}} and {{Partei B}} makes a right build fail its fields parts | found in the last review round |
