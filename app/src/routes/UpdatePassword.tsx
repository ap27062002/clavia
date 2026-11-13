import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'
import { useUpdatePassword } from '@unifyapps/app-builder-sdk/hooks/auth'
import { AuthButton, AuthError, AuthField, AuthLayout } from '@/routes/AuthLayout'
import { usePasswordPolicy } from '@/lib/passwordPolicy'

// Update-password route — the destination the SDK auto-redirects to when the backend
// returns an "expired password" (first-login / forced-reset) response. It collects a
// NEW password (twice), enforces the app's password policy client-side, then calls the
// SDK's useUpdatePassword() hook — POST /api/user/update-password. That call sets the new
// password AND invalidates the current session (deleteSessions: true), so on success we
// send the user back to /login to sign in again with the new password.
//
// The rules are NOT written here: they come from the app's own policy, which its owner
// configures on the platform and the API enforces (see @/lib/passwordPolicy). Hardcoding
// them is how the form ends up accepting a password the server then rejects.

function resolveReturnTo(): string | null {
  return new URLSearchParams(window.location.search).get('returnTo')
}

export default function UpdatePassword() {
  const navigate = useNavigate()
  const update = useUpdatePassword()
  const { rules, notes, isLoading: isPolicyLoading } = usePasswordPolicy()

  const [password, setPassword] = React.useState('')
  const [confirm, setConfirm] = React.useState('')
  const [submitted, setSubmitted] = React.useState(false)

  const unmetRules = rules.filter((rule) => !rule.test(password))
  const passwordsMatch = password.length > 0 && password === confirm
  // Until the policy resolves we don't know the real rules — letting a submit through on
  // the fallback set is exactly the "form said OK, server said no" case this avoids.
  const canSubmit = !isPolicyLoading && unmetRules.length === 0 && passwordsMatch

  // Client-side validation message shown only after a submit attempt.
  const validationError = !submitted
    ? undefined
    : unmetRules.length > 0
      ? 'Your password does not meet the requirements below.'
      : !passwordsMatch
        ? 'Passwords do not match'
        : undefined

  const serverError = update.isError
    ? ((update.error as { message?: string } | null)?.message ?? 'Couldn’t update password')
    : undefined

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    if (!canSubmit) return
    update.mutate(
      { password },
      {
        onSuccess: () => {
          // The password change deleted the session — send the user back to /login
          // (preserving any returnTo the SDK stashed) to sign in with the new password.
          const returnTo = resolveReturnTo()
          navigate(`/login${returnTo ? `?returnTo=${encodeURIComponent(returnTo)}` : ''}`, {
            replace: true,
          })
        },
      },
    )
  }

  const busy = update.isPending || isPolicyLoading

  return (
    <AuthLayout>
      <form className="lg-card" noValidate onSubmit={handleSubmit}>
        <h2 className="lg-title sm">Update password</h2>
        <p className="lg-tagline">Please update your password on first sign-in</p>
        <AuthError message={validationError ?? serverError} />
        <AuthField
          id="new-password"
          label="Password"
          password
          autoFocus
          autoComplete="new-password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            // typing clears the platform's refusal (dec.2026-11-14.reset-pages-reason-clears-on-typing)
            if (update.isError) update.reset()
          }}
        />
        <AuthField
          id="confirm-password"
          label="Confirm Password"
          password
          autoComplete="new-password"
          placeholder="••••••••"
          value={confirm}
          onChange={(e) => {
            setConfirm(e.target.value)
            // typing clears the platform's refusal (dec.2026-11-14.reset-pages-reason-clears-on-typing)
            if (update.isError) update.reset()
          }}
        />
        <ul className="lg-rules">
          {rules.map((rule) => (
            <li key={rule.id} className={rule.test(password) ? 'met' : undefined}>
              <Check aria-hidden="true" />
              {rule.label}
            </li>
          ))}
          <li className={passwordsMatch ? 'met' : undefined}>
            <Check aria-hidden="true" />
            Both passwords match
          </li>
          {/* every row here is one the browser can decide. The policy's server-only rules
              (common passwords, your own name/email) are enforced by the API and surface
              in its rejection — see @/lib/passwordPolicy for why they aren't listed. */}
        </ul>
        {notes.length > 0 && <p className="lg-note">{notes.join(' ')}</p>}
        <AuthButton pending={busy} disabled={busy}>
          Submit
        </AuthButton>
      </form>
    </AuthLayout>
  )
}
