import * as React from 'react'
import { AlertCircle, Eye, EyeOff, Mail } from 'lucide-react'
import { ClaviaQuill } from '@/clavia/Quill'
import forest from '@/assets/clavia/login-forest.jpg'
import './auth.css'
import { RingWords } from '@/clavia/shared/Ring'

// The frame every sign-in page draws (LB-779): the PM's artifact "Clavia Sign-in Pages"
// (prototype/handoff/login/Login.html). The left half is the brand — the photograph, the
// wordmark with the app's quill and the pitch; the right half holds the page's
// own card. Styles are in auth.css.

// `cardOnly` leaves the brand half out: the Word sign-in dialog is too small for both, and the
// card is what must be in view there (dec.2026-11-14.word-dialog-shows-only-the-card).
export function AuthLayout({ children, cardOnly }: { children: React.ReactNode; cardOnly?: boolean }) {
  if (cardOnly) {
    return (
      <div className="lg card-only">
        <main className="lg-auth">{children}</main>
      </div>
    )
  }
  return (
    <div className="lg">
      <section className="lg-brand" aria-label="The Legal Brain" style={{ backgroundImage: `url(${forest})` }}>
        <div className="lg-logo">
          <ClaviaQuill tone="rail" />
          <b>Clavia</b>
        </div>
        <div className="lg-pitch">
          <h1>The Legal Brain</h1>
          <p>Your AI legal team across the organization, bringing answers, reviews and signed contracts to every request.</p>
        </div>
      </section>
      <main className="lg-auth">{children}</main>
    </div>
  )
}

/** A page's card: the column every form sits in. */
export function AuthCard({ children }: { children: React.ReactNode }) {
  return <div className="lg-card">{children}</div>
}

/** What went wrong, for the whole form. */
export function AuthError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <div className="lg-banner bad" role="alert">
      <AlertCircle aria-hidden="true" />
      <span>{message}</span>
    </div>
  )
}

/** A quiet confirmation, such as a reset email being on its way. */
export function AuthNotice({ children }: { children: React.ReactNode }) {
  return (
    <div className="lg-banner say" role="status">
      <Mail aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}

/** One box with its label and, once it is wrong, the line that says so. */
export function AuthField({
  id,
  label,
  error,
  password,
  ...input
}: Omit<React.ComponentProps<'input'>, 'type' | 'id'> & {
  id: string
  label: string
  error?: string
  password?: boolean
}) {
  const [shown, setShown] = React.useState(false)
  const errId = `${id}-err`
  return (
    <div className={`lg-field${password ? ' pw' : ''}${error ? ' bad' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={password && !shown ? 'password' : 'text'}
        spellCheck={false}
        autoCapitalize="none"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        {...input}
      />
      {password && (
        <button
          type="button"
          className="lg-eye"
          aria-label={shown ? 'Hide password' : 'Show password'}
          aria-pressed={shown}
          onClick={() => setShown((s) => !s)}
        >
          {shown ? <EyeOff strokeWidth={1.5} /> : <Eye strokeWidth={1.5} />}
        </button>
      )}
      {error && (
        <div id={errId} className="lg-err">
          {error}
        </div>
      )}
    </div>
  )
}

/** The page's main button; `alt` is the outlined one beside it. */
export function AuthButton({
  pending,
  alt,
  children,
  className = '',
  ...button
}: React.ComponentProps<'button'> & { pending?: boolean; alt?: boolean }) {
  return (
    <button
      type="submit"
      className={`lg-go${alt ? ' alt' : ''}${className ? ` ${className}` : ''}`}
      aria-busy={pending || undefined}
      {...button}
    >
      {children}
    </button>
  )
}

/** While the page waits on the platform before it can draw a form: one spinner named Loading for a
 *  screen reader, with the visible words left as they are (screen.login.k.before-first-answer). */
export function AuthLoading() {
  return (
    <div className="lg-spin">
      <RingWords size="md" label="Loading…" ariaLabel="Loading" />
    </div>
  )
}
