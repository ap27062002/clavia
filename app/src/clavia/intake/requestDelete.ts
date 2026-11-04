// The question a request's Delete asks before it runs (LB-336, legal-request.delete.t.menu-item and
// legal-request.delete.t.row-item): one sentence for the request page and the Intake list row.
//
// The delete is permanent: `Legal Intake | Delete Request` takes the request, its thread, every
// document with all its versions and every comment for good (dec.2026-10-28.delete-is-a-hard-delete;
// pm:answers.md "Both permanent"). `legal-request.delete.t.no-warning` asks the words to name the
// thread AND the replies the person who asked can read, so the requester is named, not described.
export function requestDeleteLead(requester: string | null | undefined): string {
  return (
    `This takes the request away permanently, with its whole thread — including the messages and ` +
    `replies ${requester || 'the person who asked'} can read — and every document on it with all its ` +
    `versions. It cannot be undone.`
  )
}
