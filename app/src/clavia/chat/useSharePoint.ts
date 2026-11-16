// Add from SharePoint on the ORGANIZATION's SharePoint connection (dec.2026-11-16.connector-levels),
// for the chat composer's + menu (LB-478) and the Repository's Upload › SharePoint (LB-731):
// whether it is connected comes from `LB | Organization connection status`, and its token from
// `LB | SharePoint connection token` (useSharePointToken.ts). With no organization connection,
// "Connect SharePoint" opens Settings › Connectors on the SharePoint row, which asks the person
// to have their admin set it up; the app offers no SharePoint connect page anywhere.
// sharePoint.ts has the rules.
import { useCallback } from 'react'
import { useOrganizationConnections } from '@/data/organizationConnections'
import { useSharePointToken } from '@/clavia/shared/useSharePointToken'
import { useSettingsModal } from '@/clavia/settings/settingsStore'
import { sharePointRow } from '@/data/sharePoint'

/** `enabled`: the menu is open; nothing is read before it opens. */
export function useSharePoint(enabled: boolean) {
  const status = useOrganizationConnections(enabled)
  const organization = status.failed || status.answer?.success === false ? 'failed' : status.answer?.sharepoint === true ? 'connected' : 'not-connected'
  const connected = !status.loading && organization === 'connected'
  const { loading: tokenLoading, token, baseUrl, refetchToken } = useSharePointToken(enabled && connected)

  const openSettings = useSettingsModal((s) => s.open)
  // never a connect page: Settings › Connectors, on the SharePoint row
  const connect = useCallback(() => openSettings('connectors', 'sharepoint'), [openSettings])

  const row = sharePointRow({
    loading: status.loading || (!status.answer && !status.failed) || tokenLoading,
    organization,
    token,
    baseUrl,
  })

  return { row, baseUrl, refetchToken, connect }
}
