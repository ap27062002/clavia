// A person's face, as the reference draws it (app.js faceEl): their photo when
// we have one, else their initials on a tint picked from their name.
import mattRivera from '@/assets/clavia/people/matt-rivera.jpg'
import graceColeman from '@/assets/clavia/people/grace-coleman.jpg'
import johnWhitaker from '@/assets/clavia/people/john-whitaker.jpg'

const PHOTOS: Record<string, string> = {
  'Matt Rivera': mattRivera,
  'Grace Coleman': graceColeman,
  'Roger Bennett': johnWhitaker,
}

/** The reference's tintOf (artifacts.js): a stable 0–5 from the name. */
export function tintOf(name: string) {
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 6
  return String(h)
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('')

export function Face({ name, className = '' }: { name: string; className?: string }) {
  const photo = PHOTOS[name]
  // initials carry mx-ini, a photo does not (the reference's mxFace)
  const ini = !photo && !/(^|\s)mx-ini(\s|$)/.test(className) ? ' mx-ini' : ''
  return (
    <span className={`peer-av${ini}${className ? ` ${className}` : ''}`} data-tint={tintOf(name)} aria-hidden="true">
      {photo ? <img src={photo} alt="" /> : initials(name)}
    </span>
  )
}

export const CURRENT_USER = 'Roger Bennett'
