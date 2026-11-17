---
slice: slice.lb-910-word-font-faces
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-lb910
made_at: 2026-11-17T10:10:00Z
status: draft
slice_kind: bug
skill_version: git:746d10f0 files:882d9a07
---

# Today: bold and italic words of a Word file draw plain where Calibri or Cambria is installed

The code was read on branch lb-910 with the fix in place: app/src/clavia/shared/wordFontFaces.ts (new),
app/src/clavia/shared/docxView/frameFonts.ts and app/src/clavia/shared/docxFonts.ts. On origin/main
before it, every face of Calibri and Cambria (400 and 700, normal and italic) in both files asked for
`local("Calibri")` or `local("Cambria")` first. local() matches one font file by its full or PostScript
name, and "Calibri" is the regular file, so a machine that has the font loaded the regular file for the
bold and italic faces too. No automation is involved and nothing is stored.

## 1. The ask
> on the Windows VDI the Mutual NDA's headings show in regular weight, not bold, in the request page's Word view

(Atlas LB-910, from Hitansh Chandra in Slack on 2026-11-17: the Mutual NDA's Heading1 and Heading2 titles,
bold by their style and set in Calibri as the theme's major font, with Cambria for the body, drew at
regular weight in the view-only Word pane. On the team's Macs, which have no Calibri or Cambria, the
same file drew bold.)

| gap id | kind | book id | code does |
|---|---|---|---|
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file.bold-and-italic-faces-of-a-local-word-font | rule-differs | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | on a machine that has Calibri or Cambria, every bold and italic face loaded the regular file, so bold headings drew plain |

