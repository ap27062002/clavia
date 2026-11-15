import * as React from 'react'
import { Link } from 'react-router-dom'
import { useSendForgotPasswordEmail } from '@unifyapps/app-builder-sdk/hooks/auth'
import { AuthButton, AuthCard, AuthError, AuthField, AuthLayout } from '@/routes/AuthLayout'
import { platformReason } from '@/routes/platformReason'

// Forgot-password route — reached from the "Forgot password?" link on the login page.
// Step 1 ("enter"): collect the USERNAME and call the SDK's useSendForgotPasswordEmail()
//   hook, which emails a reset link. Like the login form, the username field gets NO
//   client-side validation — pass whatever the user types straight through.
// Step 2 ("sent"): confirm the email was sent, offer a resend, and a way back to login.
// Both steps sit in the sign-in pages' frame (AuthLayout, LB-779), with the platform's own words
// and order (www: AuthPages/ForgotPasswordPage, i18n common.json ForgotPassword).

export default function ForgotPassword() {
  const send = useSendForgotPasswordEmail()
  const [username, setUsername] = React.useState('')
  const [sent, setSent] = React.useState(false)

  const serverError = send.isError ? platformReason(send.error, 'Couldn’t send reset link') : undefined

  function submit(e?: React.FormEvent) {
    e?.preventDefault()
    if (!username) return
    send.mutate({ username }, { onSuccess: () => setSent(true) })
  }

  if (sent) {
    return (
      <AuthLayout>
        <AuthCard>
          <h2 className="lg-title sm">Check your email</h2>
          <p className="lg-tagline">We’ve sent reset instructions to your email.</p>
          <p className="lg-resend">
            Haven’t received the email?{' '}
            <button type="button" className="lg-link" disabled={send.isPending} onClick={() => submit()}>
              Resend email
            </button>
          </p>
          <AuthError message={serverError} />
          <p className="lg-help lg-spam">If you don’t see the email in your inbox, please check your spam or junk folder.</p>
          <Link to="/login" className="lg-go">
            Back to Login
          </Link>
        </AuthCard>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <form className="lg-card" onSubmit={submit}>
        <h2 className="lg-title sm">Forgot your password</h2>
        <p className="lg-tagline">Enter your username and we will send a link to reset your password.</p>
        <AuthError message={serverError} />
        {/* No validation on the username field — pass it through as typed. */}
        <AuthField
          id="username"
          label="Username"
          autoFocus
          autoComplete="username"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value)
            // typing clears a shown reason, never a send still running (dec.2026-11-14.reset-pages-reason-clears-on-typing)
            if (send.isError) send.reset()
          }}
          required
        />
        <div className="lg-stack">
          <AuthButton pending={send.isPending} disabled={send.isPending}>
            Send Reset Link
          </AuthButton>
          <Link to="/login" className="lg-go alt">
            Back to Login
          </Link>
        </div>
      </form>
    </AuthLayout>
  )
}
