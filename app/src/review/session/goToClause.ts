import type { DocumentHost, HostResult } from '@/documentHost/types'
import type { ReviewClause } from '../logic/reviewClauses'

/**
 * Go to for one clause (LB-895): by its words, or for a missing clause, which has none in the
 * document, the paragraph it would be added after; one the playbook wants left out goes nowhere.
 */
export function goToClauseIn(
  host: Pick<DocumentHost, 'goto' | 'gotoAddPoint'>,
  clause: Pick<ReviewClause, 'position' | 'addAt'> | undefined,
  text: string,
): Promise<HostResult> {
  if (clause?.position !== 'missing') return host.goto(text)
  return clause.addAt && host.gotoAddPoint
    ? host.gotoAddPoint(clause.addAt)
    : Promise.resolve({ ok: false, error: 'nowhere in the document to go to', data: null })
}
