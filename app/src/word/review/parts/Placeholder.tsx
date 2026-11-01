import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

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
  boxed = false,
}: {
  title: string
  description: string
  action?: Control
  link?: Control
  tone?: 'quiet' | 'error'
  /** Draws it centred in a light rounded box, as the add-in's empty filter result is (LB-254). */
  boxed?: boolean
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-1.5 animate-in fade-in-0 duration-200',
        boxed
          ? 'mx-4 my-4 items-center rounded-xl border border-[var(--cv-line-soft)] px-5 py-6 text-center'
          : 'items-start px-4 py-6',
      )}
      role={tone === 'error' ? 'alert' : undefined}
    >
      <p className={tone === 'error' ? 'text-sm font-medium text-destructive' : cn('text-sm text-[var(--cv-text)]', boxed ? 'font-semibold' : 'font-medium')}>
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
