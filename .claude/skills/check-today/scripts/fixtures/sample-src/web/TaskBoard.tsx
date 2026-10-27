export function TaskRow({ task }) {
  return (
    <button onClick={() => api.completeTask(task.id)}>Mark done</button>
  );
}
