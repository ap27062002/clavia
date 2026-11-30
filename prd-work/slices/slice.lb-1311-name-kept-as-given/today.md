---
slice: slice.lb-1311-name-kept-as-given
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1311-reader
made_at: 2026-11-30T02:10:00Z
status: draft
slice_kind: bug
---

# Today: a name the person gave is kept as they gave it, never swapped for a company a lookup found

The code was read on origin/main (78a4e5b).

## 1. The ask
> Submit with AI changes the other side's name to one from its list: when the person says their company is not in the list, the draft keeps their words verbatim with no list match.

(Atlas LB-1311, decided by engineering (Harshal Kotti) on 2026-11-30; fix in the intake-drafting skill words.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given.lb-1311 | rule-differs | legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given | the skill's step 1 looks the other party up and offers the companies it found as the options, with nothing said about a name none of them matches |

Seeds given to find_touched.py: legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given | part-9-settings/legal-intake-settings/legal-intake-create-request.md | changes | seed; the rule this change adds, decided by engineering (Harshal Kotti) on 2026-11-30; its code-side fix is the skill's words | t.01, t.02, t.03 |
| legal-intake-settings.legal-intake-create-request.x.a-company-no-lookup-found | part-9-settings/legal-intake-settings/legal-intake-create-request.md | changes | seed; the rule's example, the case the ticket names | t.03 |
| legal-intake-settings.legal-intake-create-request | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | the action the seed rule sits on | t.01 |
| legal-intake-settings | part-9-settings/legal-intake-settings/00-about.md | not touched | the thing of the action; nothing on the settings row changes | n/a: the settings row is not changed |
| legal-request.f.counterparty | part-4-requests/legal-request/00-about.md | reads | the field the rule says holds the person's own words | t.02 |
| legal-request.f.counterparty-name | part-4-requests/legal-request/00-about.md | reads | the name column kept in step with the facts above | t.02 |
| legal-request.s.draft | part-4-requests/legal-request/00-about.md | reads | the state the rule's case names; the chat's draft | t.02 |
| dec.2026-11-30.a-name-the-person-gave-is-kept-as-given | decisions/dec.2026-11-30.a-name-the-person-gave-is-kept-as-given.md | reads | the decision the seed rule names | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_intake_settings_31.json | 31 | 31 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | yes | added by reader: the action's own automation, Legal Intake Create Request, which stores the request a submitted draft becomes; the draft's counterparty lands in it |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_40.json | 40 | 40 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_51.json | 51 | 51 | no | skipped: writes legal_activity, legal_request, which a seed or called automation reads (inventory version 51); names table legal_intake_settings; names automation 6af6f0e9f3a78544d06d173a; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | yes | added by reader: Legal Intake Update Draft; it merges a turn's counterparty onto the draft and is what the chat's names reach |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: writes legal_activity, legal_request, which a seed or called automation reads (inventory version 50); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_43.json | 43 | 43 | no | skipped: writes legal_activity, legal_request, which a seed or called automation reads (inventory version 43); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json | 24 | 24 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 24); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: starts legal-intake-settings.legal-intake-create-request; names table legal_intake_settings; names automation 6adca356a9322f77ca4a336b, 6ae307518ca2527ac1dab5bb; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json | 38 | 38 | no | skipped: writes legal_activity, legal_document, which a seed or called automation reads (inventory version 38); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json | 26 | 26 | no | skipped: writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 26); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 37); names table legal_intake_settings; names automation 6af6f0e9f3a78544d06d173a; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: writes legal_activity, legal_document, which a seed or called automation reads (inventory version 22); it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_14.json | 14 | 14 | no | skipped: writes legal_intake_settings, which a seed or called automation reads (inventory version 14); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_23.json | 23 | 23 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_27.json | 27 | 27 | no | skipped: writes legal_activity, legal_document, which a seed or called automation reads (inventory version 27); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: writes legal_activity, legal_document, which a seed or called automation reads (inventory version 18); it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json | 21 | 21 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_24.json | 24 | 24 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_23.json | 23 | 23 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_17.json | 17 | 17 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: writes legal_activity, legal_request, which a seed or called automation reads (inventory version 17); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 25); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 19); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 20); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json | 25 | 25 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae1ad46c683b83e43c3378f_6.json | 6 | 6 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_72.json | 72 | 72 | no | skipped: starts legal-intake-settings.legal-intake-create-request; called by Legal Intake / Create Request (inventory version 72); names table legal_intake_settings; names automation 6adca356a9322f77ca4a336b, 6ae307518ca2527ac1dab5bb; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 17); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json | 23 | 23 | no | skipped: writes legal_activity, legal_request, which a seed or called automation reads (inventory version 23); names table legal_intake_settings; names automation 6adca356a9322f77ca4a336b, 6ae307518ca2527ac1dab5bb; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 0); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: writes legal_activity, legal_request, which a seed or called automation reads (inventory version 2); it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 32); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: called by Legal Intake / Create Request (inventory version 29); names table legal_intake_settings; names automation 6ae4fdc7b8d22b2196987ba9; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 42); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: names table legal_intake_settings; names automation 6af6f0e9f3a78544d06d173a; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 69); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_62.json | 62 | 62 | no | skipped: writes legal_document, which a seed or called automation reads (inventory version 62); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_14.json | 14 | 14 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_8.json | 8 | 8 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_29.json | 29 | 29 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_52.json | 52 | 52 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_31.json | 31 | 31 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_21.json | 21 | 21 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_33.json | 33 | 33 | no | skipped: writes legal_document, which a seed or called automation reads (inventory version 33); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 28); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_18.json | 18 | 18 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 18); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_17.json | 17 | 17 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_20.json | 20 | 20 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_31.json | 31 | 31 | no | skipped: writes legal_document, which a seed or called automation reads (inventory version 31); it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | 19 | 19 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_17.json | 17 | 17 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json | 19 | 19 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae915db96b0a2559c467de3_8.json | 8 | 8 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json | 29 | 29 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_19.json | 19 | 19 | no | skipped: writes legal_activity, legal_document, which a seed or called automation reads (inventory version 19); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 4); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_19.json | 19 | 19 | no | skipped: writes legal_document, which a seed or called automation reads (inventory version 19); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_21.json | 21 | 21 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_23.json | 23 | 23 | no | skipped: writes legal_document, which a seed or called automation reads (inventory version 23); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 49); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_24.json | 24 | 24 | no | skipped: writes legal_document, which a seed or called automation reads (inventory version 24); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: writes legal_activity, legal_document, which a seed or called automation reads (inventory version 0); it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4cb72b9a14c13dd4fe8cd_1.json | 1 | 1 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 1); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 6); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: starts legal-intake-settings.legal-intake-create-request; writes legal_activity, legal_document, legal_intake_settings, legal_request, which a seed or called automation reads (inventory version 1); names table legal_intake_settings; names automation 6adca356a9322f77ca4a336b; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4cb8c791dfa57d5bee974_4.json | 4 | 4 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4cb94b9a14c13dd4ff9e5_2.json | 2 | 2 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4cbaab9a14c13dd5003fc_2.json | 2 | 2 | no | skipped: writes legal_document, which a seed or called automation reads (inventory version 2); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 3); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4cc4eb9a14c13dd504e60_0.json | 0 | 0 | no | skipped: writes legal_activity, legal_document, which a seed or called automation reads (inventory version 0); it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 3); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4cc9f791dfa57d5bf9bf7_1.json | 1 | 1 | no | skipped: writes legal_document, which a seed or called automation reads (inventory version 1); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: writes legal_document, which a seed or called automation reads (inventory version 2); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4ccbd791dfa57d5bfae9a_1.json | 1 | 1 | no | skipped: writes legal_document, which a seed or called automation reads (inventory version 1); it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4ccc2b9a14c13dd509f6c_1.json | 1 | 1 | no | skipped: writes legal_document, which a seed or called automation reads (inventory version 1); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af4ccd3b9a14c13dd50b281_3.json | 3 | 3 | no | skipped: writes legal_activity, legal_document, which a seed or called automation reads (inventory version 3); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 1); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_53.json | 53 | 53 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_45.json | 45 | 45 | no | skipped: writes legal_repository_document, which a seed or called automation reads (inventory version 45); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_41.json | 41 | 41 | no | skipped: writes legal_repository_document, legal_repository_import, which a seed or called automation reads (inventory version 41); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_39.json | 39 | 39 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: called by Legal Intake / Create Request (inventory version 79); names table legal_intake_settings; names automation 6adca356a9322f77ca4a336b, 6af6f0e9f3a78544d06d173a; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: writes legal_repository_document, legal_repository_import, which a seed or called automation reads (inventory version 89); names table legal_intake_settings; names automation 6af6f0e9f3a78544d06d173a; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: writes legal_repository_document, legal_repository_import, which a seed or called automation reads (inventory version 39); names table legal_intake_settings; names automation 6af6f0e9f3a78544d06d173a; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 1); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af873796201ab116dd82039_6.json | 6 | 6 | no | skipped: names automation 6ae307518ca2527ac1dab5bb, 6af6f0e9f3a78544d06d173a; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 0); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: writes legal_activity, legal_request, which a seed or called automation reads (inventory version 0); it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: writes legal_request, which a seed or called automation reads (inventory version 14); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af8d0daefdf627c6509a730_5.json | 5 | 5 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 0); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6af9b6f1a8d78841dab06c2b_26.json | 26 | 26 | no | skipped: writes legal_repository_document, which a seed or called automation reads (inventory version 26); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json | 6 | 6 | no | skipped: writes legal_intake_settings, which a seed or called automation reads (inventory version 6); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 0); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afb01241a8e6965e9e8573d_6.json | 6 | 6 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 0); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afb30065d7fcf776683ccb1_3.json | 3 | 3 | no | skipped: names automation 6ae307518ca2527ac1dab5bb, 6ae4fdc7b8d22b2196987ba9, 6af6f0e9f3a78544d06d173a; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afb32195d7fcf7766854d96_0.json | 0 | 0 | no | skipped: names table legal_intake_settings; names automation 6adca356a9322f77ca4a336b, 6af6f0e9f3a78544d06d173a; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: starts legal-intake-settings.legal-intake-create-request; writes legal_activity, legal_document, legal_intake_settings, legal_request, which a seed or called automation reads (inventory version 1); names table legal_intake_settings; names automation 6adca356a9322f77ca4a336b; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: starts legal-intake-settings.legal-intake-create-request; writes legal_activity, legal_document, legal_intake_settings, legal_request, which a seed or called automation reads (inventory version 0); names table legal_intake_settings; names automation 6adca356a9322f77ca4a336b; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: starts legal-intake-settings.legal-intake-create-request; writes legal_activity, legal_document, legal_intake_settings, legal_request, which a seed or called automation reads (inventory version 1); names table legal_intake_settings; names automation 6adca356a9322f77ca4a336b; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afb4571b752bd0ad1d4a927_1.json | 1 | 1 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afbed43b9be8c4f63c68b2a_3.json | 3 | 3 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afbed6ea59b9024aecbd079_3.json | 3 | 3 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afbf8fa5c264a184168cca7_2.json | 2 | 2 | no | skipped: writes legal_repository_document, which a seed or called automation reads (inventory version 2); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afbf9235c264a184168d8be_0.json | 0 | 0 | no | skipped: writes legal_repository_document, which a seed or called automation reads (inventory version 0); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afc1d82344ac14b392ab115_1.json | 1 | 1 | no | skipped: writes legal_repository_document, legal_repository_import, which a seed or called automation reads (inventory version 1); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: writes legal_repository_document, legal_repository_import, which a seed or called automation reads (inventory version 5); names table legal_intake_settings; names automation 6af6f0e9f3a78544d06d173a; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: starts legal-intake-settings.legal-intake-create-request; writes legal_activity, legal_document, legal_intake_settings, legal_request, which a seed or called automation reads (inventory version 0); names table legal_intake_settings; names automation 6adca356a9322f77ca4a336b; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6afd501e239ff519d561b4da_10.json | 10 | 10 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6aff2881265d1d43be5f8aa9_39.json | 39 | 39 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b011e0f9c6ddc2267b73934_17.json | 17 | 17 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: writes legal_activity, legal_request, which a seed or called automation reads (inventory version 62); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: writes legal_activity, which a seed or called automation reads (inventory version 18); names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: writes legal_activity, legal_request, which a seed or called automation reads (inventory version 13); it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: writes legal_activity, legal_request, which a seed or called automation reads (inventory version 2); names table legal_intake_settings; names automation 6ae307518ca2527ac1dab5bb; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: writes legal_activity, legal_request, which a seed or called automation reads (inventory version 36); names table legal_intake_settings; names automation 6ae307518ca2527ac1dab5bb; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b07e50b7ed5f37af2a640db_3.json | 3 | 3 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b0a537049a6b26c0a2fbf6c_4.json | 4 | 4 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:entities/WORKFLOW_DEFINITION/6b0a7dd86a216065b648b7ab_4.json | 4 | 4 | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| fe:clavia/intake/common.tsx | n/a | n/a | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names automation 6adca356a9322f77ca4a336b; it neither looks a company up nor stores the counterparty name |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| fe:data/callables.ts | n/a | n/a | no | skipped: names automation 6ae307518ca2527ac1dab5bb, 6af6f0e9f3a78544d06d173a; it neither looks a company up nor stores the counterparty name |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names automation 6ae307518ca2527ac1dab5bb; it neither looks a company up nor stores the counterparty name |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| fe:data/repositoryImport.ts | n/a | n/a | no | skipped: names automation 6af6f0e9f3a78544d06d173a; it neither looks a company up nor stores the counterparty name |
| fe:data/saveSettings.ts | n/a | n/a | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| fe:data/signedInUser.ts | n/a | n/a | no | skipped: names table legal_intake_settings; it neither looks a company up nor stores the counterparty name |
| be:.claude/skills/intake-drafting/SKILL.md | n/a | n/a | yes | added by reader: Clavia's intake-drafting skill, step 1, which looks the other party up on the web and is where this change goes |
| be:entities/ai_agent/clavia_agent_2919.json | 2919 | 2919 | yes | added by reader: the agent export; its instructions already carry the sentence the rule rests on |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Clavia's intake-drafting skill makes step 1 look the other party up on the web before it asks anything about it, and the companies found are the options its question offers. | legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given | be:.claude/skills/intake-drafting/SKILL.md "look up its registration on the web before anything else" | no |
| t.02 | The skill's step 1 asks with the companies a lookup found as its options, and before this change it said nothing for a name none of them matches, so the draft's counterparty could only take one of them. | legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given | be:.claude/skills/intake-drafting/SKILL.md "companies you found as the options" | no |
| t.03 | The agent's own instructions already say a name the person gave is stored exactly as they gave it, so the skill's step 1 was the one place that let a lookup's company take its place. | legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given | be:entities/ai_agent/clavia_agent_2919.json "Store names, email addresses, dates and numbers exactly as the person gave them" | yes |
| t.04 | Update Draft merges a turn's counterparty onto the draft and swaps it whole when the turn names another company; nothing in it turns the name into a lookup's list. | legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "set.counterparty = other ? c : was + c" | yes |

