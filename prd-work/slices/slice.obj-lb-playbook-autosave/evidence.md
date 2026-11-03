# Evidence: slice.obj-lb-playbook-autosave (LB-293), PR #272

Run 2026-11-03, dev server on PR head ed8f1533 (localhost:5214, orbit UAT), signed in as sujal.
QA record: playbook "QA LB-293 stale tab" (key eb-qa-lb-293-stale-tab), made for this test.
Tab A opened first and never reloaded; tab B opened after.

| row | address | expected | seen | result | attachment |
|---|---|---|---|---|---|
| sr.02 | /playbooks/eb-qa-lb-293-stale-tab | after B renames and A edits a clause, name reads "QA LB-293 renamed" | list row "QA LB-293 renamed / Draft / 2 / v1 / sujal / Today, 03:18"; A's clause edit ("c QAonsent.") read back from tab B | PASS | Atlas LB-293 |
| sr.03 | /playbooks/eb-qa-lb-293-stale-tab | A's description edit saves; name not put back | description "...Confidentiality and Te QA edited hererm, drafted for the disclosing party."; page shows "QA LB-293 renamed" | PASS | Atlas LB-293 |
| sr.01 | /playbooks/eb-qa-lb-293-stale-tab | after B publishes (Restricted) and A edits a clause, list shows Published | list row "QA LB-293 renamed / Published / 2 / v2 / sujal / Today, 03:20" | PASS | Atlas LB-293 |

Note: sr.01 published Restricted (only the tester), not Everyone, to keep the QA record private on the shared tenant.
One 502 from /api/workflow/execute/node during a list load (not repeated on reload); no app console errors.
