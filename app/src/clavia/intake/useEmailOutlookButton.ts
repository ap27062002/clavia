// The Email with Outlook button on the request page and in the chat's side panel. Without an
// Outlook connection of the person's own it stays on, and a click shows a snackbar, Outlook isn't
// connected., whose Connect opens Settings › Connectors on Outlook's row; the person connects
// there, closes Settings and clicks again (legal-email.create.r.off-without-an-own-outlook-connection,
// dec.2026-11-17.outlook-not-connected-snackbar). ownConnection.ts has the rules.
import { useCallback } from 'react'
import { toast } from 'sonner'
import { useOwnConnection } from '@/clavia/shared/useOwnConnection'
import { useSettingsModal } from '@/clavia/settings/settingsStore'
import { EMAIL_OUTLOOK_TEXT, OUTLOOK_APP_NAME, emailOutlookButton } from '@/data/ownConnection'

/** one snackbar however often the button is clicked */
export const OUTLOOK_NOT_CONNECTED_TOAST_ID = 'outlook-not-connected'

/** `enabled`: the button is drawn for this person; `openModal` opens the Email with Outlook modal. */
export function useEmailOutlookButton(enabled: boolean, openModal: () => void) {
  const { own } = useOwnConnection(OUTLOOK_APP_NAME, enabled)
  const openSettings = useSettingsModal((s) => s.open)
  const { disabled, tip, click } = emailOutlookButton(own)
  const onClick = useCallback(() => {
    if (click === 'open') return openModal()
    toast(EMAIL_OUTLOOK_TEXT.notConnectedToast, {
      id: OUTLOOK_NOT_CONNECTED_TOAST_ID,
      action: {
        label: EMAIL_OUTLOOK_TEXT.connect,
        onClick: () => openSettings('connectors', 'outlook'),
      },
    })
  }, [click, openModal, openSettings])
  return { disabled, tip, onClick }
}
