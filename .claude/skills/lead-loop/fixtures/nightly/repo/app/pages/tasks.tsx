export function TaskRow({ task }) {
  return <button onClick={() => deleteTask(task.id)}>Delete</button>;
}
export function ProjectRow({ project }) {
  return <button onClick={() => deleteTask(project.id)}>Delete</button>;
}
export const Label = () => <span title="Delete task">Delete</span>;
export async function deleteTask(id) {
  const task = await api.get(`/tasks/${id}`);
  await api.delete(`/tasks/${id}`);
  await sendEmail(task.ownerEmail, "Your task was deleted");
}
