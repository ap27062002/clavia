import { create } from 'zustand'
import { SEED_VAULTS, type Vault, type VaultFile } from '@/clavia/data/vaults'

interface VaultStore {
  vaults: Vault[]
  update: (id: string, change: (v: Vault) => void) => void
  add: (v: Vault) => void
  remove: (id: string) => void
  /** Puts files back where they were (Undo). */
  restoreFile: (id: string, at: number, f: VaultFile) => void
}

export const useVaultStore = create<VaultStore>((set) => ({
  vaults: SEED_VAULTS,
  update: (id, change) =>
    set((s) => ({
      vaults: s.vaults.map((v) => {
        if (v.id !== id) return v
        const next = structuredClone(v)
        change(next)
        next.updated = new Date().toISOString()
        return next
      }),
    })),
  add: (v) => set((s) => ({ vaults: [v, ...s.vaults] })),
  remove: (id) => set((s) => ({ vaults: s.vaults.filter((v) => v.id !== id) })),
  restoreFile: (id, at, f) =>
    set((s) => ({ vaults: s.vaults.map((v) => (v.id === id ? { ...v, files: [...v.files.slice(0, at), f, ...v.files.slice(at)] } : v)) })),
}))
