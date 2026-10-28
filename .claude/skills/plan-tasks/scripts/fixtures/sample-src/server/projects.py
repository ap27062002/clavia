import db


def create_project(name, owner):
    return db.insert("project", name=name, owner=owner, status="open")


def rename_project(pid, name):
    return db.update("project", pid, name=name)


def archive_project(pid):
    project = db.get("project", pid)
    if project["status"] == "archived":
        return project
    db.update("project", pid, status="archived")
    # open tasks keep their project_id
    tasks = db.find("task", project_id=pid, limit=200)
    for task in tasks:
        if task["reminder_state"] == "due":
            db.update("task", task["id"], reminder_state="cancelled")
    return db.get("project", pid)