t.01 and t.02 are the same miss: the skill's step 1 had no words for a name a lookup did not match, and the fix is to say it there.

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists 11 json id paths, all on the settings row's own columns — `channels.slack.legalChannelId`, `channels.slack.appId`, `legalAccess.adminRoleIds[]`, `legalAccess.applicationId`, `legalAccess.legalRoleIds[]`, `legalAccess.legalTeamId`, `legalAccess.teamAdminRoleId`, `outlook.connectionId`, `playbookSharing.workspaceUserGroupId`, `sharepoint.connectionId`, `signing.docusign.connectionId`; this change reads and writes none of them, and no counterparty name is kept in a JSON id field | 0 |
| used-by | grep app/src and backend/ for clavia_intake_drafting_skill: the agent's skill attachment is the only reader | 0 |
| history | the action writes no history row; the skill writes no row itself | 0 |
| timer | grep the skill for a timer or a scheduled job: none | 0 |
| shared-code | the agent's own instructions carry the same sentence, and were read; the skill is the only copy of step 1 | 0 |
| copy | grep the repo for a second copy of the skill's step 1: backend/.claude/skills/intake-drafting/SKILL.md is the only one | 0 |

### Found

None: the change is words in a skill, and nothing keeps an id of it.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given | a name the person gave is kept as they gave it, and no company a lookup found is matched or stored in its place | the skill's step 1 says nothing for a name none of the companies found matches, so a lookup's company can take its place | missing-in-book |

d.01 is the book change this slice makes: the rule is new, decided by engineering (Harshal Kotti) on 2026-11-30, and the code follows it.

## 7. Already true?
Answer: no
- t.01, t.02: the skill still offers the companies a lookup found with no words for a name none of them matches.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Whether a name a lookup did not find should also be flagged on the request for somebody to check. | no | t.01 |
