// The question a request's Delete asks before it runs (LB-336, LB-577; legal-request.delete.t.menu-item
// and legal-request.delete.t.row-item): one title and one sentence for the request page and the
// Intake list row, in the prototype's words (proto:src/modules-work.js "its documents and its history
// are deleted").
//
// The delete is permanent: `Legal Intake | Delete Request` takes the request, its thread, every
// document with all its versions and every comment for good (dec.2026-10-28.delete-is-a-hard-delete).
// It sends nothing to anybody, so the person who asked is not told, and the sentence says so.
export function requestDeleteTitle(key: string | null | undefined): string {
  return key?.trim() ? `Delete ${key.trim()}?` : 'Delete this request?'
}

export function requestDeleteLead(
  title: string | null | undefined,
  requester: string | null | undefined,
): string {
  const what = title?.trim() ? `“${title.trim()}”` : 'This request'
  const first = requester?.trim().split(/\s+/)[0]
  return `${what}, its documents and its history are deleted. ${first || 'The person who asked'} is not told.`
}
