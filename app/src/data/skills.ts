// Settings › Skills: Clavia's skills, the ones people add for themselves.
//
// A skill is a row of the platform's own `e_skill_ai_agent` object, the one the enterprise chat
// keeps its skills in (dec.2026-11-16.skills-are-kept-on-the-enterprise-chat-skill-object). The
// object is shared by many agents, so every read names Clavia: `accessibleTo` holds
// `ai_agent/clavia_agent`. Clavia's own built-in skills are kept out of the list, and so is any
// hidden row: Clavia keeps its skills confidential. Writes go through `Legal Intake | Skills`,
// which decides who may (anyone signed in adds; only the author changes or deletes).
import { useCallback, useMemo } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { internals, unwrap, type AutomationOutcome } from '@/data/callable'
import { SKILLS } from '@/data/callables'
import { useSignedInUser } from '@/data/signedInUser'
import { useData } from '@/lib/data'

export const SKILL_OBJECT = 'e_skill_ai_agent'
export const CLAVIA_AGENT = 'ai_agent/clavia_agent'

/** Clavia's own skills: never listed, never changed here (their record ids). */
export const BUILT_IN_SKILLS: ReadonlySet<string> = new Set([
  'clavia_intake_drafting_skill',
  'clavia_request_assistant_skill',
  'clavia_word_addin_skill',
  'clavia_document_review_skill',
  'clavia_clause_guidance_skill',
])

interface SkillRow {
  id: string
  name?: unknown
  description?: unknown
  skill?: unknown
  accessibleTo?: unknown
  isHidden?: unknown
  ownerUserId?: string
  modifiedTime?: unknown
  createdTime?: unknown
}

export interface Skill {
  id: string
  name: string
  description: string
  /** the instructions under the front matter: what the editor's SKILL.md shows */
  body: string
  /** the whole SKILL.md as stored */
  markdown: string
  updatedAt: number
  /** the signed-in person added it, so they may edit and delete it */
  mine: boolean
}

const text = (v: unknown) => (typeof v === 'string' ? v : '')

/**
 * One value of a front matter key, read as YAML reads it: a "double-quoted" value (the way
 * `Legal Intake | Skills` writes it) with its escapes, a 'single-quoted' value, a `>` or `|` block
 * of the indented lines under it, or a plain value up to a ` #` comment.
 */
function frontValue(lines: string[], key: string): string {
  const at = lines.findIndex((l) => new RegExp(`^${key}:(?:[ \\t]|$)`).test(l))
  if (at < 0) return ''
  const raw = lines[at]!.slice(key.length + 1).trim()
  const block = /^([>|])[+-]?\d*[ \t]*(?:#.*)?$/.exec(raw)
  if (block) {
    const under: string[] = []
    for (const l of lines.slice(at + 1)) {
      if (l.trim() && !/^[ \t]/.test(l)) break
      under.push(l)
    }
    const indent = Math.min(...under.filter((l) => l.trim()).map((l) => /^[ \t]*/.exec(l)![0].length))
    const text = under.map((l) => l.slice(Number.isFinite(indent) ? indent : 0).trimEnd())
    if (block[1] === '|') return text.join('\n').trim()
    // folded: lines join with a space, a blank line stays a line break
    return text
      .join('\n')
      .split(/\n[ \t]*\n/)
      .map((para) => para.split('\n').map((l) => l.trim()).filter(Boolean).join(' '))
      .join('\n')
      .trim()
  }
  if (raw.startsWith('"')) {
    const end = /^"((?:[^"\\]|\\.)*)"/.exec(raw)
    if (end) {
      try {
        return JSON.parse(`"${end[1]}"`) as string
      } catch {
        return end[1]!.replace(/\\(.)/g, '$1')
      }
    }
  }
  if (raw.startsWith("'")) {
    const end = /^'((?:[^']|'')*)'/.exec(raw)
    if (end) return end[1]!.replace(/''/g, "'")
  }
  return raw.replace(/[ \t]+#.*$/, '').trim()
}

/** The front matter block at the top of a SKILL.md, its lines in group 1; the file may carry none, and a block may hold no lines (`---\n---`), so the group and its empty line are optional. */
const FRONT_MATTER = /^\uFEFF?---[ \t]*\r?\n(?:([\s\S]*?)\r?\n)?---[ \t]*(?:\r?\n|$)/

/**
 * True when the SKILL.md's front matter carries a description line, even one left empty.
 * A file with no such line keeps the description the skill already has; one with an empty line
 * emptied it on purpose or by mistake, and a save must not read that as "no change" (LB-1315).
 */
export function hasDescriptionLine(md: string): boolean {
  const m = FRONT_MATTER.exec(md)
  if (!m) return false
  return (m[1] ?? '').split(/\r?\n/).some((line) => /^description:(?:[ \t]|$)/.test(line))
}

/** Splits a SKILL.md into its front matter's name and description, and the body under it. */
export function parseSkillMarkdown(md: string): { name: string; description: string; body: string } {
  const m = FRONT_MATTER.exec(md)
  if (!m) return { name: '', description: '', body: md }
  const lines = (m[1] ?? '').split(/\r?\n/)
  return {
    name: frontValue(lines, 'name'),
    description: frontValue(lines, 'description'),
    body: md.slice(m[0].length).replace(/^\r?\n/, ''),
  }
}

