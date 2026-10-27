# Projects: create and archive. There is no delete.
from store import db, require, Refused, log


def create_project(user, name):
    require(user, "project.write")
    if not name.strip():
        raise Refused("name is required")
    row = db.insert("projects", {"name": name, "owner_name": user.name, "status": "active"})
    log("project", row.id, "created", copy=["name", "owner_name"])  # the log keeps the owner name too
    return row


def archive_project(user, project_id):
    require(user, "project.write")
    db.update("projects", project_id, {"status": "archived"})
    # open tasks keep their project_id; they stay where they are
    db.update_where("tasks", {"project_id": project_id, "reminder_state": "due"}, {"reminder_state": "cancelled"})
    log("project", project_id, "archived", copy=["name"])
