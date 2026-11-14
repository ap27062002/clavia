import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useSettingsModal } from '@/clavia/settings/settingsStore'

/** An old /settings link: Settings is a modal now (LB-780), so it opens over Home. */
export function OpenSettings() {
  const open = useSettingsModal((s) => s.open)
  useEffect(() => open(), [open])
  return <Navigate to="/" replace />
}
