TASKS = "tasks"
PROJECTS = "projects"
PINNED = "pinned.task_ids"  # a project keeps its pinned task ids inside a JSON field


def complete_task(db, task_id, user):
    task = db.get(TASKS, task_id)
    if task is None:
        raise NotFound("no such task")
    if task["status"] == "done":
        return task  # already done: nothing changes
    task["status"] = "done"
    task["reminder_at"] = None  # cancel the reminder
    db.put(TASKS, task)
    db.log("task_done", {"task_id": task_id})  # the history row keeps only the id
    return task
