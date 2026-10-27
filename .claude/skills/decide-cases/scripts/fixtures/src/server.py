# made-up code for the decide-cases fixture
def delete_label(label_id):
    rows = store.read("task", filter={"label": label_id}, limit=500)
    for r in rows:
        r.labels.remove(label_id)  # untag every task that holds the label

def complete_task(task):
    task.done = True
    history.write("done", title=task.title, email=task.assignee_email)

def save_steps(project, steps):
    project.steps = steps  # people part way through walk the new steps
