# Routing, Repository run, round 2 (2026-11-13)

Check output: `prd-work/check/round-repository-2.txt`, exit 1. The blocking lines are the same 7 as
in round 1 and on main (60295f43), with the same items, compared one by one. Nothing new blocks.
Rows below are report lines that name a part-6 id and that an owner can act on.

| check id | failing id | page | owner | sent |
|---|---|---|---|---|
| K83 1, K92 1, K87 1, INV1 50, INV2 47, INV3 1, INV4 1 | as in round 1 | other parts | not this run | no: there on main |
| report: R26 | legal-repository-document.erase-after-retention.r.an-old-upload-waits-a-day (the title says 7, the sentence does not) | part-6-vault/legal-repository-document/erase-after-retention.md | repository-writer | yes |
| journeys, new request | the erase warning says "at the next retention run", but .r.an-old-upload-waits-a-day makes a hand edit on a document under 24 hours old wait one more night; say which wins once the hand-edit question is answered | part-6-vault/legal-repository-document/erase-after-retention.md | repository-writer | yes |
| report: R22 | legal-repository-import.check.r.a-file-already-past-retention-is-added-with-a-warning (says 7, no quote does) | part-6-vault/legal-repository-import/check.md | repository-import-writer | yes |
| report: R22 | legal-repository-document.r.end-date-windows-count-from-today (says 90) | part-6-vault/legal-repository-document/00-about.md | repository-thing-writer | no: explained in its fix round 1, the number is only in a request table K47 cannot quote |
| report: R38 | legal-repository-document.c.past-retention and .s.past-retention, changed by both dec.2026-11-13.an-old-upload-is-erased-after-a-day and dec.2026-11-13.termination-after-expiry-keeps-the-clock | decisions/ | repository-front-pages (decision pages; the thing writer wrote these two) | yes: check the two agree |
| report: R32 | part-0-front/actors.md:34, actor.docusign-connect cites a workflow `title` field, not a line that runs | part-0-front/actors.md | repository-front-pages | yes |
| report: R24 (2) | the erase's two ripple rows name the erase rule; the link rows name the delete rule | erase-after-retention.md | none | no: the skill gap repository-writer noted (a link row's end-of-life cell holds one rule) |
