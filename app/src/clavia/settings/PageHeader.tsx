import type { ReactNode } from 'react'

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
    <header className="flex items-start justify-between gap-4 border-b border-[var(--cv-line)] px-8 py-6">
      <div>
        <h2 className="cv-serif text-xl text-[var(--cv-text)]">{title}</h2>
        {line && <p className="mt-1 max-w-xl text-sm text-[var(--cv-text-soft)]">{line}</p>}
      </div>
      {action}
    </header>
  )
}
