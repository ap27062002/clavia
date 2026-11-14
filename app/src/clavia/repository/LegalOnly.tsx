// Only Legal roles see and use the Repository
// (legal-repository-document.r.only-legal-roles-use-the-repository). Anyone else does not see it
// in the rail, and its address opens New Chat, as a hidden section's does (App.tsx ThisPhaseOnly).
// The server checks the Legal role on every call too; this only decides what is drawn.
import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { isLegalUser, useSignedInUser } from '@/data'
import PageLoader from '@/clavia/shared/PageLoader'

export default function LegalOnly({ children }: { children: ReactNode }) {
  const me = useSignedInUser()
  // while the session is read, nothing is decided: a Legal user must not be bounced to New Chat
  if (me.loading) return <PageLoader label="Opening the Repository…" />
  return isLegalUser(me.roleIds) ? children : <Navigate to="/" replace />
}
