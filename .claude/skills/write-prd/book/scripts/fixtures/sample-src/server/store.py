# Storage tables. Every write checks the caller's permission on the server.
TABLES = {
    "projects": ["id", "name", "owner_name", "status"],
    "tasks": ["id", "project_id", "title", "assignee_email", "due_at", "done", "tags", "reminder_state"],
    "labels": ["id", "name", "color"],
    "task_history": ["id", "task_id", "type", "title", "at"],
    "comments": ["id", "task_id", "body"],
}
HISTORY_TYPES = ["created", "done", "reminded"]
HISTORY_KEEP_DAYS = 365
# history() copies only the fields named in copy=
