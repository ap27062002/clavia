# Routing, Repository run, round 3 (2026-11-13, after the review fix round)

Check output: `prd-work/check/round-repository-3.txt`, exit 1. The 7 blocking lines are the ones in
round 2 and on main (60295f43), with the same items, compared one by one. Nothing new blocks.

| check id | failing id | page | owner | sent |
|---|---|---|---|---|
| K83 1, K92 1, K87 1, INV1 50, INV2 47, INV3 1, INV4 1 | as in rounds 1 and 2 | other parts | not this run | no: there on main |
| report: R15 | conv.messages.r.where-and-how-long-a-message-shows, an old id still used; use conv.messages.r.repository-messages-copy-intakes | screens/part-6-vault.md | repository-import-writer | yes |
| report: R32 (2) | add-signed-in-clavia.md:37 quotes the sync's `deploymentNotes`; :38 quotes `Legal Intake, DocuSign`'s `description` | part-6-vault/legal-repository-import/add-signed-in-clavia.md | repository-import-writer | yes: quote a running line beside it, or keep it by the coordinator's call |
| report: R32 (1) | 00-about.md:322 quotes the sync's `deploymentNotes` | part-6-vault/legal-repository-import/00-about.md | repository-thing-writer | yes, same |
| report: R32 (2) | dec.2026-11-13.signed-documents-are-fetched-like-intake:20 and actors.md:34 quote `deploymentNotes` | decisions/, part-0-front/actors.md | repository-front-pages | no: kept as the coordinator asked (its §10) |
| report: R26 | legal-repository-document.r.the-keys-the-request-does-not-give (id says not) | part-6-vault/legal-repository-document/00-about.md | repository-thing-writer | no: left on purpose, K72 blocks if it moves |
| report: R38 (2) | c.past-seven-years, s.past-retention, each changed by two 2026-11-13 decisions | decisions/ | repository-front-pages | no: front-pages checked they agree |
| report: R24 (2) | the erase's two ripple rows | erase-after-retention.md | none | no: skill gap |
