---
id: tasks.app-role-ids-are-the-apps-own
kind: tasks
slice: slice.app-role-ids-are-the-apps-own
change: chg.2026-11-17.app-role-ids-are-the-apps-own
planned_by: app-role-ids-agent
status: done
---

# Tasks: slice.app-role-ids-are-the-apps-own

| task | side | entity | rows | proof | order |
|---|---|---|---|---|---|
| t1 swap the Admin ids in `LEGAL_ROLE_IDS` and `ADMIN_ROLE_IDS`, comments say they are the app's own | frontend | app/src/data/members.ts | legal-email.create.r.who-may, legal-document.open-in-editor.r.who-may, obj-lb-playbook.create.r.only-the-legal-team-creates | emailAccess.test.ts, openInWord.test.ts, playbookRoles.test.ts, wordTags.test.ts, requestAccess.test.ts | 1 |
| t2 fix the book pages that name the old ids or "workspace Admin" | book | prd/ | dec.2026-11-02.no-member-records, screen.playbooks-list-screen.new-playbook | check.py | 2 |
| t3 swap the ids in the seven server automations and move them by changeset | backend | orbit automations | the same | q.app-role-ids-server-follows | 3, not in this PR |