/**
 * What an uploaded .md file adds: its front matter's name and description, or, with none, the
 * file name for the name and the first line of text for the description.
 */
export function skillFromFile(fileName: string, md: string): { name: string; description: string; body: string } {
  const parsed = parseSkillMarkdown(md)
  // with front matter the name and the description come from it alone: a missing one is left
  // empty, and the screen opens "Create a skill" filled with what the file has
  if (FRONT_MATTER.test(md)) return parsed
  const base = fileName.replace(/\.md$/i, '').trim()
  const firstLine =
    parsed.body
      .split(/\r?\n/)
      .map((l) => l.replace(/^#+\s*/, '').trim())
      .find(Boolean) ?? ''
  return {
    name: base.toUpperCase() === 'SKILL' ? '' : base,
    description: firstLine.slice(0, 1024),
    body: parsed.body,
  }
}

/** Keeps a row only when it is one of Clavia's skills a person added, not a built-in or hidden one. */
export function isListedSkill(row: SkillRow): boolean {
  const to = Array.isArray(row.accessibleTo) ? row.accessibleTo : []
  return to.includes(CLAVIA_AGENT) && row.isHidden !== true && !BUILT_IN_SKILLS.has(row.id)
}

export function skillOf(row: SkillRow, myId: string | undefined): Skill {
  const markdown = text(row.skill)
  const parsed = parseSkillMarkdown(markdown)
  return {
    id: row.id,
    name: text(row.name).trim() || parsed.name || 'Untitled skill',
    description: text(row.description) || parsed.description,
    body: parsed.body,
    markdown,
    updatedAt: Number(row.modifiedTime ?? row.createdTime ?? 0) || 0,
    mine: !!myId && row.ownerUserId === String(myId),
  }
}

/** The listed skills, newest change first. */
export function skillsOf(rows: SkillRow[] | undefined, myId: string | undefined): Skill[] {
  return (rows ?? [])
    .filter(isListedSkill)
    .map((r) => skillOf(r, myId))
    .sort((a, b) => b.updatedAt - a.updatedAt)
}

/** The search box: every word, in any order, in the name or the description. */
export function matchesSkill(skill: Skill, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const hay = `${skill.name}\n${skill.description}`.toLowerCase()
  return words.every((w) => hay.includes(w))
}

/** "3h ago", "12d ago", "1mo ago", as the enterprise chat's Skills table says it. */
export function updatedAgo(at: number, now = Date.now()): string {
  if (!at) return ''
  const s = Math.max(0, Math.floor((now - at) / 1000))
  if (s < 60) return 'just now'
  const m = Math.floor(s / 60)
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  const d = Math.floor(h / 24)
  if (d < 30) return `${d}d ago`
  const mo = Math.floor(d / 30)
  if (mo < 12) return `${mo}mo ago`
  return `${Math.floor(d / 365)}y ago`
}

const CLAVIA_ONLY = [{ property: 'properties.accessibleTo', filter: { operator: 'EQUAL' as const, value: CLAVIA_AGENT } }]
const NEWEST = [{ field: 'modifiedTime', order: 'DESC' as const }]

/** Clavia's skills people added, as the Skills tab lists them. */
export function useSkills() {
  const me = useSignedInUser()
  const { data, loading, error } = useData<SkillRow[]>('clavia-skills', 'storage', {
    object: SKILL_OBJECT,
    where: CLAVIA_ONLY,
    sort: NEWEST,
    limit: 500,
  })
  const skills = useMemo(() => skillsOf(data, me.userId), [data, me.userId])
  return { skills, loading: loading || me.loading, error }
}

export type SkillOp = 'create' | 'update' | 'delete'

export interface SkillInput {
  op: SkillOp
  skillId?: string
  name?: string
  description?: string
  body?: string
}

export function skillRequest(input: SkillInput) {
  return {
    id: SKILLS.id,
    context: SKILLS.context,
    inputs: {
      ...SKILLS.storedInputs,
      parameters: {
        __internals__: internals(),
        op: input.op,
        skillId: input.skillId ?? '',
        name: input.name ?? '',
        description: input.description ?? '',
        body: input.body ?? '',
      },
    },
  }
}

const isSkillRead = (key: readonly unknown[]) => JSON.stringify(key).includes(`"object_type":"${SKILL_OBJECT}"`)

/**
 * Creates, saves or deletes a skill through `Legal Intake | Skills`, then reads the list again.
 * A refusal throws the automation's own sentence. Answers the skill's id.
 */
export function useSkillAction() {
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  const queryClient = useQueryClient()
  return useCallback(
    async (input: SkillInput) => {
      const fallback = input.op === 'delete' ? 'The skill was not deleted. Try again.' : 'The skill was not saved. Try again.'
      const out = unwrap<AutomationOutcome & { skillId?: string }>(await mutateAsync({ data: skillRequest(input) }), fallback)
      await queryClient.invalidateQueries({ predicate: (q) => isSkillRead(q.queryKey) })
      const id = out.skillId || input.skillId || ''
      // a create that answers no id cannot open its editor: say so rather than open nothing
      if (!id) throw new Error(fallback)
      return id
    },
    [mutateAsync, queryClient],
  )
}
