/**
 * The platform's own reason from a failed auth call, in its words only. The SDK's error message
 * wraps it as "[UAFetchError] <reason> <url> : [<errorId>]" (LB-868); the reason itself is in
 * the error's `payload`. `fallback` is used when the platform gave no reason, including when the
 * SDK filled the reason with its own "Failed to fetch" (a 500 with an empty body, LB-1250) or the
 * call never reached the platform and the browser wrote the message.
 * other-package-names: @unifyapps/app-builder-sdk [UAFetchError] payload errorMessage
 */

/* The browser's own words when a call never reached the platform (Chromium, Firefox, Safari),
   with the SDK's request id when it is there: not a reason, so the caller's fallback shows. */
const NO_REASON = /^(failed to fetch|networkerror when attempting to fetch resource\.?|load failed)(\s+(?:req_\S+|\S*[\d_-]\S*))?$/i

export function platformReason(error: unknown, fallback?: string): string | undefined {
  if (!error) return undefined
  const { payload, message } = error as { payload?: { errorMessage?: unknown; message?: unknown }; message?: unknown }
  const said = payload?.errorMessage ?? payload?.message
  if (typeof said === 'string' && said.trim()) return said.trim()
  if (typeof message !== 'string' || !message.trim()) return fallback
  const wrapped = /^\[UAFetchError\]\s*(.*?)\s+https?:\/\/\S+\s*:\s*\[[^\]]*\]\s*$/s.exec(message)
  const reason = wrapped ? wrapped[1] : message
  return reason && !NO_REASON.test(reason) ? reason : fallback
}
