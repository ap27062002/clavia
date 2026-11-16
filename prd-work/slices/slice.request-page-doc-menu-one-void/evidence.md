# Evidence: slice.request-page-doc-menu-one-void (LB-890)

Run 2026-11-16 on http://localhost:5262 (branch lb-890-void-menu, live UAT backend, no mock data), signed in as the test user, window 1440x900.
The book has no proof rows for this slice: its rows are screen rows (check_ui_evidence --before-build: "every row of the slice is agreed").
Nothing was voided or changed; only the menus were opened. The screenshot is on Atlas LB-890.

| row | address | expected | seen | result | attachment |
|---|---|---|---|---|---|
| screen.request-page.doc-menu-void-signature | /intake/RQ-2097 (Overview, Mutual NDA ⋯, out for signature) | one void, Void and Edit; no Void signature request | Open in Word (read only) \| Download \| Upload a New Version \| Void and Edit \| Send for Signature \| Remind signers \| Change signer… \| Compare \| Rename \| Delete | pass | Atlas LB-890 comment |
| screen.request-page.doc-menu-void-and-edit | /intake/RQ-2097?tab=documents (Mutual NDA ⋯) | Void and Edit shows while out for signature | Open in Word (read only) \| Download \| Upload a New Version \| Void and Edit \| Send for Signature \| Remind signers \| Change signer… \| Compare \| Rename \| Delete | pass | Atlas LB-890 comment |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | a document never sent for signature (no envelope) | /intake/RQ-2110?tab=documents, first document ⋯ | /intake/RQ-2097?tab=documents, Mutual NDA ⋯ (envelope out) | never sent: Open in Word \| Download \| Upload a New Version \| Send for Signature \| Compare \| Rename \| Delete (no void); out: Void and Edit only | pass |
| selector | the request page's tab picks which list draws the menu (Overview's Recent Documents, the Documents tab) | Overview tab, RQ-2097 | Documents tab, RQ-2097 | the same menu on both, with one void | pass |

Unit tests: `npx vitest run src/clavia/intake/envelopeCard.test.ts` 33 passed; `tsc -b` clean.
