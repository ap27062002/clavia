export function TaskRow({ task }) {
  return <button onClick={() => deleteTask(task.id)}>Delete</button>;
}
export function ProjectRow({ project }) {
  return <button onClick={() => deleteTask(project.id)}>Delete</button>;
}
export const Label = () => <span title="Delete task">Delete</span>;
