---
slice: slice.legal-document-ask-skill-library
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader
made_at: 2026-11-15T06:19:10Z
status: draft
slice_kind: feature
book_change: chg.2026-11-15.word-ask-skill-library
skill_version: git:3c1df3f5 files:a85c1012
---

# Today: the skill library in the Word add-in's Ask Clavia tab

## 1. The ask
> "isme skill library enable kr debna"

In English, as the request file reads it: "enable the skill library in this", said of the Ask Clavia tab of the Word
add-in, on a screenshot with "/" typed in the message box and no menu under it. Apoorva Ankit, Slack direct message to
Sujal Aggarwal, 2026-11-14 23:19 IST.

Seeds given to find_touched.py: legal-document.ask-in-pane.r.slash-opens-the-skill-library,
legal-document.ask-in-pane.r.a-picked-skill-is-loaded, screen.request-doc-ask.skill-library.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the `decision:` key of both new rules; the PM team, not the prototype or an agent, confirms what the skill library does | n/a: the floor decision every undecided rule here points at |
| legal-document | part-4-requests/legal-document/00-about.md | reads | the thing of the touched action | n/a: context only, no field of this thing is touched |
| legal-document.ask-in-pane | part-4-requests/legal-document/ask-in-pane.md | reads | the action both new rules sit on; its already-decided rule r.clavia-answers-from-the-document names the agent the skill library serves | t.02 |
| legal-document.ask-in-pane.r.slash-opens-the-skill-library | part-4-requests/legal-document/ask-in-pane.md | changes | the new rule; today nothing opens on "/" | t.01 |
| legal-document.ask-in-pane.r.a-picked-skill-is-loaded | part-4-requests/legal-document/ask-in-pane.md | changes | the new rule; today there is no chip and no skill id to send | t.04 |
| legal-document.ask-in-pane.x.ana-opens-the-skill-library | part-4-requests/legal-document/ask-in-pane.md | changes | the new example of r.slash-opens-the-skill-library | t.01 |
| legal-document.ask-in-pane.x.the-skill-library-cannot-be-read | part-4-requests/legal-document/ask-in-pane.md | changes | the new call-fails example of r.slash-opens-the-skill-library | t.01 |
| legal-document.ask-in-pane.x.ana-asks-with-the-nda-skill | part-4-requests/legal-document/ask-in-pane.md | changes | the new example of r.a-picked-skill-is-loaded | t.04 |
| q.legal-document-ask-in-pane-skill-library-which-skills | part-4-requests/legal-document/ask-in-pane.md | changes | the new open question, which skills are offered | t.01 |
| q.legal-document-ask-in-pane-skill-library-opens | part-4-requests/legal-document/ask-in-pane.md | changes | the new open question, "/" only or a Skills button too | t.01 |
| q.legal-document-ask-in-pane-picked-skill | part-4-requests/legal-document/ask-in-pane.md | changes | the new open question, whether a pick loads the skill | t.04 |
| screen.request-doc-ask.skill-library | screens/part-4-requests.md | changes | the new screen control; today the composer draws no menu | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: names table legal_comment, legal_document, legal_request; no composer or skill-library code |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | no | skipped: names table legal_document, legal_email, legal_request; no composer or skill-library code |
| be:entities/ENTITY_TYPE/legal_repository_import_3.json | 3 | 3 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: names table legal_comment, legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: names table legal_comment, legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json | 7 | 7 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: names table legal_comment, legal_document; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: names table legal_document; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: names table legal_comment, legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: names table legal_document; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json | 0 | 0 | no | skipped: names table legal_document; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: names table legal_document; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: names table legal_comment, legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: names table legal_comment, legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 35 | 35 | no | skipped: names table legal_comment, legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: names table legal_comment, legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json | 4 | 4 | no | skipped: names table legal_document; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_5.json | 5 | 5 | no | skipped: names table legal_comment, legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: names table legal_document; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: names table legal_document, legal_email; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 4 | 4 | no | skipped: names table legal_document, legal_email, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: names table legal_email; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: names table legal_email; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: names table legal_email; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: names table legal_document; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: names table legal_comment; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: names table legal_document; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: names table legal_document; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: names table legal_document; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: names table legal_document; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: names table legal_document; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 10 | 10 | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | 11 | 11 | no | skipped: names table legal_request; no composer or skill-library code |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 7 | 7 | no | skipped: names table legal_request; no composer or skill-library code |
| fe:App.tsx | n/a | n/a | no | skipped: names table legal_request; no composer or skill-library code |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: names table legal_request; no composer or skill-library code |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: names table legal_request; no composer or skill-library code |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: names table legal_document; no composer or skill-library code |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: names table legal_document; no composer or skill-library code |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: names table legal_request; no composer or skill-library code |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: names table legal_document; no composer or skill-library code |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | passes `ask={legal ? <DocAsk .../> : undefined}` (line 3614): DocAsk, and so the shared AskScreen composer, is mounted for the request document's side pane only for the legal side |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: names table legal_document; no composer or skill-library code |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: names table legal_request; no composer or skill-library code |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: names table legal_document; no composer or skill-library code |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: names table legal_request; no composer or skill-library code |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | no | skipped: names table legal_document; no composer or skill-library code |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: names table legal_request; no composer or skill-library code |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: names table legal_comment; no composer or skill-library code |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: names table legal_comment; no composer or skill-library code |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: names table legal_document; no composer or skill-library code |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; no composer or skill-library code |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; no composer or skill-library code |
| fe:data/contracts.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: names table legal_request; no composer or skill-library code |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_request; no composer or skill-library code |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; no composer or skill-library code |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: names table legal_document; no composer or skill-library code |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: names table legal_document; no composer or skill-library code |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: names table legal_comment; no composer or skill-library code |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: names table legal_request; no composer or skill-library code |
| fe:data/signing.ts | n/a | n/a | no | skipped: names table legal_request; no composer or skill-library code |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; no composer or skill-library code |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: names table legal_document; no composer or skill-library code |
| pm:request-2026-11-15-word-ask-skill-library.md | n/a | n/a | yes | the PM request; read and quoted in section 1 and in the book rows' sources |
| fe:ask/copilotSettings.ts | n/a | n/a | yes | added by reader: the Word pane's composer settings; `actions: []`, with a comment that no Skills or Model Switcher button is drawn |
| fe:ask/AskScreen.tsx | n/a | n/a | yes | added by reader: the Word pane's Ask tab; its header comment says the model picker and skills buttons are left off, pending SDK 0.9.0 |
| fe:data/wordAsk.ts | n/a | n/a | yes | added by reader: `WORD_AGENT_ID = CLAVIA_AGENT_ID`, the agent every Ask Clavia tab (Word pane and this slice's side pane) talks to |
| fe:clavia/assistant/agent.ts | n/a | n/a | yes | added by reader: `CLAVIA_AGENT_ID = 'clavia_agent'`, the agent id itself |
| fe:word/WordPane.tsx | n/a | n/a | yes | added by reader: mounts the same `AskScreen` for the Word add-in's own Ask tab |
| fe:clavia/intake/DocAsk.tsx | n/a | n/a | yes | added by reader: mounts the same `AskScreen` for the request document's side pane Ask Clavia tab, legal side only |
| fe:clavia/intake/CommentsPane.tsx | n/a | n/a | yes | added by reader: draws the Ask Clavia tab's own on/off state (PaneTabs); unrelated to the skill library, context only |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: New Chat's own composer has a separate, hardcoded `SKILLS` list; it is not the Word pane's `AskScreen` and shares no code with it |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Word pane's Ask Clavia composer turns every extra button off (one row, no Skills, no Model Switcher), so typing "/" opens nothing; the fix needs the SDK version the pane does not carry yet. | legal-document.ask-in-pane.r.slash-opens-the-skill-library | fe:ask/copilotSettings.ts "no extra buttons — no Skills, no" · fe:ask/copilotSettings.ts "`actions: []` so none come back" · fe:ask/AskScreen.tsx "the model picker and skills" · fe:ask/AskScreen.tsx "buttons are left off" · fe:ask/AskScreen.tsx "need SDK 0.9.0" | no |
| t.02 | The Word pane's Ask Clavia tab, and the request document side pane's Ask Clavia tab built on it, both talk to the one agent, `clavia_agent` — the agent Pranshu Lakhotia attached the 14 legal skills to on 2026-11-14. | legal-document.ask-in-pane.r.clavia-answers-from-the-document | fe:data/wordAsk.ts "WORD_AGENT_ID = CLAVIA_AGENT_ID" · fe:clavia/assistant/agent.ts "CLAVIA_AGENT_ID = 'clavia_agent'" | yes |
| t.04 | With every composer button off (t.01), there is no "/" chip to pick a skill with, so nothing sends a skill id with a question today; the next question always carries none. | legal-document.ask-in-pane.r.a-picked-skill-is-loaded | fe:ask/copilotSettings.ts "`actions: []` so none come back" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the two json paths touched.json names for legal-document, `lastEdited.userId` and `signing.envelopeId`; neither names a skill, a chip or an agent id, so a skill pick leaves no trace in either | 0 |
| used-by | grepped the backend entities and automations touched.json lists for a used-by edge tied to a skill pick; a skill pick is never written, so nothing can hold a used-by edge to it | 0 |
| history | grepped for a history row a skill pick would write; legal-document.ask-in-pane.r.where-the-chat-is-kept keeps only the chat itself, nothing names the skill a turn carried | 0 |
| timer | grepped for a scheduled job reading the skill library or a picked skill; the menu opens synchronously on "/", with no poll or timer | 0 |
| shared-code | grepped every place that mounts `AskScreen` / `copilotSettings.ts`, and every other place the app offers a "skill" to pick from | 2 |
| copy | grepped for the skill library, or a picked skill, being duplicated into a template, a clone or a new version; nothing copies either | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | legal-document.ask-in-pane | legal-document.ask-in-pane | the same React module, `app/src/ask/AskScreen.tsx` and `app/src/ask/copilotSettings.ts`, not a stored field | turning the shared composer's actions on reaches both mounters: the Word add-in's own Ask tab (`app/src/word/WordPane.tsx`) and this slice's request document side pane Ask Clavia tab (`app/src/clavia/intake/DocAsk.tsx`); no book row yet says whether the Word add-in's own Ask tab gets the skill library too | none | fe:word/WordPane.tsx "lazyWithReload(() => import('@/ask/AskScreen'))" · fe:clavia/intake/DocAsk.tsx "lazyWithReload(() => import('@/ask/AskScreen'))" |
| h.02 | shared-code | legal-document.ask-in-pane | n/a | `app/src/clavia/chat/Composer.tsx`'s own `SKILLS` constant, not a stored field | nothing: New Chat's "/" skill picker is a separate, hardcoded list that imports nothing from `AskScreen` or `copilotSettings.ts`, so this slice's change reaches it in no way, and its six names ("Contract review" and on) are not the legal skills this request means | none | fe:clavia/chat/Composer.tsx "const SKILLS = ['Contract review'" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-document.ask-in-pane.r.slash-opens-the-skill-library | typing "/" at the start of a word opens the skill library under the box, narrowed as the person types, with an empty state and a call-fails state | the composer draws no menu at all: `actions: []` turns every extra button off, so "/" is plain text | missing-in-book |
| d.02 | t.04 | legal-document.ask-in-pane.r.a-picked-skill-is-loaded | picking a skill sends its id with the question, so Clavia loads it for that turn, shown as a "/name" chip | there is no chip and nothing is sent, because there is no composer action to pick a skill with | missing-in-book |

## 7. Already true?
Answer: no
- t.01: the composer that would need to open the skill library turns every extra action off today.
- t.04: with no skill-picker in the composer, no question today can carry a picked skill's id.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The shared composer (h.01) mounts in both the Word add-in's own Ask tab and this slice's request document side pane. Turning on the skill library in `copilotSettings.ts` reaches both. Is the change meant for both tabs, or only the request document's side pane that legal-document.ask-in-pane and screen.request-doc-ask.skill-library name? | no | t.01 |
