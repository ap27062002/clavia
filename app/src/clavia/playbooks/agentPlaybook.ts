// What the playbook chat reads from the agent and hands to it, as plain functions, so tests
// can reach them without mounting the copilot.
import type { CopilotMessage } from '@unifyapps/app-builder-sdk/hooks/copilot'
import type { Playbook } from '@/clavia/data/playbooks'

/**
 * The agent's own playbook record in the NEWEST reply canvas, with when that reply was written.
 * Picked by `createdTime`, not by place in the list: a conversation read back comes newest
 * first, so the last canvas in the list is the oldest one. Read from the end, every change
 * after the first came back as the first canvas, looked like nothing new, and was never
 * brought in (LB-218). Without times, the later place in the list wins.
 */
export function agentPlaybookOf(all: CopilotMessage[]): { artifactId: string; entityId: string; at: number } | undefined {
  let newest: { artifactId: string; entityId: string; at: number } | undefined
  for (const m of all) {
    type Canvas = { type?: string; props?: { pageInputs?: { artifactId?: string; data?: { entityType?: string; entityId?: string } } } }
    const canvas = (m as { previewDetails?: { canvas?: Canvas } }).previewDetails?.canvas
    const inputs = canvas?.props?.pageInputs
    const data = inputs?.data
    if (canvas?.type !== 'playbook_viewer' || !inputs?.artifactId || data?.entityType !== 'e_playbook' || !data.entityId) continue
    const at = m.createdTime ?? 0
    if (!newest || at >= newest.at) newest = { artifactId: inputs.artifactId, entityId: data.entityId, at }
  }
  return newest
}

/**
 * The playbook as it reads now, for the agent. It keeps its own copy of what it built, and
 * that copy never sees edits made by hand on the sheet; without this, the agent's next save
 * (and the import that follows it) would put them back the way the agent last wrote them.
 */
export function playbookForAgent(pb: Pick<Playbook, 'name' | 'clauses'> & { description?: string }): string {
  const out: string[] = [`# ${pb.name}`]
  // the description is the person's too: an agent copy without it comes back with one of its own
  if (pb.description?.trim()) out.push('', `Description: ${pb.description.trim()}`)
  let section = ''
  pb.clauses.forEach((c, i) => {
    if ((c.section || 'General') !== section) {
      section = c.section || 'General'
      out.push('', `## ${section}`)
    }
    out.push('', `### ${i + 1}. ${c.topic || 'Untitled clause'}`, `Starting position: ${c.preferred}`, `Not acceptable: ${c.walkaway}`)
    c.fallbacks.forEach((f, n) => f.text && out.push(`Fallback ${n + 1}: ${f.text}`))
  })
  return out.join('\n')
}

export const CURRENT_PLAYBOOK_NOTE =
  'This is the playbook as it reads now, including edits made by hand. Start every change from it, keep everything you are not asked to change exactly as written here (its description included), and save the whole playbook.'

/** What the person last asked in the conversation: the newest of their messages, by time. */
export function lastAsk(all: CopilotMessage[]): string {
  let newest: { text: string; at: number } | undefined
  for (const m of all) {
    const one = m as { messageType?: string; text?: string; createdTime?: number }
    // the copilot's own name for a person's message
    if (one.messageType !== 'Fan' || typeof one.text !== 'string') continue
    const at = one.createdTime ?? 0
    if (!newest || at >= newest.at) newest = { text: one.text, at }
  }
  return newest?.text ?? ''
}

const ASKS_ABOUT_DESCRIPTION = /\b(description|describe it|summary)\b/i

/**
 * The description to write back after the agent's playbook is brought in, or null when the
 * import's own may stand (PB-01).
 *
 * The import copies the agent's record whole, and the agent's record carries a description
 * of its own making ("Negotiation positions, red lines and fallbacks for this playbook.")
 * whatever it was asked. So an ask to add one clause replaced the person's description. The
 * description the playbook had before the turn is kept, unless it had none, the import kept
 * it anyway, or the person asked about the description in the message the agent answered.
 */
export function descriptionToKeep(before: string | undefined, imported: string | undefined, ask: string): string | null {
  const was = (before ?? '').trim()
  if (!was) return null
  if ((imported ?? '').trim() === was) return null
  if (ASKS_ABOUT_DESCRIPTION.test(ask)) return null
  return before ?? null
}
