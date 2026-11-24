// The settings row's `features`: release switches for screens that are not finished, set by hand
// on each tenant's own row (legal-intake-settings.f.features). A changeset carries the app and the
// object's definition but not the row's data, so each tenant keeps its own switch.
//
// `deployments` shows Deployments in the account menu (screen.rail.account-deployments) on QA
// only, until the deploy flow is finished (dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on).
import { useMemo } from 'react'
import { useIntakeSettings } from './intakeRecords'

/**
 * True only when the settings read has landed and its row holds `features.deployments === true`,
 * as an object or as JSON text of one (parseLegalAccess's style). Missing, false, any other value,
 * text that does not parse, a read still loading or one that failed all read as off.
 */
export function deploymentsSwitchOn(read: {
  data: { features?: unknown }[] | undefined
  loading: boolean
  error: unknown
}): boolean {
  if (read.loading || read.error || !read.data) return false
  let value = read.data[0]?.features
  if (typeof value === 'string') {
    try {
      value = JSON.parse(value)
    } catch {
      return false
    }
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  return (value as Record<string, unknown>).deployments === true
}

/** This tenant's Deployments switch, from the one settings read every screen shares. */
export function useDeploymentsSwitch(): boolean {
  const { data, loading, error } = useIntakeSettings()
  return useMemo(() => deploymentsSwitchOn({ data, loading, error }), [data, loading, error])
}
