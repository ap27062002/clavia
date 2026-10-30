// What a list footer says about the page you are on.
//
// Pure because the thing that can be wrong is ARITHMETIC a reader checks against the rows in
// front of them: an off-by-one on the first index, a range that runs past the total, or a
// count claimed when the server never stated one. None of those break a build.

/**
 * "1–25 of 143", or "1–25" when the server stated no total, or "0" for an empty page.
 *
 * `offset` is 0-based and the range is 1-based, because a person counts from one.
 *
 * NO TOTAL IS NOT ZERO. `includeTotalCount` is asked for, but a read can answer without one,
 * and inventing a count from the page size would be indistinguishable from a real total on a
 * single full page — the mistake `pageHasMore` exists to avoid. Saying less is correct.
 */
export function pageSay(offset: number, rows: number, total?: number): string {
  if (rows <= 0) return total !== undefined && total > 0 ? `0 of ${total}` : '0'
  const first = offset + 1
  const last = offset + rows
  if (total === undefined) return `${first}–${last}`
  // A total that disagrees with the page is the server's to settle, not ours to paper over:
  // show the range as read and the total as stated rather than clamping one to the other.
  return `${first}–${last} of ${total}`
}
