---
slice: slice.legal-request-send-offers-every-version
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-send-offers-every-version
made_at: 2026-11-12T09:30:00Z
status: draft
slice_kind: bug
---

# Today: the Send dialog offers one version only, the latest that is not a comparison

Read on origin/main (3135ab78). The Send for signature dialog picked each document's version with
`sendableVersion`, which returned the latest version that is not a comparison, and the version pill
listed that one version alone. An older version, or a comparison, could not be sent, and a document
whose only version is a comparison could not be sent at all (`isSendable` needed a non-comparison
version).

## 1. The ask
> Send for Signature not working correctly

(Harshal Kotti, Atlas LB-595: only one version could be sent, and not always the latest. Apoorva
Ankit answered on the ticket that every version should be sendable, as the decided rule says.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-request.r.a-send-offers-every-version.only-the-latest | rule-differs | legal-request.r.a-send-offers-every-version | the dialog offered the latest non-comparison version alone |

Seeds given to find_touched.py: legal-request.r.a-send-offers-every-version.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-request | part-4-requests/legal-request/00-about.md | reads | the thing of the seed rule; its envelopes keep the version sent, shape unchanged | t.02 |
| legal-request.r.a-send-offers-every-version | part-4-requests/legal-request/00-about.md | reads | seed and gap row; the dialog must offer every version and send the one picked | t.01, t.02, t.03, t.04 |
| legal-request.x.every-version-is-on-the-send-pill | part-4-requests/legal-request/00-about.md | reads | added by reader: the rule's example, the pill lists v3 (a comparison), v2 and v1 | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/sendSignature.ts | n/a | n/a | yes | which versions may go, the first pick, and what is sent |
| fe:clavia/intake/SendForSignatureDialog.tsx | n/a | n/a | yes | the version pill and its list |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | opens the dialog with its first pick |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | yes | Legal Intake \| Signing v18, live: op send takes any `v` from 1 to the number of versions |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The version pill lists every version, comparisons too, newest first. | legal-request.r.a-send-offers-every-version | fe:clavia/intake/SendForSignatureDialog.tsx "every version may go, comparisons too, newest first" | yes |
| t.02 | A document with any version, a comparison alone included, may be sent unless it is locked, out or signed. | legal-request.r.a-send-offers-every-version | fe:clavia/intake/sendSignature.ts "!d.locked && d.versions.length > 0 && d.signing !== 'out' && d.signing !== 'signed'" | yes |
| t.03 | The version sent is the version's place in the list, as Compare and Open in Word send it. | legal-request.r.a-send-offers-every-version | fe:clavia/intake/sendSignature.ts "return v.position ?? v.n ?? i + 1" | yes |
| t.04 | The dialog starts at the version on screen when it opens on the document shown, else at the latest, which follows a version added while it is open. | legal-request.r.a-send-offers-every-version | fe:clavia/intake/sendSignature.ts "latest: shown == null" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | `legal_request.envelopes[].docs[].v` stores the version sent; its shape is unchanged | 0 |
| used-by | grep for sendableVersion, firstPick, isSendable in app/src: sendSignature.ts, SendForSignatureDialog.tsx, RequestPage.tsx and the test | 0 |
| history | the send's history row is written by Legal Intake \| Signing, unchanged | 0 |
| timer | none | 0 |
| shared-code | numberAt is the same convention compareRun.ts and Open in Word use | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no (t.01, t.02, t.03, t.04)
- On origin/main the pill offered one version. Checked on localhost against orbit UAT, branch next to main: RQ-2052 One-way NDA offers v3, v2, v1 on the branch and v2 alone on main; v1 sent while v3 is the latest stored `docs: [{v: 1}]`, then voided.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open. The signing lock is still the document's own flag, so a second version of a document waits until its first envelope ends; the book wants the version sent locked alone (legal-document.r.the-signing-lock-covers-the-version-sent). That is its own gap, f.2026-11-09-the-signing-lock-locks-every-version-in-code, overlapping LB-561, and not this slice.
