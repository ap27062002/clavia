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
export function playbookForAgent(pb: Pick<Playbook, 'name' | 'clauses'>): string {
  const out: string[] = [`# ${pb.name}`]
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
  'This is the playbook as it reads now, including edits made by hand. Start every change from it, keep everything you are not asked to change exactly as written here, and save the whole playbook.'
