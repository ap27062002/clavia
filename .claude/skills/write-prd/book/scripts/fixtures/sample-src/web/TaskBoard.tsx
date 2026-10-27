// The task board: one column of open tasks per project.
export function TaskBoard({ project, tasks }) {
  return (
    <Board title={project.name}>
      <Button onClick={() => api.createTask(project.id)}>Add task</Button>
      {tasks.map((t) => (
        <Card key={t.id} title={t.title}>
          <Button onClick={() => api.completeTask(t.id)}>Mark done</Button>
        </Card>
      ))}
      <Button disabled>Export</Button>
    </Board>
  );
}
