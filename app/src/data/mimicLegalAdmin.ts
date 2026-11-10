// Mimic the legal admin — the dev switch at the foot of the rail (Shell.tsx).
//
// UI LAYER ONLY. While the switch is on, `useSignedInUser` widens the session's roles and
// teams with the Legal team and the Admin roles, so every screen test that reads them —
// `isLegalAdmin`, `onLegalTeam`, `requestView`, `canAssign`, `canWorkRequest`, `canEmail`,
// `isLegalUser` — answers as it would for a real legal admin, and every screen draws the
// controls one would see. The server knows nothing of it: automations check the real
// session and refuse anyone it does not authorize.
//
// The flag lives in sessionStorage, so it survives a reload but ends with the tab — one
// tab can mimic while another stays itself, and closing the tab forgets it.
import { create } from 'zustand'

const STORAGE_KEY = 'clavia.mimic-legal-admin'

// sessionStorage throws in a sandboxed frame and in some private modes, and is missing in
// tests. The switch is a dev convenience: failing to read or write it leaves it off.
function readStored(): boolean {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === 'on'
  } catch {
    return false
  }
}

function store(on: boolean): void {
  try {
    if (on) window.sessionStorage.setItem(STORAGE_KEY, 'on')
    else window.sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    /* ignored: see readStored */
  }
}

interface MimicLegalAdminStore {
  on: boolean
  toggle: () => void
}

export const useMimicLegalAdmin = create<MimicLegalAdminStore>((set) => ({
  on: readStored(),
  toggle: () =>
    set((s) => {
      store(!s.on)
      return { on: !s.on }
    }),
}))
