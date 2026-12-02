---
slice: slice.lb-1193-paste-over-four-mb-refused
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1193
made_at: 2026-11-29T18:40:00Z
status: draft
slice_kind: bug
---

# Today: a paste that would take the live doc over 4 MB lands instead of being refused

The code was read on the run branch (base origin/main 9f4621e8a).

## 1. The ask
> LB-1193: the editor refuses to add copied text that would take the document over 4 MB. It keeps the document as it was. It shows 'That paste would take the document over the 4 MB limit, so nothing was added.'

Atlas LB-1193, from the automated QA run of 2026-11-29, case
qa.flow.every-version-editable.over-four-mb-on-an-older-version, severity Normal. Engineering decided
the behaviour (Harshal Kotti, 2026-11-29) and no PM answer is needed.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused.lb-1193 | rule-differs | legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused | a paste inserts the copied words with no size check, so a paste that takes the live doc past 4 MB lands and is saved |
| rule-differs:legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost.lb-1193 | rule-differs | legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost | a drop inserts the dropped words with no size check either, so the limit is only noticed when a save is refused |

Seeds given to find_touched.py: legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost,
legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused | part-4-requests/legal-document/edit-in-place.md | changes | seed and gap row; the book text is kept, the code follows it: the paste or drop is refused before it lands | t.01, t.02, t.04, t.06 |
| legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost | part-4-requests/legal-document/edit-in-place.md | changes | the second gap row; the rule is right and the code follows it: its own sentence is what a refused save still says, and the paste check keeps it from being reached this way | t.03 |
| legal-document.edit-in-place.t.paste-over-limit | part-4-requests/legal-document/edit-in-place.md | changes | the screen text row of the refused paste; the code draws those words | t.04 |
| legal-document.edit-in-place.x.a-paste-over-the-limit-is-refused | part-4-requests/legal-document/edit-in-place.md | changes | the rule's own example; it is what the new vitest drives | t.04, t.06 |
| legal-document.edit-in-place.t.lost | part-4-requests/legal-document/edit-in-place.md | reads | the older lost row: its words and its no-Try-again bar are what the new refusal copies | t.03, t.04 |
| legal-document.edit-in-place.x.deleted-while-editing | part-4-requests/legal-document/edit-in-place.md | reads | the older rule's example, unchanged: a refused save still stops typing and loses the words | t.03 |
| legal-document.edit-in-place.k.too-many | part-4-requests/legal-document/edit-in-place.md | reads | the action's own too-many case, which the two rules answer | t.03, t.04 |
| legal-document.edit-in-place.k.deleted-link | part-4-requests/legal-document/edit-in-place.md | reads | the action's deleted-link case, answered by the older rule | t.03 |
| legal-document.accept-reject-change.k.deleted-link | part-4-requests/legal-document/accept-reject-change.md | reads | names the older rule in its own deleted-link case; unchanged | t.03 |
| legal-document.track-changes.k.deleted-link | part-4-requests/legal-document/track-changes.md | reads | names the older rule in its own deleted-link case; unchanged | t.03 |
| legal-document | part-4-requests/legal-document/00-about.md | reads | the thing of both seed rules | t.03 |
| legal-document.edit-in-place | part-4-requests/legal-document/edit-in-place.md | reads | the action both seed rules live on | t.01, t.03 |
| legal-document.f.artifact-id | part-4-requests/legal-document/00-about.md | reads | named by both rules' `uses:` | t.03 |
| legal-document.f.removed | part-4-requests/legal-document/00-about.md | reads | named by the older rule's `uses:` | t.03 |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | reads | named by both rules' `states:` | t.01, t.03 |
| legal-document.s.removed | part-4-requests/legal-document/00-about.md | reads | named by the older rule's `states:` | t.03 |
| dec.2026-11-03.words-a-save-cannot-take-are-lost | decisions/dec.2026-11-03.words-a-save-cannot-take-are-lost.md | reads | the decision the older rule names; unchanged | t.03 |
| dec.2026-11-29.a-paste-over-the-limit-is-refused | decisions/dec.2026-11-29.a-paste-over-the-limit-is-refused.md | reads | the decision this slice's new rule names; written by this run through write-prd, decided by engineering | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | yes | added by reader: the live-doc editor: onPaste, the insertFromDrop branch of its beforeinput handler, lostReason and the status bars — the file this slice changes |
| fe:clavia/intake/editorParts.tsx | n/a | n/a | yes | added by reader: elementToMd and the page helpers readPage uses, so the page's own size can be read back |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: it only mounts LiveDocEditor in the request's document pane; it holds no size check of its own |
| fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx | n/a | n/a | no | skipped: it only mounts LiveDocEditor in the document artifact; it holds no size check of its own |
| fe:data/liveDocPm.test.ts | n/a | n/a | yes | added by reader: the existing test of lostReason's words, read so the new refusal keeps the same shape |

