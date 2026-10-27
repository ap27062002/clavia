# Labels are made by an import job. People can only delete them.
from store import db, require, log


def delete_label(user, label_id):
    require(user, "project.write")
    for task in db.find("tasks", {"tags.label_id": label_id}):
        tags = [t for t in task.tags if t["label_id"] != label_id]
        db.update("tasks", task.id, {"tags": tags})
    db.delete("labels", label_id)
    log("label", label_id, "deleted", copy=["name"])


def import_labels(rows):
    for r in rows:
        db.insert("labels", {"name": r["name"], "color": r.get("color", "grey")})

# A label made from a filter remembers where it came from. Nothing says what source_id names.
def label_from_filter(owner_kind, owner_id, source_id):
    scope = {"owner_kind": owner_kind, "owner_id": owner_id, "source_id": source_id, "key": "f1"}
    db.insert("labels", {"name": "filter", "scope": scope})
