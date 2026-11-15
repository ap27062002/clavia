/**
 * The platform's own reason from a failed auth call, in its words only. The SDK's error message
 * wraps it as "[UAFetchError] <reason> <url> : [<errorId>]" (LB-868); the reason itself is in
 * the error's `payload`. `fallback` is used when the platform gave no reason.
 * other-package-names: @unifyapps/app-builder-sdk [UAFetchError] payload errorMessage
 */
export function platformReason(error: unknown, fallback?: string): string | undefined {
  if (!error) return undefined
  const { payload, message } = error as { payload?: { errorMessage?: unknown; message?: unknown }; message?: unknown }
  const said = payload?.errorMessage ?? payload?.message
  if (typeof said === 'string' && said.trim()) return said.trim()
  if (typeof message !== 'string' || !message.trim()) return fallback
  const wrapped = /^\[UAFetchError\]\s*(.*?)\s+https?:\/\/\S+\s*:\s*\[[^\]]*\]\s*$/s.exec(message)
  return wrapped ? wrapped[1] || fallback : message
}
