---
slice: slice.lb-1992-template-chat-opens-for-its-people
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1992
made_at: 2026-12-02T19:30:00Z
status: draft
slice_kind: bug
skill_version: git:082da3a2b files:d57ff6c2
---

# Today: Edit with Chat sends a template's people Home when someone else began its chat

The code was read on origin/main a81ef8405, at the highest saved version of every file below.

## 1. The ask

> LB-1992 (high, Privacy): Templates — Edit with Chat goes Home when another person began the chat. A Legal Admin or an Editor presses Edit with Chat on a template whose chat another person started (the template keeps that chat id). They land on an empty Home chat with no word why.

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: chat-thread.r.a-templates-conversation-is-read-by-its-templates-people, chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside, legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.r.a-templates-conversation-is-read-by-its-templates-people | part-1-chat/chat-thread/00-about.md | changes | seed; target text kept, the code must follow it: the owner, every Legal Admin and the share list read the template's conversation; today only the chat's own sharing decides | t.01, t.02, t.03 |
| chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | part-1-chat/chat-thread/template-thread.md | changes | seed; target text kept, the code must follow it: the kept chat opens for every person who may read it | t.01, t.04 |
| legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send | part-3-templates/legal-template/start-editing-with-chat.md | changes | seed; target text kept, the code must follow it: a Commenter reads, and the box says the commenter line; today no box and no line | t.05 |
| legal-template.start-editing-with-chat.t.commenter-box | part-3-templates/legal-template/start-editing-with-chat.md | changes | target text kept; the words "You can comment on this template but not change it." are drawn in the box's place | t.05 |
| legal-template.start-editing-with-chat | part-3-templates/legal-template/start-editing-with-chat.md | reads | the action whose who-may-send rule (r.who-may-send) decides who gets a box; its text does not change | t.06 |
| legal-template.start-editing-with-chat.x.nora-reads-as-a-commenter | part-3-templates/legal-template/start-editing-with-chat.md | reads | the example the commenter case is tested against | n/a: an example; its text does not change |
| chat-thread.template-thread | part-1-chat/chat-thread/template-thread.md | reads | the action of the seed rule | n/a: only the home of the seed rule |
| chat-thread.template-thread.t.edit-with-chat | part-1-chat/chat-thread/template-thread.md | reads | the Edit with Chat control that starts it | t.04 |
| chat-thread.template-thread.x.the-kept-chat-opens-for-an-editor-too | part-1-chat/chat-thread/template-thread.md | reads | the example this bug breaks: an Editor opens the kept chat | n/a: an example; its text does not change |
| chat-thread.template-thread.x.one-chat-three-templates | part-1-chat/chat-thread/template-thread.md | reads | named by the seed rule; the chat of several templates opens with this one beside it | n/a: not changed by this slice |
| chat-thread.template-thread.x.a-reply-still-running-goes-on | part-1-chat/chat-thread/template-thread.md | reads | named by the seed rule | n/a: not changed by this slice |
| chat-thread.template-thread~chat-turn.s.running | part-1-chat/chat-thread/template-thread.md | reads | a reply still running is not stopped by opening the chat | n/a: not changed by this slice |
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | thing of the seed rules | n/a: only the home of the seed rule |
| chat-thread.f.id | part-1-chat/chat-thread/00-about.md | reads | the chat id the address carries (`?case=`) | t.04 |
| canvas.open-template | part-1-chat/canvas/open-template.md | reads | the template beside the chat | t.07 |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision the seed rules name | n/a: a decision; nothing changes |
| legal-template | part-3-templates/legal-template/00-about.md | reads | thing of the commenter rule | n/a: only the home |
| legal-template.c.is-read-only-for-the-person | part-3-templates/legal-template/00-about.md | reads | named by the commenter rule | t.06 |
| legal-template.c.may-comment | part-3-templates/legal-template/00-about.md | reads | named by the commenter rule | t.06 |
| legal-template.f.conversation | part-3-templates/legal-template/00-about.md | reads | the chat id the template keeps; the grant is only for that chat | t.04 |
| legal-template.f.shared-with | part-3-templates/legal-template/00-about.md | reads | the share list whose roles the server's rights carry | t.06 |
| legal-template.l.conversation | part-3-templates/legal-template/00-about.md | reads | the link from the template to its chat | t.04 |
| legal-template.r.list-share-and-chat-share-are-one-list | part-3-templates/legal-template/00-about.md | reads | the one share list the rights read | t.06 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/ENTITY_TYPE/legal_notification_state_2.json | 2 | 2 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/ENTITY_TYPE/legal_repository_document_26.json | 26 | 26 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/ENTITY_TYPE/legal_repository_import_22.json | 22 | 22 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/ENTITY_TYPE/legal_request_29.json | 29 | 29 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: it only names table legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: it only names table legal_request, legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_43.json | 43 | 43 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json | 56 | 56 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: it only names table legal_request, legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json | 44 | 44 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 55 | 55 | no | skipped: it only names table legal_request, legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json | 34 | 34 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: it only names table legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json | 79 | 79 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json | 34 | 34 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: it only names table legal_request, legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json | 73 | 73 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_35.json | 35 | 35 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: it only names table legal_request, legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: it only names table legal_request, legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: it only names table legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: it only names table legal_request, legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6b05b915d79b1164b4aa5b3d_21.json | 21 | 21 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:App.tsx | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:clavia/intake/requestFormTemplates.ts | n/a | n/a | no | skipped: it only names table legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | no | skipped: it only names table legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: it only names table legal_request, legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:data/bindings.ts | n/a | n/a | no | skipped: it only names table legal_request, legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:data/contracts.ts | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: it only names table legal_request, legal_template; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:data/signing.ts | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: it only names table legal_request; this slice changes who the client lets into a template's kept chat and what its box says, and reads and writes no row of that table |
| fe:clavia/templates/chat/TemplateServerThread.tsx | n/a | n/a | yes | added by reader: the template's server chat; mounts CaseChatHeader with no grant, and hides the box for anyone who may not send |
| fe:clavia/chat/CaseChatHeader.tsx | n/a | n/a | yes | added by reader: the header of a saved chat; sends a denied person Home |
| fe:clavia/chat/caseControls.tsx | n/a | n/a | yes | added by reader: what the person may do in a chat; a grant from the app lifts the chat's own denial |
| fe:clavia/templates/chat/EditWithChatButton.tsx | n/a | n/a | yes | added by reader: Edit with Chat opens /chat/tpl-ses-edit-<key>?case=<the template's kept chat id> |
| fe:clavia/templates/page/pageRead.ts | n/a | n/a | yes | added by reader: Read get answers the template, its kept chat id and the person's rights on it |
| fe:clavia/templates/api/editorDoc.ts | n/a | n/a | yes | added by reader: the panel's wording read goes through Legal Template / Doc with the doc path alone; a 403 becomes not-allowed |
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | added by reader: the playbook's chat gives a Legal Admin a grant in the playbook's kept chat (LB-997), the shape this fix copies |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A chat whose sharing gives the person no grant is left at once for Home, with no word why. | chat-thread.r.a-templates-conversation-is-read-by-its-templates-people | fe:clavia/chat/CaseChatHeader.tsx "else if (denied && !waiting) navigate('/', { replace: true })" | no |
| t.02 | A person is denied a chat only when the chat's own sharing denies them and the app gives no grant of its own. | chat-thread.r.only-the-starter-may-read-it | fe:clavia/chat/caseControls.tsx "denied: (access.denied && !grant)" | yes |
| t.03 | The template's server chat mounts the chat header with no grant, so only the chat's own sharing decides who reads it: a Legal Admin, an Editor or a Commenter of the template whose chat another person started is sent Home. | chat-thread.r.a-templates-conversation-is-read-by-its-templates-people | fe:clavia/templates/chat/TemplateServerThread.tsx "<CaseChatHeader resumeId={chatId}" | no |
| t.04 | Edit with Chat opens the template's server chat on the chat id the template keeps. | chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | fe:clavia/templates/chat/EditWithChatButton.tsx "${t.chatId ? `?case=${encodeURIComponent(t.chatId)}` : ''}" | yes |
| t.05 | For a person who may not send, the template's server chat draws no box at all, and no line says why. | legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send | fe:clavia/templates/chat/TemplateServerThread.tsx "<CopilotDock placeholder={CONVERSATION_PLACEHOLDER} hidden=" | no |
| t.06 | The server's rights decide who may send in the template's conversation: whoever may change it, never on an archived template. | legal-template.start-editing-with-chat.r.who-may-send | fe:clavia/templates/page/pageRead.ts "case 'edit-with-chat':" | yes |
| t.07 | The template the chat edits is opened beside it from the start. | canvas.open-template | fe:clavia/templates/chat/TemplateServerThread.tsx "openArtifact(templateArtifact(key), { route: pathname })" | yes |
| t.08 | The panel's wording read sends Legal Template / Doc only the method and the doc path, with no chat id, and reads a 403 answer as not allowed. | legal-template.c.may-see-the-draft | fe:clavia/templates/api/editorDoc.ts "throw new TemplateError('not-allowed', why)" | yes |
| t.09 | The playbook's chat already gives a Legal Admin a grant in the playbook's kept chat only. | chat-thread.playbook-thread | fe:clavia/playbooks/PlaybookAgentThread.tsx "grant={adminMayWorkIn && chatId === adminMayWorkIn ? ADMIN_IN_PLAYBOOK_CHAT : undefined}" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's one json path, legal-request `templateIds[]` (a request's templates); grep app/src for chatId on a template: the kept chat id is the row's own `chatId` field, read by Read get, not an id inside JSON | 0 |
| used-by | grep app/src for CaseChatHeader and `grant=`: the main chat, the playbook chat, the request chat and the template server chat; only the playbook chat passes a grant | 0 |
| history | the fix writes nothing; opening a chat writes no history row | 0 |
| timer | no scheduled job reads who may open a chat on the client | 0 |
| shared-code | CaseChatHeader and useCaseControls are shared by every saved chat; the fix passes a grant only from the template chat, so the others keep their behaviour | 0 |
| copy | the in-memory template chat (TemplateChatThread.tsx) keeps its own commenter line; the server chat had none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | chat-thread.r.a-templates-conversation-is-read-by-its-templates-people | the template's owner, every Legal Admin and its share list read its conversation, whether or not they started it | a person the chat itself is not shared with is sent Home | wrong-fact |
| d.02 | t.03 | chat-thread.r.a-templates-conversation-is-read-by-its-templates-people | Legal Admins and Editors send in it, a Commenter reads | the template chat gives no grant from the template's rights | wrong-fact |
| d.03 | t.05 | legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send | the box is closed to typing and says "You can comment on this template but not change it." | no box and no line | wrong-fact |

## 7. Already true?
Answer: no
- t.01, t.03: a template's people the chat's own share does not name are sent Home.
- t.05: a Commenter sees no box and no line.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The panel beside the chat could not load the wording for a Legal Admin and an Editor (403 NO_ACCESS). The client sends only the doc path (t.08). Legal Template / Doc (automation 6b0c847da101da58106e01ba, export v5 in the QA backend folder) checks the template's rights first and lets them through, then calls /api/doc "A session as the person" with header `Cookie: _at={{ n_sess.outputs.sessionId }}`, so the doc service's own sharing refuses them. The book already decides that they see the draft; this is a backend code fix, out of this frontend slice. | no | t.08 |
