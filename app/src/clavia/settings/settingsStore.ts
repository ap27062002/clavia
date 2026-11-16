import { create } from 'zustand'
import type { ConnectorKey } from '@/data/connectors'

/** The settings modal's tabs, in the order the side nav shows them (LB-780). Usage and Memory
 *  were dropped (LB-629). */
export const SETTINGS_TABS = ['general', 'connectors', 'skills', 'get-app'] as const
export type SettingsTab = (typeof SETTINGS_TABS)[number]

interface SettingsModalStore {
  tab: SettingsTab | null
  /** the Connectors row to point at: Connect SharePoint elsewhere opens on SharePoint's row
   *  (dec.2026-11-16.connector-levels) */
  row: ConnectorKey | null
  open: (tab?: SettingsTab, row?: ConnectorKey) => void
  close: () => void
}

/** Whether Settings is open, and on which tab. Null is closed. */
export const useSettingsModal = create<SettingsModalStore>((set) => ({
  tab: null,
  row: null,
  open: (tab = 'general', row) => set({ tab, row: row ?? null }),
  close: () => set({ tab: null, row: null }),
}))
