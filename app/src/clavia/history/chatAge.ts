// How old a conversation is, as the enterprise chat's chat rows say it
// (EnterpriseSearchChatSearchModal formatChatAge + AgePill): "Just now" under a whole minute,
// then the compact distance and "ago" — "5m ago", "6h ago", "2d ago", "2mo ago", "1y ago".
// The distance is date-fns' formatDistanceStrict with its English unit letters, which is
// what carbon's formatShortTimeAgo does under that formatter.
import { formatDistanceStrict, type Locale } from 'date-fns'

const UNITS: Record<string, string> = { xSeconds: 's', xMinutes: 'm', xHours: 'h', xDays: 'd', xWeeks: 'w', xMonths: 'mo', xYears: 'y' }

const SHORT: Pick<Locale, 'formatDistance'> = {
  formatDistance: (token, count) => `${count}${UNITS[token] ?? ''}`,
}

const MINUTE_MS = 60 * 1000

/** Under a whole minute old the row says "Just now" instead of a distance. */
export const isJustNow = (at: number, now: number = Date.now()) => Math.floor((now - at) / MINUTE_MS) < 1

/** "5m", "20h", "1mo": the compact distance from `at` to now. */
export const chatAgeDistance = (at: number, now: number = Date.now()) => formatDistanceStrict(at, now, { locale: SHORT as Locale })

/** What a row's TIME & DATE column says: "Just now", or "<distance> ago". */
export const chatAge = (at: number | undefined, now: number = Date.now()) => {
  if (!at) return ''
  return isJustNow(at, now) ? 'Just now' : `${chatAgeDistance(at, now)} ago`
}
