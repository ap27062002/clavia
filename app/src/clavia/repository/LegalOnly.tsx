// Only the Legal side (the Legal access role, `legalAccess`) sees and uses the Repository
// (legal-repository-document.r.only-legal-roles-use-the-repository). Anyone else does not see it
// in the rail, and its address opens New Chat, as a hidden section's does (App.tsx ThisPhaseOnly).
// The server checks the Legal role on every call too; this only decides what is drawn.
import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { requestView, useSignedInUser } from '@/data'
import EmptyState from '@/clavia/shared/EmptyState'
import PageLoader from '@/clavia/shared/PageLoader'

export default function LegalOnly({ children }: { children: ReactNode }) {
  // the same test as an open request's view: while the session and the settings' `legalAccess`
  // are read nothing is decided, and a failed read is an error, never "not Legal", so a Legal
  // user is not bounced to New Chat on either
  const view = requestView(useSignedInUser())
  if (view === 'wait') return <PageLoader label="Opening the Repository…" />
  if (view === 'unknown') return <EmptyState size="page" tone="error" title="The Repository could not be opened" line="Try again in a moment." />
  return view === 'legal' ? children : <Navigate to="/" replace />
}
