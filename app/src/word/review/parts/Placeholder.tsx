import { Button } from '@/components/ui/button'

interface Control {
  label: string
  press: () => void
}

/** An empty or error state: a title, a sentence, and up to two ways on. */
export default function Placeholder({
  title,
  description,
  action,
  link,
  tone = 'quiet',
}: {
  title: string
  description: string
  action?: Control
  link?: Control
  tone?: 'quiet' | 'error'
}) {
  return (
    <div
      className="flex flex-col items-start gap-1.5 px-4 py-6 animate-in fade-in-0 duration-200"
      role={tone === 'error' ? 'alert' : undefined}
    >
      <p className={tone === 'error' ? 'text-sm font-medium text-destructive' : 'text-sm font-medium text-[var(--cv-text)]'}>
        {title}
      </p>
      <p className="text-[13px] leading-[1.55] text-[var(--cv-text-soft)]">{description}</p>
      {action ? (
        <Button className="mt-2" onClick={action.press} size="sm" variant="outline">
          {action.label}
        </Button>
      ) : null}
      {link ? (
        <button
          className="mt-1 text-[13px] text-[var(--cv-gold)] underline-offset-2 hover:underline"
          onClick={link.press}
          type="button"
        >
          {link.label}
        </button>
      ) : null}
    </div>
  )
}
