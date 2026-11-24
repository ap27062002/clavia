import { create } from 'zustand'
import type { ChannelKey } from '@/data/channelDeploy'

interface DeploymentsModalStore {
  /** the open channel; null is closed (screen.deployments) */
  channel: ChannelKey | null
  open: (channel?: ChannelKey) => void
  close: () => void
}

/** Whether Deployments is open, and on which channel. Slack first, as the list shows them. */
export const useDeploymentsModal = create<DeploymentsModalStore>((set) => ({
  channel: null,
  open: (channel = 'slack') => set({ channel }),
  close: () => set({ channel: null }),
}))
