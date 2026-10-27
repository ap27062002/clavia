// A module the port has not reached yet: its title in the list-page header, and
// a line saying which phase brings it (docs/clavia-port-plan.md).
export default function PlannedPage({ title, phase, what }: { title: string; phase: number; what: string }) {
  return (
    <div className="pb">
      <header className="lib-head pb-head">
        <h1 className="view-title">{title}</h1>
      </header>
      <p className="pb-empty">
        {what} Arrives in phase {phase} of the Clavia port.
      </p>
    </div>
  )
}