Seeds given to find_touched.py: legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file (and the same id again from the gap row).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-13.the-request-document-is-view-only | decisions/dec.2026-11-13.the-request-document-is-view-only.md | not touched | named by legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file; the fix keeps nothing and changes no field, state, decision or question | n/a: no font is stored or decided here |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | thing of legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file; the fix keeps nothing and changes no field, state, decision or question | n/a: no font is stored or decided here |
| legal-document.edit-in-place | part-4-requests/legal-document/edit-in-place.md | reads | the action the rule sits on | n/a: the fix changes only which font file each face loads |
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | part-4-requests/legal-document/edit-in-place.md | changes | the rule the bug breaks: "drawn as Word draws it"; target text kept, the code must follow it on a machine that has Calibri or Cambria | t.01, t.02, t.03, t.04 |
| legal-document.edit-in-place.x.ana-reads-v2-and-edits-in-word | part-4-requests/legal-document/edit-in-place.md | reads | the example the rule names: v2 drawn as its Word file | t.04 |
| legal-document.f.artifact-id | part-4-requests/legal-document/00-about.md | not touched | named by legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file; the fix keeps nothing and changes no field, state, decision or question | n/a: no font is stored or decided here |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | named by legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file; the fix keeps nothing and changes no field, state, decision or question | n/a: no font is stored or decided here |
| q.legal-document-view-only-docx-preview | part-4-requests/legal-document/edit-in-place.md | not touched | named by legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file; the fix keeps nothing and changes no field, state, decision or question | n/a: no font is stored or decided here |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/wordFontFaces.ts | n/a | n/a | yes | added by reader: the one list of each face's local names (LB-910), used by both files below |
| fe:clavia/shared/docxView/frameFonts.ts | n/a | n/a | yes | added by reader: the @font-face rules of the view's frame, for Calibri and Cambria, own local names first, then the Carlito or Caladea data URI |
| fe:clavia/shared/docxFonts.ts | n/a | n/a | yes | added by reader: the same faces as FontFace on the page, for DocxPreview (repository page) and the kept editor's look (docxRuns.ts) |
| fe:clavia/shared/docxView/render.ts | n/a | n/a | yes | added by reader: puts frameFontCss's rules into the frame the version is drawn in |
| fe:clavia/shared/docxView/DocxView.tsx | n/a | n/a | yes | added by reader: loads render.ts for the request page's version pane (VersionDocxView) and the chat's request-document panel |
| fe:clavia/shared/DocxPreview.tsx | n/a | n/a | yes | added by reader: calls addWordFonts before it draws (repository document page) |
| fe:clavia/intake/docxRuns.ts | n/a | n/a | yes | added by reader: the kept editor's look calls addWordFonts too; the editor is off (DOCUMENT_EDITING) |
| fe:clavia/shared/docxView/drawInPage.ts | n/a | n/a | yes | added by reader: keeps a file's own embedded @font-face, renamed for the drawing; a data: font, no local() name |
| fe:components/FileViewer.tsx | n/a | n/a | yes | added by reader: the chat's file viewer draws a .docx with drawDocxInPage and adds no Word font of its own |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: names table legal_comment, legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | no | skipped: names table legal_document, legal_email, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/ENTITY_TYPE/legal_repository_import_3.json | 3 | 3 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: names table legal_comment, legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: names table legal_comment, legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json | 7 | 7 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: names table legal_comment, legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: names table legal_comment, legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json | 0 | 0 | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: names table legal_comment, legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: names table legal_comment, legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 35 | 35 | no | skipped: names table legal_comment, legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: names table legal_comment, legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json | 4 | 4 | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_5.json | 5 | 5 | no | skipped: names table legal_comment, legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: names table legal_document, legal_email; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 4 | 4 | no | skipped: names table legal_document, legal_email, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: names table legal_email; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: names table legal_email; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: names table legal_email; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: names table legal_comment; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 10 | 10 | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | 11 | 11 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 7 | 7 | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:App.tsx | n/a | n/a | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: names table legal_comment; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: names table legal_comment; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:data/contracts.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: names table legal_comment; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:data/signing.ts | n/a | n/a | no | skipped: names table legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: names table legal_document; it draws no Word file and registers no font (grep for local(, FontFace and @font-face finds nothing in it) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Each face of Calibri and Cambria asks first for its own local file by full name and PostScript name (Calibri Bold, Calibri-Bold; Cambria Bold Italic, Cambria-BoldItalic); only the regular face asks for local("Calibri") or local("Cambria"). | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/wordFontFaces.ts "const bold = Number(weight) >= 600" | yes |
| t.02 | The frame the version is drawn in gets one @font-face per face of each Word family the drawn file names, with that face's own local names first and the Carlito or Caladea file after, as a data URI. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/frameFonts.ts "src:${localFaceSrc(family, weight, style)}" | yes |
| t.03 | The page-level faces (DocxPreview on the repository document page, and the kept editor's look) use the same list, as FontFace on document.fonts. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxFonts.ts "${localFaceSrc(family, weight, style)}, url(${url})" | yes |
| t.04 | The version pane draws the file in a frame whose styles start with those rules, so a bold heading uses the bold file: the real one where the font is installed, the stand-in elsewhere. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/render.ts "const fonts = await frameFontCss(drawn)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's 2 JSON paths, legal-document lastEdited.userId and signing.envelopeId, hold no font; the fix keeps nothing | 0 |
| used-by | grep `localFaceSrc(`, `frameFontCss(` and `addWordFonts(` across app/src: frameFonts.ts, docxFonts.ts, render.ts, DocxPreview.tsx and docxRuns.ts, all in the code table | 0 |
| history | n/a: drawing a Word file writes no history row | 0 |
| timer | n/a: no job draws a Word file | 0 |
| shared-code | grep `local(`, `new FontFace`, `@font-face` and `@fontsource` across app/src, and the font links in app/index.html: only the two Word font lists use local(); drawInPage.ts keeps a file's own embedded data: fonts; index.html loads the app's own Google fonts by weight | 0 |
| copy | n/a: no copy of a font list outside the two files, which now share wordFontFaces.ts | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- t.01 to t.03 are what this PR adds; before it every face asked for the regular file first (section 1).

## 8. Open points for decide-cases
(none: which font file a face loads; nothing is kept and nothing goes to anyone.)
