// A button two screens show. Each screen says what Mark done does.
export function DoneButton({ onDone }: { onDone: () => void }) {
  return <button onClick={onDone}>Mark done</button>
}
