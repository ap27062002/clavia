// The signed-in person at the foot of the rail, and the menu it opens: the reference's account
// card (app.js accountCard), cut to the two rows that do something today.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useLogout } from '@unifyapps/app-builder-sdk/hooks/auth'
import { NavIcon } from '@/clavia/icons'
import { Face } from '@/clavia/shared/Face'
import { useMenuAnchor, WaysMenu } from '@/clavia/shared/Menus'
import { runPendingDeletes } from '@/clavia/playbooks/pendingDelete'
import { loginHref, sessionAlreadyOver } from '@/clavia/signOut'

const DELETES_WAIT_MS = 5000

export function RailUser({ name }: { name: string }) {
  const navigate = useNavigate()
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
        toast.error('Could not sign out. Try again.')
      },
    },
  })
  // A delete still in its Undo window goes out while the session can still carry it, but a
  // delete that hangs must not stop the person signing out.
  const signOut = async () => {
    setSigningOut(true)
    try {
      await Promise.race([runPendingDeletes(), new Promise((done) => setTimeout(done, DELETES_WAIT_MS))])
    } finally {
      logout.mutate()
    }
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
      </button>
      {menu.anchor && (
        <WaysMenu
          small
          anchor={menu.anchor}
          ways={[
            { key: 'settings', name: 'Settings', icon: <NavIcon name="settings" /> },
            { key: 'sign-out', name: 'Sign out', icon: <NavIcon name="signOut" /> },
          ]}
          onPick={(key) => (key === 'settings' ? navigate('/settings') : void signOut())}
          onClose={menu.close}
        />
      )}
    </>
  )
}
