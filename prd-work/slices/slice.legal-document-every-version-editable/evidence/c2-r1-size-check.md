# Evidence: size check after the PM's LB-561 answers, cycle 2 round 1

Read by size-checker-lb561-c2 (S5) under the plan as written in tasks.md, judged hash
9f3ec3a4b5708f1480567478c6f394fc1dd718870935d787e350b69cc80a5cc8.

```evidence
id: ev.c2-size-check-file-removal.1
proof: none (a plan reading, not a proof run)
kind: stored
counts: automations in backend/entities/WORKFLOW_DEFINITION at their highest saved version, and the step kinds (resourceName) among them that delete, remove or erase anything
tool: python3 (a local read of the saved automation files; no tenant call)
call: for each automation id keep the file with the highest _<n>.json; collect every "resourceName" holding delete, remove or erase; count the steps and the automations holding each
seen:
  - 88 automations read at their highest saved version
  - storage_by_unifyapps_delete_records (14 steps in 7 automations) and storage_by_unifyapps_delete_record_by_id (11 steps in 8 automations): object rows only
  - microsoft_sharepoint_delete_folder_file (1), microsoft_outlook_delete_message (1), comments_by_unifyapps_delete_comment (1)
  - 0 steps that remove an uploaded stored file (the page's upload that Legal Document | Add v27 names); Add v27 itself has 0 delete steps (its kinds: callables, groovy, python, if_else, fetch_users_roles, storage create/fetch/update, download_file_as_string, convert_to_markdown, read_docx_changes, get_session_variables)
at: 2026-11-11T19:23:00+05:30
```
