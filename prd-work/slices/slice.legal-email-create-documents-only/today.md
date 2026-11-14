---
slice: slice.legal-email-create-documents-only
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-email-one-page
made_at: 2026-11-14T11:10:43Z
status: draft
slice_kind: feature
book_change: chg.2026-11-14.email-outlook-picks-documents-only
skill_version: git:a264ba28 files:829bc25f
---

# Today: Email with Outlook is one page of documents, and the draft opens with only the attachments

Read on main's code, before the change. The modal (fe:clavia/intake/EmailWithOutlook.tsx) has two steps. Compose
shows Subject, Attach, the "What changed, for them" panel and a Message drafted by Clavia, with Cancel and Review.
Review shows From, a typed To, the subject, the message and the files, with Back and Open in Outlook. Open in Outlook
sends the typed To, the subject and the message to `Legal Email | Create` (be:6ae729e16db84f2d754854ee, version 3 on
disk), which refuses nobody in To and an empty subject. The book change chg.2026-11-14.email-outlook-picks-documents-only
already wants one page of documents with Cancel and Open in Outlook, and a draft with only the attachments. So every
row this slice builds is in the book, and the code must follow it. The frontend change is this slice's PR; the two
refusals in `Legal Email | Create` are owed by the backend team, outside this PR (o.01).

## 1. The ask
> From this email with Outlook, modal, I only want to keep attachments. I want to remove the summary part. I want to remove the message part. I want to remove the subject part. And on this page itself, the button that appears at the bottom should be cancelled. Or open in Outlook directly. There should not be any next step for this modal. First page itself should have a open in Outlook button with cancel button.

