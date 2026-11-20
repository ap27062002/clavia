---
id: proof-review.feat.repository-download-and-delete.round-1
kind: proof-review
slice: feat.repository-download-and-delete
reviewed_by: proof-reviewer-repo-canvas-r1-2026-11-20
round: 1
status: done
---

# Proof review: feat.repository-download-and-delete, round 1

Scope: slice.legal-request-side-and-level-access. The brief named the draft row proof.repository-delete-of-a-document-already-past-retention-leaves-nothing-for-the-run; `agree --slice` also asks the 2 rows already agreed that prove rules of this slice (it writes all 3 again), so all 3 are reviewed.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 7 |
| findings, blocking | 2 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-delete-of-a-document-already-past-retention-leaves-nothing-for-the-run | (1) the delete only marks the row and leaves it for the night's erase; (2) the delete takes the row but leaves the import or the stored file; (3) the delete of a past-retention document is refused; (4) the erase run errors on a document that is gone, or never reads the seeded state at all | both documents are uploaded so each is added Expired and past its 7 years (End dates 30 Jun 2017 and 30 Sep 2017, checked, else the row starts again); the add sets eraseNotBefore 24 hours ahead, so the test writes it straight to the store as 2 days ago, saying it stands for old data, which puts both in s.past-retention and due; D1, F1 (at least 1), I1 and L1 are read before the delete; the run is started by hand after the message goes; Orion SOW is the control that proves the run read the seeded state | no: the stored checks of D1, I1 and L1 right after the message goes, the run reading nothing of D1 while it erases Orion, and the search for <tag> catch each | pass |
| proof.repository-delete-gone-for-good-takes-fields-import-and-file | (1) a right build fails: the run-time query counts rows named "Acme MSA" across the shared tenant, so any other "Acme MSA" fails it; (2) the delete is refused because Ana is neither the owner nor a Legal Admin, which the setup never makes her | the setup says "Acme MSA" is Active with 3 custom fields, a SharePoint import and a PDF, and "Acme NDA" shares Acme Corp, but not how either is made, who owns them, or which team Ana and Raj are in; the names carry no run tag | yes: see pd1.01 | fix |
| proof.repository-list-row-shows-as-deleted-when-its-download-is-refused | (1) a right build fails or the row cannot run: nobody makes "Orbit SOW", owns it, or makes Raj able to see it; (2) Ana's delete is refused because she is not shown to be the owner or a Legal Admin; (3) a second signed-in person with no `needs a second test user` | the setup says "Orbit SOW" is on both Ana's and Raj's lists with no reload, and two other rows are on Raj's list, with no names tagged, no team for either person and no way the documents were made | yes: see pd1.02 | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pd1.01 | proof.repository-delete-gone-for-good-takes-fields-import-and-file | seeded-wrong | the setup names "Acme MSA" and "Acme NDA" with no run tag, does not say how they are made (the SharePoint import, the 3 custom fields), never makes Ana their owner or a Legal Admin (legal-repository-document.r.viewer-and-editor: only they may delete), places neither Ana nor Raj in a team, and Raj signs in without `needs a second test user`. The 0-row query by name fails a right build when anyone else holds an "Acme MSA", and the row cannot run on a shared tenant | add the <tag> to every name; Ana (Legal Seniors) adds both from SharePoint so she owns them, and fills 3 custom fields on Acme MSA <tag>; place Raj in a Legal team and make him a Viewer, or set General access Everyone, so his list could show it; add `needs a second test user`; query by D1 read before the delete as well as by name | yes |
| pd1.02 | proof.repository-list-row-shows-as-deleted-when-its-download-is-refused | not-runnable | brother of pd1.01: "Orbit SOW", "Acme MSA" and "Birch Labs NDA" are untagged and never made; nobody owns Orbit SOW, so Ana's Delete is not shown to be hers, Raj has no way to see it, no person is placed in a team, and Raj's second session has no `needs a second test user` | add the <tag>; Ana (Legal Seniors) uploads Orbit SOW <tag> so she owns it and invites Raj (Legal Juniors) as a Viewer through Share; Raj's 2 other rows are documents he can see, made the same way; add `needs a second test user` | yes |
