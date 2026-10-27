// Fixture app component, used only by design-loop's own tests.
export function TaskBoard() {
  if (loading) return <Skeleton />;
  if (tasks.length === 0) return <EmptyState text="No tasks yet" />;
  if (error) return <ErrorBanner text={error.reason} />;
  return <Board tasks={tasks} />;
}