(Harshal Kotti, 2026-11-14, saved at prd-work/pm/request-2026-11-14-email-outlook-attachments-only.md.)

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: legal-email.create.r.the-modal-picks-documents, legal-email.create.r.the-modal-picks-documents-and-a-summary, legal-email.create.r.the-handoff-opens-a-draft-in-outlook, legal-email.create.r.what-the-body-carries, legal-email.create.k.empty, legal-email.create.k.bad-input, legal-email.f.to, screen.request-page.email-outlook, screen.request-page.email-compose-review, screen.request-page.email-review-back, screen.request-page.email-review-open-in-outlook, screen.request-page.email-cancel, screen.request-page.email-backdrop.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-email.create.r.the-modal-picks-documents | part-4-requests/legal-email/create.md | changes | seed; the book change added it, and the modal today has two steps, a subject, a summary panel and a message | t.01, t.02, t.03, t.04 |
| legal-email.create.r.the-modal-picks-documents-and-a-summary | part-4-requests/legal-email/create.md | changes | seed; the book change set it to removed, and the modal still draws the summary panel it named | t.02 |
| legal-email.create.r.the-handoff-opens-a-draft-in-outlook | part-4-requests/legal-email/create.md | changes | seed; the draft today carries a To, a subject and a message, and Create refuses no To and an empty subject | t.07, t.14, t.15, t.17 |
| legal-email.create.r.what-the-body-carries | part-4-requests/legal-email/create.md | changes | seed; the body today is the message Clavia drafts | t.03, t.07, t.16 |
| legal-email.create.k.empty | part-4-requests/legal-email/create.md | changes | seed; with nothing ticked Review is off today, and Create refuses no attachment | t.05, t.18 |
| legal-email.create.k.bad-input | part-4-requests/legal-email/create.md | changes | seed; the modal today takes typed input (subject, message, To) and checks the addresses | t.06, t.08 |
| legal-email.f.to | part-4-requests/legal-email/00-about.md | changes | seed; To today holds the typed addresses, and the stored object requires none | t.07, t.19 |
| screen.request-page.email-outlook | screens/part-4-requests.md | changes | seed; the icon opens the two-step modal today | t.01, t.12 |
| screen.request-page.email-compose-review | screens/part-4-requests.md | changes | seed; Review is drawn on compose today | t.05 |
| screen.request-page.email-review-back | screens/part-4-requests.md | changes | seed; Back is drawn on Review today | t.06 |
| screen.request-page.email-review-open-in-outlook | screens/part-4-requests.md | changes | seed; Open in Outlook is on the Review step today and waits on a typed To | t.06, t.07 |
| screen.request-page.email-cancel | screens/part-4-requests.md | changes | seed; Cancel asks Discard this email? once anything was typed, and Esc on Review goes back | t.09 |
| screen.request-page.email-backdrop | screens/part-4-requests.md | changes | seed; the book change named it; the backdrop already does nothing | t.10 |
| legal-email.create.x.the-modal-is-one-page-of-documents | part-4-requests/legal-email/create.md | changes | named by legal-email.create.r.the-modal-picks-documents; the book change added it; the first tick already matches it | t.11, t.01 |
| legal-email.create.x.nothing-ticked-nothing-opens | part-4-requests/legal-email/create.md | changes | named by legal-email.create.r.the-modal-picks-documents; the book change added it; the Attach count already matches it | t.13, t.05 |
| q.legal-email-the-modal-offers-a-summary | part-4-requests/legal-email/create.md | changes | named by legal-email.create.r.the-modal-picks-documents; the book change added it, answered | t.02 |
| q.legal-email-what-the-handed-off-body-carries | part-4-requests/legal-email/create.md | changes | named by legal-email.create.r.what-the-body-carries; the book change answered it | t.03 |
| legal-email.create.r.writes-the-draft-created-line | part-4-requests/legal-email/create.md | changes | added by reader: its toast and thread line name the first recipient, and the code adds " to " and a name with no branch for nobody, which the handoff rule now allows | t.20 |
| dec.2026-11-14.the-email-modal-picks-documents-only | decisions/dec.2026-11-14.the-email-modal-picks-documents-only.md | reads | named by the four seed rules; the agreed decision behind them | n/a: the decision itself does not change |
| legal-email | part-4-requests/legal-email/00-about.md | reads | thing of every seed row | n/a: the thing row is not changed |
| legal-email.create | part-4-requests/legal-email/create.md | reads | action of the seed rules and cases | n/a: the action page's front matter is not changed by this slice |
| legal-email.create.x.the-body-above-the-summary | part-4-requests/legal-email/create.md | reads | named by legal-email.create.r.what-the-body-carries | n/a: the example already says the body is empty, as its rule does |
| legal-email.create.x.the-draft-opens-in-outlook | part-4-requests/legal-email/create.md | reads | named by legal-email.create.r.the-handoff-opens-a-draft-in-outlook | n/a: the example already says what the rule says |
| legal-email.create.x.the-modal-asks-for-no-address | part-4-requests/legal-email/create.md | reads | named by legal-email.create.r.the-modal-picks-documents-and-a-summary | n/a: an example of a removed rule, kept as the record |
| legal-email.f.attachments | part-4-requests/legal-email/00-about.md | reads | named by three seed rules | n/a: the attachments stay as they are stored today (t.17) |
| legal-email.f.message | part-4-requests/legal-email/00-about.md | reads | named by three seed rules | n/a: the field is not in the book change; it stays a stored field, empty once the frontend sends no message |
| q.legal-email-outlook-prepares-and-sends | part-4-requests/legal-email/create.md | reads | named by legal-email.create.r.the-handoff-opens-a-draft-in-outlook | n/a: answered on 2026-11-11, and this slice does not change its answer |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | yes | the legal_email object: to, subject and message are plain fields and its required list is empty |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: Legal Intake \| Create Request writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: Legal Intake \| Update Field writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: Legal Intake \| Update Draft writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: Legal Intake \| Add Note writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: Legal Intake \| Change Deal Team writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: Legal Document \| Add writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: Legal Document \| Compare writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: Legal Document \| Change writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: Legal Intake \| Signing writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: Legal Document \| Approval writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_0.json | 0 | 0 | no | skipped: Legal Intake \| Settings writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: Legal Document \| Save Version writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: Legal Intake \| After Turn writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: LB \| contract.open_from_request writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: Legal Intake \| Create Request (gated) writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: Legal Intake \| Check Details writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: Legal Intake \| Route Request writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: Legal Intake \| QA test records (test only) writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: Legal Intake \| Mask at completion writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: Legal Intake \| Delete Request writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: Legal Intake \| Show Request writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: Legal Intake \| Refresh Summary writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: Legal Document \| SharePoint writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6ae729e0bd879d1920d2a88d_0.json | 0 | 0 | yes | Legal Email \| Outlook: op draft passes to, subject and message straight to the connector's draft action, with the files |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | yes | Legal Email \| Clean Copy: one Word file per document and version (documentId, fileName, version); takes no To, subject or message |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | yes | Legal Email \| What Changed: the "What changed, for them" panel's bullets per ticked version, cached on the version; the modal is its only caller |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | yes | Legal Email \| Create: who may, then refuses no To, a bad address, an empty subject and no attachment; writes the row, makes clean copies, makes the draft, writes the toast and the Draft created line |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | yes | Legal Email \| Check: once Outlook shows the draft sent, copies Outlook's own recipients to sentTo and names them in the emailed lines |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | yes | Legal Email \| Sync: every 2 minutes runs Check on each watched legal_email row; reads no To or subject |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | yes | Legal Email \| Reply To Version: reads replyIds and attachments of a row; not To, subject or message |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: Legal Document \| Editor Sync writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: Legal Document \| Record Edit writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: Legal Document \| Word Clash writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: Legal Document \| Sync Now writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: Legal Intake \| DocuSign actions writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: Legal Document \| Word Add-in writes legal_request, legal_document or legal_intake_settings, which Create only reads; a grep finds no legal_email and no Email with Outlook call in it, and nothing in this change touches what it writes |
| fe:clavia/intake/EmailWithOutlook.tsx | n/a | n/a | yes | the modal: compose step (Subject, Attach, What changed panel, Message, Cancel and Review) and Review step (From, typed To, Back, Open in Outlook) |
| fe:data/callables.ts | n/a | n/a | yes | LEGAL_EMAIL_CREATE: passes requestId, documentId, to, subject, message and attachments to Legal Email \| Create |
| pm:answers.md | n/a | n/a | yes | the PM answers, not code: source of the book rows; no claim cites it |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: draws the Outlook icon for the assignee or an admin and mounts the modal with create and whatChanged |
| fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx | n/a | n/a | yes | added by reader: mounts the same modal from the document artifact, with the same props |
| fe:data/intakeActions.ts | n/a | n/a | yes | added by reader: useEmailCreate sends to, subject, message and attachments to the callable |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Outlook icon opens a modal of two steps, and it opens on the compose step. | screen.request-page.email-outlook | fe:clavia/intake/RequestPage.tsx "onClick={() => setEmailing(true)}" · fe:clavia/intake/EmailWithOutlook.tsx "return stage === 'compose' ? (" | no |
| t.02 | The compose step always draws the "What changed, for them" panel, and asks Legal Email \| What Changed for its bullets on open and on every tick or version change. | legal-email.create.r.the-modal-picks-documents | fe:clavia/intake/EmailWithOutlook.tsx "What changed, for them" · fe:clavia/intake/EmailWithOutlook.tsx "const whatChangedRef = useRef(whatChanged)" | no |
| t.03 | The compose step has a Message box, drafted by Clavia from the ticks and the panel's bullets until the person types in it. | legal-email.create.r.what-the-body-carries | fe:clavia/intake/EmailWithOutlook.tsx "const text = body ?? draftBody(from.name, items, draftOf, requestKey)" | no |
| t.04 | The compose step has a Subject field, drafted from the ticks until the person types in it. | legal-email.create.r.the-modal-picks-documents | fe:clavia/intake/EmailWithOutlook.tsx "onChange={(e) => setSubject(e.target.value)}" | no |
| t.05 | The compose footer is Cancel and Review; Review is off unless a document is ticked, the subject is not empty and the typed message names nothing unattached. | screen.request-page.email-compose-review | fe:clavia/intake/EmailWithOutlook.tsx "const canReview = items.length > 0 && !!subj.trim() && !stale.length" · fe:clavia/intake/EmailWithOutlook.tsx "disabled={!canReview} onClick={() => setStage('review')}" | no |
| t.06 | Open in Outlook is drawn only on the Review step, beside Back, and is off until the typed To holds at least one address and nothing that is not one. | screen.request-page.email-review-open-in-outlook | fe:clavia/intake/EmailWithOutlook.tsx "const canOpen = typed.to.length > 0 && !typed.bad.length" · fe:clavia/intake/EmailWithOutlook.tsx "onClick={() => setStage('compose')}" | no |
| t.07 | Open in Outlook sends Legal Email \| Create the typed To, the subject and the drafted or typed message with the attachments. | legal-email.create.r.the-handoff-opens-a-draft-in-outlook | fe:clavia/intake/EmailWithOutlook.tsx "to: typed.to.map((email): EmailRecipient => ({ name: email, email, kind: 'external' }))," · fe:clavia/intake/EmailWithOutlook.tsx "message: text," | no |
| t.08 | The modal takes typed input: a typed To word that is not an address shows an inline error naming it. | legal-email.create.k.bad-input | fe:clavia/intake/EmailWithOutlook.tsx "not an email address." | no |
| t.09 | Cancel and × ask "Discard this email?" once the subject, the message or To was typed; Esc on Review goes back to compose instead of closing. | screen.request-page.email-cancel | fe:clavia/intake/EmailWithOutlook.tsx "const leave = () => (edited && !draftLink ? setDiscard(true) : close())" · fe:clavia/intake/EmailWithOutlook.tsx "stage === 'review' ? setStage('compose')" | no |
| t.10 | A click on the dimmed page behind the modal does nothing (backdrop={false}); only Cancel, × or Esc act. | screen.request-page.email-backdrop | fe:clavia/intake/EmailWithOutlook.tsx "a click outside does nothing" | yes |
| t.11 | On open, the document being read is ticked at the version on screen, else its latest. | legal-email.create.x.the-modal-is-one-page-of-documents | fe:clavia/intake/EmailWithOutlook.tsx "const v = d ? defaultVersion(d, at) : undefined" | yes |
| t.12 | The Outlook icon is drawn only for the request's assignee or a legal admin. | screen.request-page.email-outlook | fe:clavia/intake/RequestPage.tsx "canEmail(signedIn, r.assignee_user_id)" | yes |
| t.13 | Attach shows how many of the request's documents are ticked, "0 of 2" with none. | legal-email.create.x.nothing-ticked-nothing-opens | fe:clavia/intake/EmailWithOutlook.tsx "{`${items.length} of ${docs.length}`}" | yes |
| t.14 | Legal Email \| Create refuses a call with nobody in To. | legal-email.create.r.the-handoff-opens-a-draft-in-outlook | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json "if (!to) return fail('Pick at least one person to send it to.')" | no |
| t.15 | Legal Email \| Create refuses a call with an empty subject. | legal-email.create.r.the-handoff-opens-a-draft-in-outlook | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json "if (!str(p.subject)) return fail('The subject is empty.')" | no |
| t.16 | Legal Email \| Create puts the message it is sent into the draft as is, and adds no wording of its own; an empty message gives an empty body. | legal-email.create.r.what-the-body-carries | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json "{{ n_start.outputs.message }}" | yes |
| t.17 | Legal Email \| Create stores To, the subject and the message as sent, and the ticked versions, and puts nothing else in the draft; Legal Email \| Outlook passes To straight to the connector's draft. | legal-email.create.r.the-handoff-opens-a-draft-in-outlook | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json "subject: str(p.subject), message: str(p.message)" · be:entities/WORKFLOW_DEFINITION/6ae729e0bd879d1920d2a88d_0.json "{{ n_start.outputs.to }}" | yes |
| t.18 | Legal Email \| Create refuses a call with no document attached. | legal-email.create.k.empty | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json "if (!asked) return fail('Attach at least one document.')" | yes |
| t.19 | The legal_email object requires no field, so a row with an empty To list is stored. | legal-email.f.to | be:entities/ENTITY_TYPE/legal_email_0.json "\"required\": []" | yes |
| t.20 | Joined with t.14: the toast and the thread's "Draft created" line always add " to " and the first recipient's name, with no branch for nobody; today To is never empty, but with nobody in To they would read "a draft to " and "Draft created: MSA v4 to ". | legal-email.create.r.writes-the-draft-created-line | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json "toast: 'Opened in Outlook as a draft to ' + names" · be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json "what: 'Draft created: ' + docs + ' to ' + names" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the four JSON paths in touched.json, all on legal_email: `to[].userId`, `attachments[].docId`, `createdBy.userId` and `replyIds[]`. Read where Create writes each. `createdBy.userId` (the presser, "createdBy: who") and `replyIds[]` (written by Check, read by Reply To Version, "asList(em.replyIds)") do not change with this slice | 2 |
| used-by | grep in app/src for LEGAL_EMAIL_CREATE, useEmailCreate, EmailWithOutlook and the What Changed call: the modal is mounted by RequestPage.tsx and RequestDocumentArtifact.tsx; whatChanged is called only by the modal; EmailWithOutlook.test.ts imports addressesOf, draftBody, draftSubject and staleMentions, which go with the step | 1 |
| history | read Create's Draft created line and Check's emailed lines; the book's legal-email.history.activity-line copies legal-email.f.to | 1 |
| timer | Legal Email \| Sync runs Check every 2 minutes on each watched row; it reads status and internetMessageId, never To, subject or message | 0 |
| shared-code | one modal component serves the request page and the document artifact | 1 |
| copy | grep for the subject and message the row keeps: only Create writes them, and nothing reads them back on a screen; the backend doc legal-email.md still says Create refuses an empty To (a doc, not code) | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-email | user | `to[].userId` | with nobody in To the list is empty, so no user id is kept; nothing reads it for this action, and Check keeps Outlook's own recipients in sentTo once sent | legal-email.f.to | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json "to: to.collect { [name: str(it.name), email: str(it.email), userId: str(it.userId)" |
| h.02 | json | legal-email | legal-document | `attachments[].docId` | nothing: the ticked documents and versions are written as today | legal-email.f.attachments | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json "attachments: items.collect { [docId: it.documentId" |
| h.03 | used-by | Email with Outlook modal | Legal Email \| What Changed | the panel's call | the modal is What Changed's only caller in app/src; with the panel gone the automation and the whatChanged cache it writes on each version have no caller left | legal-email.create.r.the-modal-picks-documents | fe:clavia/intake/EmailWithOutlook.tsx "const whatChangedRef = useRef(whatChanged)" |
| h.04 | history | legal-email | legal-activity | the Draft created and emailed lines | the Draft created line names "to" and the first recipient (see t.20); once sent, Check names Outlook's recipients in the emailed lines and keeps them in sentTo, so the thread still says who it went to | legal-email.history.activity-line | be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json "set('sentTo', to)" |
| h.05 | shared-code | request page and document artifact | the one modal | EmailWithOutlook.tsx | a change to the modal reaches both places; both pass the same create and whatChanged props, so whatChanged must leave both | screen.request-page.email-outlook | fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "import EmailWithOutlook from '@/clavia/intake/EmailWithOutlook'" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.request-page.email-outlook | opens one page of documents | opens a two-step modal on compose | wrong-fact |
| d.02 | t.02 | legal-email.create.r.the-modal-picks-documents | no AI summary | draws the What changed panel and calls What Changed | wrong-fact |
| d.03 | t.03 | legal-email.create.r.what-the-body-carries | the body is empty | the body is the message Clavia drafts | wrong-fact |
| d.04 | t.04 | legal-email.create.r.the-modal-picks-documents | no subject | a drafted Subject field | wrong-fact |
| d.05 | t.05 | screen.request-page.email-compose-review | gone: no Review step | Review on compose, gated on a tick, a subject and the message | wrong-fact |
| d.06 | t.06 | screen.request-page.email-review-open-in-outlook | on the one page beside Cancel, off only while nothing is ticked or the draft is being made | on the Review step beside Back, off until a typed To | wrong-fact |
| d.07 | t.07 | legal-email.create.r.the-handoff-opens-a-draft-in-outlook | no recipient, an empty subject and an empty body | sends the typed To, the subject and the message | wrong-fact |
| d.08 | t.08 | legal-email.create.k.bad-input | n/a: no typed input | typed To with an address check | wrong-fact |
| d.09 | t.09 | screen.request-page.email-cancel | closes at once, no Discard this email? | asks to discard once anything was typed; Esc on Review goes back | wrong-fact |
| d.10 | t.14 | legal-email.create.r.the-handoff-opens-a-draft-in-outlook | Create takes a draft with no To | Create refuses nobody in To | wrong-fact |
| d.11 | t.15 | legal-email.create.r.the-handoff-opens-a-draft-in-outlook | Create takes an empty subject | Create refuses an empty subject | wrong-fact |
| d.12 | t.20 | legal-email.create.r.writes-the-draft-created-line | the toast names the first recipient when there is one | always adds " to " and a name, empty with nobody | wrong-fact |

## 7. Already true?
Answer: part
- Already true: the backdrop does nothing (t.10), the first tick is the document on screen (t.11), the icon is gated (t.12), the Attach count (t.13), Create adds no wording and takes no unticked document (t.16, t.17, t.18), and an empty To list can be stored (t.19).
- Not true: two steps, a summary, a subject, a message and a typed To (t.01 to t.09), and Create refuses no To and an empty subject (t.14, t.15).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The backend change is owed by the backend team and is out of this PR: Legal Email \| Create must take no To and an empty subject, and its toast and Draft created line must not end in " to " with nobody. Decided already by dec.2026-11-14.the-email-modal-picks-documents-only. Whether the Outlook connector's draft action takes an empty toRecipients and subject is not yet tried; the book says Outlook does. | no | t.14, t.15, t.20 |
| o.02 | Until the backend change ships, the one-page modal's Open in Outlook is refused by Create ("Pick at least one person to send it to."). Does the frontend PR wait for it, or ship first? | no | t.07, t.14 |
| o.03 | With the panel gone, Legal Email \| What Changed and its per-version cache have no caller: keep them for later, or retire them in the backend. | no | t.02 |
