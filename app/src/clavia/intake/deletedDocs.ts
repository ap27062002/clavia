/**
 * A deleted document leaves the request page the moment its delete answers, not when the next
 * read of the list says so (LB-1020, legal-document.delete.k.changed-while-open). The page reads
 * the list again after the delete, but that read can still come back with the document in it —
 * the role test of 21 November saw it stay until a reload (R-20). A delete cannot be undone
 * (legal-document.delete.r.nothing-brings-a-deleted-document-back), so hiding the id for the rest
 * of the page's life is always right.
 */
export function withoutDeleted<T extends { id: string }>(
  rows: T[] | undefined,
  deleted: ReadonlySet<string>,
): T[] | undefined {
  if (!rows || deleted.size === 0) return rows
  const kept = rows.filter((row) => !deleted.has(row.id))
  return kept.length === rows.length ? rows : kept
}
