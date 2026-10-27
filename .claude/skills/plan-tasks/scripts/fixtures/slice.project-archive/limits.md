# Read limits in the code this change touches

| file | line | number | reads | paging near it | quote |
|---|---|---|---|---|---|
| app:server/projects.py | 18 | 200 | task | no | `tasks = db.find("task", project_id=pid, limit=200)` |
