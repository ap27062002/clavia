// What signing out decides, apart from the menu that starts it.
import { appBase } from '@/lib/appBase'

/** The app's own sign-in page, with no returnTo: whoever signs in next starts at the app's root. */
export function loginHref(base: string = appBase()): string {
  return `${base}/login`
}

/** A 401 from the logout call means the session had already ended, so the person is signed out. */
export function sessionAlreadyOver(error: unknown): boolean {
  return (error as { status?: unknown } | null | undefined)?.status === 401
}
