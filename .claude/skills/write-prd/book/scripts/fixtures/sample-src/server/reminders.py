# Runs every 5 minutes. Sends one reminder email per due task.
from store import db, mail, history


def send_reminders(now):
    for task in db.find("tasks", {"reminder_state": "due", "due_at_before": now}):
        project = db.get("projects", task.project_id)
        if task.done or project.status != "active":
            continue
        mail.send(task.assignee_email, "Reminder: " + task.title)
        db.update("tasks", task.id, {"reminder_state": "sent"})
        history(task.id, "reminded", copy=["title"])
    # what happens when mail.send fails is not decided
