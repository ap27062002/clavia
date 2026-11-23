---
id: proof-review.repository-list.extra-round-4
kind: proof-review-extra
slice: feat.repository-list
reviewed_by: proof-reviewer-lb926-extra4
round: extra-4
status: done
---

# Proof review: feat.repository-list, extra round 4

This is a fresh extra check after the 3-round cap. It reads one row only:
proof.repository-share-dialog-long-name-and-many-people-at-two-widths, which a writer changed to fix pr3.01 and pr3.02.
I wrote no row and build nothing. The row was read against share.md (r.the-dialog-lists-who-has-access,
r.invite-adds-viewers and the example ana-invites-meera), screens/part-6-vault.md (the dialog's controls and its
k. rows) and the states rows of screen.repository-share-dialog in prd/proofs.md.
`feature_proofs.py check prd --feature feat.repository-list --slice prd-work/slices/slice.legal-repository-document-certificate`
gives 0 on every P check (P20 to P30).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 2 |
| round 3 findings re-checked | 2 |
| findings, blocking | 0 |
| findings, not blocking | 2 |

## 2. The changed proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-share-dialog-long-name-and-many-people-at-two-widths | (a) the dialog is blank while its read is slow; (b) it stays on "Loading…" or goes blank when the read fails; (c) it shows a raw error, or "People with access (0)", on failure; (d) at 390 px the 11 chips grow with no wrap or scroll and push Invite, Back or Cancel out; (e) Invite writes only some of the 11, or writes the owner too; (f) the count leaves out the owner; (g) the error sticks: a second opening still shows "Couldn’t load who has access" until an Invite makes it read again | The first opening holds only the dialog's first read 2 seconds, then fails it, so both "until the read answers" and "if the read fails" are reached; the second opening has no hold. The window is set to 390 by 844 px before the second Share, and V2 to V12 are picked in the action, then the invite step is read and measured before Invite. The document is new, so sharedWith starts empty: walked with the rule and the example ana-invites-meera (owner counted), the list reads (12) after the 11, sharedWith holds exactly those 11 ids, and (13) after V1. Every control the row names exists on the screens page (row-more, row-share, invite-people, person-option, back, invite, close) | (a) to (c) no: "Loading…" in the hold, the error words after, and the fail-if for blank, raw error and (0); (d) no: chips, ×, Back, Cancel and Invite are measured at 390 px; (e) no: the stored read of exactly the 11 ids; (f) no: (12) then (13); (g) yes, but only a sticky-error build, which is not what pr3.01 or pr3.02 asked (prx4.01, not blocking) | pass |

## 3. Round 3 findings
| finding | fixed? | why |
|---|---|---|
| pr3.01 | yes | The 11-person pick is now in the action at 390 by 844 px. The invite step is read and each chip, ×, Back, Cancel and Invite is measured, and the fail-if names a cut or spilled chip, ×, Back, Cancel or Invite past the dialog or viewport. |
| pr3.02 | yes | The dialog's first read is held 2 seconds then failed, for that opening only. The row reads "Loading…" during the hold and "Couldn’t load who has access" after, the same words as the rule in share.md, and fails if blank, a raw error, or People with access (0). |

## 4. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| prx4.01 | proof.repository-share-dialog-long-name-and-many-people-at-two-widths | weak-expected | The second opening is not read before Invite people. A build that keeps the failed state and shows "Couldn’t load who has access" again on the next opening, until an Invite makes it read, still passes. | In the second opening, read the dialog before Invite people; screen: it reads "People with access (1)" with the owner and no error words | no |
| prx4.02 | proof.repository-share-dialog-long-name-and-many-people-at-two-widths | missing-state | The row now reaches the dialog's load error, but the states row `screen.repository-share-dialog | error` in prd/proofs.md names only the remove-fails and deleted-meanwhile rows. | Add this row to the error states row | no |
