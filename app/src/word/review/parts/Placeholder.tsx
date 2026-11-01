interface Control {
  label: string
  press: () => void
}

/**
 * An empty or error state, as www's ReviewPlaceholder draws every one of them: a dashed card with
 * a title, a sentence of at most two lines, an outlined button and a link. Styles in review.css,
 * `.word-rv-placeholder*`.
 */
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
  /** An error is announced; it is drawn the same. */
  tone?: 'quiet' | 'error'
}) {
  return (
    <div className="word-rv-placeholder" role={tone === 'error' ? 'alert' : undefined}>
      <p className="word-rv-placeholder-title">{title}</p>
      <p className="word-rv-placeholder-text" title={description}>{description}</p>
      {action ? (
        <div className="word-rv-placeholder-actions">
          <button className="word-rv-placeholder-action" onClick={action.press} type="button">
            {action.label}
          </button>
        </div>
      ) : null}
      {link ? (
        <button className="word-rv-placeholder-link" onClick={link.press} type="button">
          {link.label}
        </button>
      ) : null}
    </div>
  )
}
