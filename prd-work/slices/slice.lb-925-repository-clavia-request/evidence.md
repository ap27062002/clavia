# LB-925 evidence: a Clavia document's Request line

Run 2026-11-20, local dev server (`app/`, branch feat/lb-925-clavia-request-field) proxied to
qa.unifyapps.com, where the backend is live (Pranshu Lakhotia, uacode #63763: `Legal Repository |
Get` v31, Import v41, Check v55). Signed in as the QA Legal user (Legal Admin: app Admin and Teams
by Roles Admin roles). Earlier run 2026-11-19 against UAT (no backend yet) saw the same "—" state.

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-a-clavia-document-shows-its-request-as-a-link | — | as the row in prd/proofs.md | blocked: the row lands its own document through a real signed request and runs it as Ana (owner), Meera (Legal Admin) and Sam (Viewer); QA has one signed-in Legal Admin here and no way from this session to sign the planted request or sign in as the other readers. Spot check below passed for a Legal Admin. | - | blocked | - |
| proof.repository-details-an-older-clavia-document-shows-a-dash-for-request | — | as the row in prd/proofs.md | blocked: the row seeds "Kestrel MSA <tag>" and "Alpen NDA <tag>" straight into the QA store; this session has no QA backend tools (its UnifyApps Headless folder is bound to UAT). Spot check below passed on existing older documents. | - | blocked | - |
| proof.repository-details-no-access-to-the-request-shows-a-message | — | as the row in prd/proofs.md | blocked: needs a non-admin Legal test user on QA, and Get's requestCanOpen still follows the old read rule until the backend applies dec.2026-11-19.only-a-legal-admin-reads-every-request | - | blocked | - |

Spot checks on existing QA data (not the agreed rows):

| check | address | seen | backend call | result |
|---|---|---|---|---|
| a Clavia document that landed with its request | /repository/e_6afee884d0326027f794c947 | Counterparty \| Set \| Type \| Other \| Status \| Active \| End date \| Set \| Request \| RQ-1751 \| Source \| Clavia \| Last updated \| 19 Nov 2026 — `<a href="/intake/RQ-1751" target="_blank" rel="noopener noreferrer">` with the clip; the press opened a new tab at /intake/RQ-1751 ("test_repo_2 · RQ-1751 · From Rohith"), the first tab stayed on the document | Get through the local proxy to qa.unifyapps.com | pass |
| an older Clavia document | /repository/e_6afb49a888908e1b3b8a4c58 | Counterparty \| Acme \| Type \| Mutual NDA \| Status \| Active \| End date \| Set \| Request \| — \| Source \| Clavia \| Last updated \| 17 Nov 2026 (no link) | same | pass |
| an uploaded document | /repository/e_6affdb585c8d145c95cc4703 | Counterparty \| QA Harbor Test Systems Inc \| QA Lumen Test Ltd \| Type \| MSA \| Status \| Active \| End date \| 30 Nov 2028 \| Source \| Device upload \| Last updated \| 20 Nov 2026 (no Request line) | same | pass |

Also seen "—" on two more older Clavia documents: /repository/e_6af98727557699707fe15756 (Mutual_NDA_v1, 15 Nov) and /repository/e_6af8bd87557699707fbc1a98 (Data Processing Addendum, 16 Nov).

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | a Clavia document with no request stored (landed before 19 Nov), and one that landed with its request | /repository/e_6afb49a888908e1b3b8a4c58 → "—" | /repository/e_6afee884d0326027f794c947 → RQ-1751 link | "—" with no link; RQ-1751 link opening a new tab | pass |
| selector | the list's Source filter picks which document opens: Clavia, then Device upload | /repository?source=clavia → Clavia documents | /repository?source=device-upload → uploaded document | Request line on Clavia documents only | pass |

Unit and DOM: `npx vitest run src/data/repository.test.ts src/clavia/repository/` 28 files, 339 tests pass. `npx tsc -b` clean.

## 2026-11-26: backend read rule merged

Pranshu Lakhotia merged the narrowed `requestCanOpen` to uacode main on 25 Nov (uacode #65870):
true for a Legal Admin, or when the request is assigned to the reader, they raised it, or they
are on its Deal Team (dec.2026-11-19.only-a-legal-admin-reads-every-request,
dec.2026-11-25.a-legal-requester-and-the-deal-team-read-their-request). "Shared with the reader"
is not built, because Clavia has no request sharing yet
(q.legal-request-what-sharing-a-request-with-a-lawyer-means).

The no-access row is no longer blocked by the backend. It is still blocked on a run: it needs a
non-admin Legal user on QA who is not on the request, signed in. Not run in this session (no
password for the QA test users here).

Branch brought up to main (merge a960fac12). `npx tsc -b` clean; `npx vitest run src/data/repository.test.ts
src/clavia/repository/` 32 files, 399 tests pass; full suite 4426 pass, 2 docxView timing tests
flaky under load (pass alone, untouched here). `check.py prd` exits 0.
