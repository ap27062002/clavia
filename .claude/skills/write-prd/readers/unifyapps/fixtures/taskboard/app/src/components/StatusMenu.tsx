// Three items that move a task. The screen says what a move does; MenuItem draws each one.
function MenuItem({ label, onPick }: { label: string; onPick: () => void }) {
  return <button onClick={onPick}>{label}</button>
}

export function StatusMenu({ onMove }: { onMove: (status: string) => void }) {
  return (
    <nav>
      <MenuItem label="To do" onPick={() => onMove('todo')} />
      <MenuItem label="Doing" onPick={() => onMove('doing')} />
      <MenuItem label="Done" onPick={() => onMove('done')} />
    </nav>
  )
}
