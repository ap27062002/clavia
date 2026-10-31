// The clauses of a running analysis, as each one finishes.
//
// A run takes minutes, and the request that starts it is cut long before it ends (about 60
// seconds on orbit), so the reply alone never brings the clauses. The analysis automation
// publishes each finished clause on this app's `signalRecommendation` topic (its Send MQTT
// steps, pointed at Legal Brain on orbit on 2026-10-31), and the pane adds each one as it lands.
// The old add-in's playbook block did the same (www ContractReview/session/recommendationStream).

import { useMqttSubscribe } from '@unifyapps/app-builder-sdk'

import type { AnalysisIssue, AnalysisPosition } from '@/data/wordPlaybooks'
import { addSessionIssues, getSession, sessionKeys } from './store'

export const CLAUSE_TOPIC = 'signalRecommendation'

/** One message from the automation's Send MQTT step. Every field is the model's, so optional. */
interface ClauseMessage {
  artifactsId?: string
  clauseTitle?: string
  clauseText?: string
  clauseUpdatedText?: string
  rationale?: string
  recommendation?: string
  classification?: string
  positions?: AnalysisPosition[]
}

/**
 * The clause in a message, or nothing when the message belongs to another run. Every reader of
 * the app hears every run, so the playbook artifact being waited on tells this run's apart.
 */
export function toStreamedIssue(message: unknown, artifactId: string): AnalysisIssue | undefined {
  if (!message || typeof message !== 'object') return undefined
  const clause = message as ClauseMessage
  if (!artifactId || clause.artifactsId !== artifactId) return undefined
  return {
    provision: clause.clauseTitle,
    clauseText: clause.clauseText,
    updatedClauseText: clause.clauseUpdatedText,
    rationale: clause.rationale,
    recommendation: clause.recommendation,
    classification: clause.classification,
    positions: clause.positions,
  }
}

/**
 * Adds each streamed clause to the review session waiting on it. Mounted by the pane itself
 * (`WordPaneScreen`), not the playbook screen: a run goes on while the person reads Ask, and
 * the clauses it streams then must not be lost.
 */
export function useClauseStream() {
  useMqttSubscribe(CLAUSE_TOPIC, (message) => {
    for (const key of sessionKeys()) {
      const watched = getSession(key).watched
      const issue = watched && toStreamedIssue(message, watched.artifactId)
      if (watched && issue) addSessionIssues(key, watched.playbookId, [issue])
    }
  })
}
