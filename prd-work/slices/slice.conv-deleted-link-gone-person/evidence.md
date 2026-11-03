---
slice: slice.conv-deleted-link-gone-person
kind: evidence
ticket: LB-291
run: 2026-11-03, dev server from this branch after the merge of origin/main (cd4a4bc5), http://localhost:5217, viewport 1440x900, signed in as sujal
---

# Evidence: a nameless person reads Unknown user on Playbooks (LB-291)

Each run started from its own address. "seen" is the page's text, copied from the page (cell text
as `name => [face / name]` for the list's first and Owner cells). The held and failed lookup runs
used Playwright `page.route` on `/api/lookup` (held until read; or answered 500). Nothing was
published, shared or edited.

| row | address | expected | seen | result | attachment |
|---|---|---|---|---|---|
| sr.01 | http://localhost:5217/playbooks | builder-owned Owner cell reads `Unknown user` with a face, never `Deleted user` or a number; rest of the row draws | All tab, 21 rows. "Mutual NDA Negotiation Playbook => [UU / Unknown user]", "MSA Playbook — Mutual => [UU / Unknown user]", "SaaS subscription agreement => [UU / Unknown user]", "Mutual NDA => [UU / Unknown user]"; row cells "Mutual NDA Negotiation Playbook", "Published", "19", "v4", "Unknown user", "Today, 00:26". No cell reads "Deleted user" or a number. | pass | sr01-sr02-list.png |
| sr.02 | http://localhost:5217/playbooks | own playbook's Owner cell reads the signed-in user's name | "QA LB-279 renamed => [S / sujal]", "NDA => [S / sujal]", "NDA Negotiation Playbook — Disclosing Party => [S / sujal]"; other known people: "LBQA NDA => [LQ / LB QA owner]", "QA-WT Manual NDA => [CU / Clavia UI Test]", "Parity Test NDA => [H / hk]" | pass | sr01-sr02-list.png |
| sr.03 | http://localhost:5217/playbooks | no name text in any Owner cell while `/api/lookup` is held; no `Unknown user`; after release sr.01 and sr.02 hold | 1 lookup call held. While held, all 21 Owner cells empty: "LBQA NDA => []", "QA LB-279 renamed => []", "Mutual NDA => []" (… every row `[]`); "Unknown user" count in main: 0. After release: "QA LB-279 renamed => [S / sujal]", "Mutual NDA => [UU / Unknown user]", "LBQA NDA => [LQ / LB QA owner]" | pass | sr03-held.png |
| sr.04 | http://localhost:5217/playbooks | after the retries, Owner cells read `Unknown user` | 2 lookup calls answered 500; within 1067 ms all 21 Owner cells: "LBQA NDA => [UU / Unknown user]", "QA LB-279 renamed => [UU / Unknown user]", "Parity Test NDA => [UU / Unknown user]" (… every row `[UU / Unknown user]`) | pass | sr04-lookup-500.png |
| sr.05 | http://localhost:5217/playbooks | Share owner row reads `Unknown user` with the Owner tag; a nameless shared person is listed and can be taken off | Row ⋯ menu on "QA LB-279 renamed": "Copy Link", "Download". No Share item: since main's dec.2026-11-03.playbooks-list-honest-and-row-menu the list menu is Copy Link and Download only, and `SharePlaybookDialog` (app/src/clavia/playbooks/playbookRowDialogs.tsx) has no caller left. | blocked | |
| sr.06 | http://localhost:5217/playbooks | Share owner row and shared people show no name text while `/api/lookup` is held | Same as sr.05: row menu "Copy Link", "Download"; the Share dialog cannot be opened from any screen | blocked | |
| sr.07 | http://localhost:5217/playbooks/eb-qa-lb-293-stale-tab | under Who has access a nameless shared person reads `Unknown user`, never a raw id | Publish > Visible to > Restricted: "Who can view this?", "WHO HAS ACCESS", "S", "sujal (you)", "sujal.aggarwal@unifyapps.com", "Owner", "Done". No raw id shown, but the QA playbook is shared with nobody else, so no nameless person was on the list. Faking one by rewriting the playbook read signed the browser out (the rewritten request went without the session) and the run stopped there. | blocked | sr07-publish-people.png |
| sr.08 | http://localhost:5217/playbooks | a builder-owned Owner cell and a deleted shared person's Share row both read `Unknown user` alike | Builder-owned half: "Test playbook by Sujal => [UU / Unknown user]", "TEST NDA copy => [UU / Unknown user]". Share-list half: not reachable (see sr.05). | blocked | sr01-sr02-list.png |
