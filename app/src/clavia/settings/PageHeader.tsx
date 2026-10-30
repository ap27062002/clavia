import type { ReactNode } from 'react'

// The reference's stHead (settings.js): the serif title, the grey line under it, and the
// page's actions on the right. No rule under it; the page column draws none.
export default function PageHeader({
  title,
  line,
  action,
}: {
  title: string
  line?: string
  action?: ReactNode
}) {
  return (
    <header className="sx-head">
      <div className="sx-head-m">
        <h2 className="sx-title">{title}</h2>
        {line && <p className="sx-line">{line}</p>}
      </div>
      {action && <div className="sx-head-a">{action}</div>}
    </header>
  )
}
