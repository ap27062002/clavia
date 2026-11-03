# Evidence: slice.obj-lb-playbook-list-row-menu (LB-309) and list-paging (LB-308), PR #274

Run 2026-11-03, dev server on PR head 5a8cb532 (localhost:5215, orbit UAT), signed in as sujal, 1440px wide.
QA record: playbook "QA LB-293 renamed" (made for the LB-293 test; Published, Restricted to the tester).

| row | address | expected | seen | result | attachment |
|---|---|---|---|---|---|
| sr.menu-own-row | /playbooks | Copy Link, Download, nothing else | menu items: "Copy Link", "Download" | PASS | Atlas LB-309 |
| sr.menu-others-row | /playbooks | Copy Link, Download, nothing else, neither greyed | "Untitled playbook" (owner Unknown user): "Copy Link", "Download", none disabled | PASS | Atlas LB-309 |
| sr.copy-published | /playbooks | toast Link copied.; clipboard <origin>/playbooks/<link name>/details?isArtifactPreview=true | toast "Link copied."; clipboard "http://localhost:5215/playbooks/qa-lb-293-renamed-le-tab/details?isArtifactPreview=true" | PASS | Atlas LB-309 |
| sr.row-opens | /playbooks | row name opens /playbooks/<key> | /playbooks/eb-qa-lb-293-stale-tab | PASS | Atlas LB-309 |
| LB-308 clause cell while loading | /playbooks | "—" while counts load, then numbers | first read: every Clauses cell "—"; 8 s later "2", "1", ... | PASS | Atlas LB-308 |
| sr.menu-archived-row | /playbooks | Copy Link, Download | not run: no archived playbook of the tester's | NOT RUN | |
| sr.copy-draft | /playbooks | clipboard <origin>/playbooks/<key> | not run: the tester's draft QA playbook had been published by then | NOT RUN | |
| sr.download-owner / sr.download-non-owner | /playbooks | a .doc with draft / published text | not run: saving a file needs the person's go-ahead | NOT RUN | |
| LB-308 refused / cut / failed rows | /playbooks | reason shown; cut note; "—" on failure | not run: needs a planted refusal or >200 playbooks | NOT RUN | |