(Every `be:` file `find_touched.py` listed is in the table below: each only names a backend table by
its grep, and this slice's fix is in the editor, which names no backend table.)

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: names table legal_document, legal_email, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/ENTITY_TYPE/legal_notification_state_2.json | 2 | 2 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/ENTITY_TYPE/legal_repository_document_26.json | 26 | 26 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/ENTITY_TYPE/legal_repository_import_22.json | 22 | 22 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/ENTITY_TYPE/legal_request_29.json | 29 | 29 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_40.json | 40 | 40 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_51.json | 51 | 51 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_43.json | 43 | 43 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json | 24 | 24 | no | skipped: names table legal_comment, legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json | 38 | 38 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json | 26 | 26 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_23.json | 23 | 23 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_27.json | 27 | 27 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_72.json | 72 | 72 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json | 23 | 23 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_62.json | 62 | 62 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_14.json | 14 | 14 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_31.json | 31 | 31 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_21.json | 21 | 21 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_33.json | 33 | 33 | no | skipped: names table legal_document, legal_email; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: names table legal_document, legal_email, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_18.json | 18 | 18 | no | skipped: names table legal_email; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_17.json | 17 | 17 | no | skipped: names table legal_email; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_20.json | 20 | 20 | no | skipped: names table legal_email; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_31.json | 31 | 31 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | 19 | 19 | no | skipped: names table legal_comment; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_19.json | 19 | 19 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_19.json | 19 | 19 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_21.json | 21 | 21 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_23.json | 23 | 23 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_24.json | 24 | 24 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4cb72b9a14c13dd4fe8cd_1.json | 1 | 1 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4cb8c791dfa57d5bee974_4.json | 4 | 4 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4cb94b9a14c13dd4ff9e5_2.json | 2 | 2 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4cbaab9a14c13dd5003fc_2.json | 2 | 2 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4cc4eb9a14c13dd504e60_0.json | 0 | 0 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4cc9f791dfa57d5bf9bf7_1.json | 1 | 1 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4ccbd791dfa57d5bfae9a_1.json | 1 | 1 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4ccc2b9a14c13dd509f6c_1.json | 1 | 1 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af4ccd3b9a14c13dd50b281_3.json | 3 | 3 | no | skipped: names table legal_document; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: names table legal_comment, legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: names table legal_document, legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6b05b915d79b1164b4aa5b3d_21.json | 21 | 21 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: names table legal_request; this slice's fix is in the editor, which names no backend table |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | onPaste took the pasted words and put them in the page — tracked lines, plain lines or the browser's own insertText — with no size check of any kind, so a paste that takes the document over 4 MB landed and was saved. | legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused | fe:clavia/intake/LiveDocEditor.tsx "const text = e.clipboardData.getData('text/plain')" | no |
| t.02 | The same handler's insertFromDrop branch took the dropped words and inserted them with no size check, so a drop could take the document over the limit too. | legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused | fe:clavia/intake/LiveDocEditor.tsx "const text = e.dataTransfer?.getData('text/plain') ?? ''" | no |
| t.03 | The limit was only noticed after a refused save: lostReason maps a save's over-limit refusal to "The document is over the 4 MB limit, so the words typed since the last save could not be saved and are lost.", which stops typing and loses the words. | legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost | fe:clavia/intake/LiveDocEditor.tsx "size limit)/i.test(message))" | yes |
| t.04 | A paste or a drop now adds the copied text's bytes to the document's own size first, and when that would pass 4 MB it adds nothing and shows "That paste would take the document over the 4 MB limit, so nothing was added." | legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused | fe:clavia/intake/LiveDocEditor.tsx "That paste would take the document over the 4 MB limit, so nothing was added." | yes |
| t.05 | The refusal is a bar with no Try again — LiveStatus draws it like the lost bar, with only the sentence — and the page keeps taking typing, since `editable` stops only on `lost`, never on this refusal. | legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused | fe:clavia/intake/LiveDocEditor.tsx "const editable = load.k === 'ready' && !readOnly && !clean && status.k !== 'lost' && !!userId" | yes |
| t.06 | The document is left exactly as it was: the check returns before `remember` and before `changed`, so nothing is put on the page, nothing is marked dirty and no save follows. | legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused | fe:clavia/intake/LiveDocEditor.tsx "if (pasteWouldPassLimit(pageBytes(el), text)) {" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths pointing at legal-document: `lastEdited.userId`, `signing.envelopeId` and `versions[].artifactId`; none is read or written by the paste check, which reads only the page's own words | 0 |
| used-by | grep app/src for LiveDocEditor and for the new `pasteWouldPassLimit`/`PASTE_OVER_LIMIT`: RequestPage and RequestDocumentArtifact mount the editor, and the new helper is called from the editor's own two handlers and its vitest | 0 |
| history | the paste check writes no history: it returns before `changed`, so no save, no `recordEdit` and no Activity line | 0 |
| timer | grep LiveDocEditor.tsx for setTimeout/setInterval on the refusal path: the only timers are the save-after-typing timer and the undo-history trim, and the refusal touches neither | 0 |
| shared-code | grep app/src for `pageBytes` and `MAX_LIVE_DOC_BYTES`: both are in LiveDocEditor.tsx only, and `lostReason` (exported, used by liveDocPm.test.ts) is untouched | 0 |
| copy | grep LiveDocEditor.tsx for a copy of the document: the editor makes no copy; the paste refusal changes nothing stored | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the refusal reads the page's own size and stores nothing.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused | a paste or a drop that would take the live doc over 4 MB adds nothing, leaves the document as it was, and says "That paste would take the document over the 4 MB limit, so nothing was added." | before this fix the paste and the drop inserted the copied words with no size check at all, so the words landed and were saved; the limit was only reported when a save was refused, which loses the words typed since the last save | wrong-fact |

d.01 is a code error: the book is right (the rule was written this run from engineering's decision on
LB-1193, and the older rule legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost keeps
its own sentence), and the code now follows it. chg.md keeps both rules' text unchanged.

## 7. Already true?
Answer: no
- t.01 and t.02 show the gap was real: neither the paste nor the drop path had any size check
  (d.01), so a paste over the limit landed and was saved, and the words were only reported lost at
  the next refused save (t.03). t.04 to t.06 show the fix: the check runs before anything is
  inserted, the words of the refusal are the ticket's, and nothing is left dirty.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Settled by the review of the first fix (2026-11-29): the page now measures the same words a save sends — each of the page's blocks read back as markdown (`pageDocBytes` over `elementToMd`), not the page's plain text — and it takes off what the paste replaces (a non-collapsed selection the paste deletes first). Markdown is never smaller than the plain words, so the page can only refuse a little early, never let a paste land that the service counts over; the measure is read on the page, with no call. | no | t.04, t.06 |
