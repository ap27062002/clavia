---
id: proof-review.feat.repository-download-and-delete.round-2
kind: proof-review
slice: feat.repository-download-and-delete
reviewed_by: proof-reviewer-repo-canvas-r2-2026-11-20
round: 2
status: done
---

# Proof review: feat.repository-download-and-delete, round 2

Scope: slice.legal-request-side-and-level-access. `agree --slice` asks these 3 rows: delete-gone-for-good-takes-fields-import-and-file, delete-of-a-document-already-past-retention-leaves-nothing-for-the-run, list-row-shows-as-deleted-when-its-download-is-refused. Round 1 listed the same 3. F-2026-11-20-101853 logs that the two agreed rows were rewritten for pd1.01 and pd1.02 and set back to draft; both are reviewed again here.

Earlier findings: pd1.01 fixed (every name tagged; Ana, a Legal Senior, adds both from SharePoint so she owns them; Raj is a Viewer through Share; needs a second test user; queries by D1, I1 and F1 read before the delete as well as by name; the chip count is read before and after); pd1.02 fixed (tagged names; Ana uploads all 3 so she owns them and makes Raj a Viewer of each through Share; needs a second test user).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 10 |
| findings, blocking | 0 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-delete-gone-for-good-takes-fields-import-and-file | (1) the delete marks the row deleted and leaves it; (2) it takes the row but leaves the import or the stored file; (3) it clears the shared counterparty from the other document; (4) the chip keeps counting the gone document; (5) a screen still offers to bring it back | Ana owns both by her own SharePoint add, so her delete is the owner's; D1, I1 and F1 are read before the delete, so the stored checks look for exact ids, not only a name; Acme Corp <tag> is on both documents and the chip reads 2 before, so a right build must show 1 and keep it on Acme NDA <tag>; Raj, a Viewer of both, reloads after the message goes; tagged names keep other people's rows out | no: 0 rows for D1, 0 import rows for I1 or naming D1, no file at F1, Raj's list, search, switcher, the chip at 1 and Acme NDA <tag>'s Counterparty line catch each | pass |
| proof.repository-delete-of-a-document-already-past-retention-leaves-nothing-for-the-run | (1) the delete only marks the row and leaves it for the night's erase; (2) it leaves the import or the file; (3) a past-retention delete is refused; (4) the run errors on a gone document, or never reads the seeded state | both documents are uploaded so each is added Expired past its 7 years (End dates checked, else the row starts again); eraseNotBefore is written straight to the store as 2 days ago, said to stand for old data, so both are due; D1, F1, I1 and L1 are read before; the run is started by hand after the message goes; Orion SOW 2016 <tag> is the control that proves the run read the seeded state | no: the stored checks right after the message goes, the run erasing Orion and reading nothing of D1, and the search for <tag> catch each | pass |
| proof.repository-list-row-shows-as-deleted-when-its-download-is-refused | (1) the row vanishes with no trace; (2) the download is still served because the file is read before the delete check; (3) the refusal throws and the whole list stops drawing; (4) the row keeps offering Download | Ana owns Orbit SOW <tag> by her upload and made Raj a Viewer of all 3 through Share, so his stale list holds the row; neither reloads after the delete, so the refusal must come from the server; the 2 other rows are his own, tagged, so they show whether the rest of the list keeps working | no: "This document was deleted.", the row reading as deleted in its place, the menu with no Download, and the other 2 rows still drawing catch each | pass |

States rows: screen.repository-list deleted-item names rows 1, 2 and 3; screen.repository-delete-dialog's states are held by rows outside this slice and their n/a reasons are real. No picker of a linked record is opened by these rows.

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pd2.01 | proof.repository-delete-gone-for-good-takes-fields-import-and-file | weak-expected | the setup says the company SharePoint connection "holds" the two tagged PDFs but not who puts them there or that the run takes them off at the end, and SharePoint is shared data | say the run places Acme MSA <tag>.pdf and Acme NDA <tag>.pdf in the company SharePoint folder at its start and removes them when the row ends | no |
| pd2.02 | proof.repository-delete-gone-for-good-takes-fields-import-and-file | weak-expected | C is "at least 1, read at run time" but the row does not say what happens when extraction gives 0 custom fields; the row still proves the delete, since the fields live in the document row | add "and the row is run again from the start unless C is at least 1", as the other rows do for their read-back | no |
