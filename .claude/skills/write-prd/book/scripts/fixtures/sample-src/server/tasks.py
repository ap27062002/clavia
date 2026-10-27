# Tasks live in one project. A task with a due date gets one reminder email.
from store import db, require, Refused, history


def create_task(user, project_id, title, assignee_email, due_at=None, label_ids=()):
    require(user, "project.write")
    project = db.get("projects", project_id)
    if project.status == "archived":
        raise Refused("project is archived")
    tags = [{"label_id": i} for i in label_ids]
    reminder_state = "due" if due_at else "none"
    row = db.insert("tasks", {"project_id": project_id, "title": title, "assignee_email": assignee_email,
                              "due_at": due_at, "done": False, "tags": tags, "reminder_state": reminder_state})
    history(row.id, "created", copy=["title"])
    return row


def complete_task(user, task_id):
    require(user, "project.write")
    db.update("tasks", task_id, {"done": True, "reminder_state": "cancelled"})
    history(task_id, "done", copy=["title"])
