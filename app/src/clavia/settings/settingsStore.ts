import { create } from 'zustand'

/** The settings modal's tabs, in the order the side nav shows them (LB-780). Usage and Memory
 *  were dropped (LB-629). */
export const SETTINGS_TABS = ['general', 'connectors', 'skills', 'get-app'] as const
export type SettingsTab = (typeof SETTINGS_TABS)[number]

interface SettingsModalStore {
  tab: SettingsTab | null
  open: (tab?: SettingsTab) => void
  close: () => void
}

/** Whether Settings is open, and on which tab. Null is closed. */
export const useSettingsModal = create<SettingsModalStore>((set) => ({
  tab: null,
  open: (tab = 'general') => set({ tab }),
  close: () => set({ tab: null }),
}))
