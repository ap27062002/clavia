// The signed-in person at the foot of the rail, and the menu it opens: the reference's account
// card (app.js accountCard), cut to the rows that do something today. Since LB-652 the menu
// wears the rail's own dark green, says whose it is, and sits above the person's row. A legal
// admin also has Deployments under Settings where this tenant turns it on (screen.rail.account-deployments).
import { useRef, useState } from 'react'
import { toast } from 'sonner'
import { useLogout } from '@unifyapps/app-builder-sdk/hooks/auth'
import { NavIcon } from '@/clavia/icons'
import { Face } from '@/clavia/shared/Face'
import { useMenuAnchor, WaysMenu } from '@/clavia/shared/Menus'
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import { runPendingDeletes } from '@/clavia/playbooks/pendingDelete'
import { loginHref, sessionAlreadyOver } from '@/clavia/signOut'
import { saveAllUnsavedWork } from '@/clavia/unsavedWork'
import SettingsModal from '@/clavia/settings/SettingsModal'
import { useSettingsModal } from '@/clavia/settings/settingsStore'
import DeploymentsModal from '@/clavia/settings/DeploymentsModal'
import { useDeploymentsModal } from '@/clavia/settings/deploymentsStore'
import { useDeploymentsSwitch } from '@/data/featureSwitches'
import { isLegalAdmin } from '@/data/members'
import { useSignedInUser } from '@/data/signedInUser'

// the design's Deployments icon in the account menu (a rocket)
const RocketIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z" />
    <path d="M12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
    <path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5" />
  </svg>
)

const SAVES_WAIT_MS = 5000
const TIMED_OUT = 'timed out'

export function RailUser({ name }: { name: string }) {
  const openSettings = useSettingsModal((s) => s.open)
  const openDeployments = useDeploymentsModal((s) => s.open)
  // Deployments is a legal admin's (screen.rail.account-deployments, legal-intake-settings.connect-slack
  // who_may): nobody else sees the row. The server refuses anyone without DEPLOY on Clavia.
  const admin = isLegalAdmin(useSignedInUser())
  // ...and only where this tenant's settings row turns `features.deployments` on: QA, until the
  // deploy flow is finished (dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on).
  const switchOn = useDeploymentsSwitch()
  const deployments = admin && switchOn
  const menu = useMenuAnchor()
  const [signingOut, setSigningOut] = useState(false)
  // A whole-page load on purpose: it drops every cached read of the person who just left.
  // Replace, so Back does not return to the page they signed out of.
  const toLogin = () => window.location.replace(loginHref())
  const logout = useLogout({
    mutation: {
      onSuccess: toLogin,
      onError: (error) => {
        if (sessionAlreadyOver(error)) return toLogin()
        setSigningOut(false)
        toast.error('Could not log out. Try again.')
      },
    },
  })
  // Sign out saves what is unsaved and then asks first (LB-573, pm). The saves start on the
  // click, so they are written while the question is read; a Cancel keeps them, as saved.
  const saving = useRef<Promise<boolean>>(Promise.resolve(true))
  const [asking, setAsking] = useState(false)
  const askSignOut = () => {
    saving.current = saveAllUnsavedWork()
    setAsking(true)
  }
  // A delete still in its Undo window goes out while the session can still carry it. A save
  // that fails keeps the person signed in, so nothing typed is lost; one that hangs, or a
  // delete that hangs, must not stop them signing out.
  const signOut = async () => {
    setSigningOut(true)
    let saved: boolean | typeof TIMED_OUT = TIMED_OUT
    try {
      saved = await Promise.race([
        Promise.all([saving.current, runPendingDeletes()]).then(([ok]) => ok),
        new Promise<typeof TIMED_OUT>((done) => setTimeout(() => done(TIMED_OUT), SAVES_WAIT_MS)),
      ])
    } catch {
      saved = TIMED_OUT
    }
    if (saved === false) {
      setSigningOut(false)
      toast.error('Some changes could not be saved, so you are still logged in. Try again.')
      return
    }
    logout.mutate()
  }

  return (
    <>
      <button
        className="rail-user"
        type="button"
        title={name}
        aria-haspopup="menu"
        aria-expanded={!!menu.anchor}
        disabled={signingOut}
        onClick={menu.toggle}
      >
        <Face name={name} className="rail-user-avatar" />
        <span className="rail-user-text">
          <span className="rail-user-name">{name}</span>
        </span>
        <svg className="rail-user-chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m4.5 6.5 3.5 3.5 3.5-3.5" />
        </svg>
      </button>
      {menu.anchor && (
        <WaysMenu
          small
          className="rail-acct-menu"
          alignLeft
          head={name}
          anchor={menu.anchor}
          ways={[
            { key: 'settings', name: 'Settings', icon: <NavIcon name="gear" /> },
            ...(deployments ? [{ key: 'deployments', name: 'Deployments', icon: <RocketIcon /> }] : []),
            { key: 'sign-out', name: 'Log Out', icon: <NavIcon name="signOut" /> },
          ]}
          onPick={(key) => (key === 'settings' ? openSettings() : key === 'deployments' ? openDeployments() : askSignOut())}
          onClose={menu.close}
        />
      )}
      <SettingsModal name={name} />
      {admin && <DeploymentsModal />}
      {asking && (
        <ClaviaConfirm
          title="Log out"
          lead="Are you sure you want to log out?"
          action="Log out"
          tone="primary"
          onConfirm={() => void signOut()}
          onClose={() => setAsking(false)}
        />
      )}
    </>
  )
}
