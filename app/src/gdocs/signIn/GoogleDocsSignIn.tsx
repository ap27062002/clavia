// The Google Docs sidebar's sign-in screen (google-docs-add-on.sign-in.r.a-signed-out-sidebar): the
// Word pane's sign-in screen, with the login page's own identity providers and its own reason when
// a sign-in fails, and every sign-in run in a pop-up (r.signs-in-as-the-pm-settles). Drawn by the
// login page (routes/Login.tsx) when it opens inside the sidebar.

import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import WordSignIn, { type WordSignInProvider } from '@/word/WordSignIn'
import { appBase } from '@/lib/appBase'

import { LoaderCircle } from 'lucide-react'
import { getApiUserContext } from '@unifyapps/app-builder-sdk/hooks/user'

import { SidebarNotConnected } from '../GoogleDocsPane'
import {
  forgetSidebarToken,
  popupSignInUrl,
  sendTokenOnPlatformCalls,
  settlePopupSignIn,
  sidebarConnection,
  SIGN_IN_DID_NOT_REACH,
  signInWithPopup,
  tokenInFrame,
} from './sidebarSignIn'

declare global {
  interface Window {
    /** Set by index.html on the sidebar's pages and on a login page that returns to one. */
    __gdocsLoaderRan?: boolean
  }
}

/** True on the sidebar's pages inside Google's frame; never in the sign-in pop-up, a top-level window. */
export function isGoogleDocsPane(): boolean {
  if (typeof window === 'undefined' || !window.__gdocsLoaderRan) return false
  try {
    return window.parent !== window
  } catch {
    return true
  }
}

/** The app's own session check (/api/user-context): true when it names a signed-in person. */
async function sessionWorksInFrame(): Promise<boolean> {
  const context = await getApiUserContext()
  return Boolean(context?.user?.id)
}

/** Where the sidebar goes once signed in: its one page. */
export const gdocsLanding = (base: string = import.meta.env.BASE_URL) => `${appBase(base)}/gdocs`

export default function GoogleDocsSignIn({
  passwordProvider,
  otpProvider,
  ssoProviders,
  error,
}: {
  passwordProvider?: WordSignInProvider
  otpProvider?: WordSignInProvider
  ssoProviders: WordSignInProvider[]
  /** the login page's own reason, when the providers could not be read */
  error?: string
}) {
  const [pending, setPending] = useState(false)
  const [signedIn, setSignedIn] = useState(false)
  const [popupError, setPopupError] = useState<string>()
  /** Whether a listed sidebar said hello: undefined while waiting for it. */
  const [connected, setConnected] = useState<boolean>()
  // Into the pane without loading a page: the deployed app's server sends every page load with no
  // session cookie to /login, and inside Google's frame there is never one (the token is a header,
  // which a page load cannot carry). A full reload of /gdocs would bounce back here forever.
  // held in a ref, so the one-time token check below never runs again when navigate changes
  const navigate = useRef(useNavigate())
  navigate.current = useNavigate()
  const openPane = useCallback(() => navigate.current('/gdocs', { replace: true }), [])

  // the login page opened inside the sidebar. Nothing is offered until a listed sidebar says
  // hello: framed by anyone else, no token is sent and no sign-in is offered, so another page
  // cannot frame a signed-in Clavia. Once it has, a token kept by the add-on or the page is tried
  // once more (it may have come after the first check); if it signs the person in, the pane
  // opens, and only if it does not is it dropped, here and in the add-on.
  useEffect(() => {
    let live = true
    const connection = sidebarConnection()
    void (async () => {
      const hello = connection ? await connection.hello : null
      if (!live) return
      setConnected(Boolean(hello))
      if (!hello) return
      const kept = hello.token ?? tokenInFrame()
      if (kept) {
        sendTokenOnPlatformCalls(kept)
        const works = await sessionWorksInFrame().catch(() => false)
        if (works && live) {
          if (!hello.token) await connection?.saveToken(kept).catch(() => undefined)
          setSignedIn(true)
          openPane()
          return
        }
      }
      await forgetSidebarToken(connection)
    })()
    return () => {
      live = false
    }
  }, [openPane])

  const signIn = useCallback((identityProviderId?: string) => {
    setPopupError(undefined)
    setPending(true)
    signInWithPopup(popupSignInUrl(window.location.origin, import.meta.env.BASE_URL, identityProviderId))
      // no signed-in message (the pop-up's link back may be cut): the session check decides
      .then((answer) => settlePopupSignIn(answer, sessionWorksInFrame))
      .then(async ({ signedIn: done, token, reason }) => {
        if (!done) {
          setPending(false)
          setPopupError(reason)
          return
        }
        if (token) {
          sendTokenOnPlatformCalls(token)
          // the add-on keeps it for this Google user, so the next open is signed in already
          await sidebarConnection()?.saveToken(token).catch(() => undefined)
        }
        setSignedIn(true)
        openPane()
      })
      .catch((caught: Error) => {
        setPending(false)
        setPopupError(caught.message)
      })
  }, [openPane])

  if (connected === false) return <SidebarNotConnected />
  if (connected === undefined) {
    return (
      <div className="flex h-dvh items-center justify-center text-muted-foreground">
        <LoaderCircle className="size-5 animate-spin" aria-label="Connecting to Google Docs" />
      </div>
    )
  }
  return (
    <WordSignIn
      hostName="Google Docs"
      passwordProvider={passwordProvider}
      otpProvider={otpProvider}
      ssoProviders={ssoProviders}
      error={popupError ?? error}
      pending={pending}
      signedIn={signedIn}
      popupLabel={popupError === SIGN_IN_DID_NOT_REACH ? 'Try again' : 'Sign in'}
      onPopupSignIn={() => signIn()}
      onPassword={() => signIn()}
      onOtp={() => signIn()}
      onSso={(provider) => signIn(provider.id)}
    />
  )
}
