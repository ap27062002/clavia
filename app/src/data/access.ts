// A person's side and level, read from their app roles against the settings row's
// `legalAccess` (dec.2026-11-19.side-and-level-roles-given-by-six-teams,
// legal-request.r.a-person-is-one-team-and-one-role, legal-intake-settings.f.legal-access).
//
// Each person is in one of six app teams, which gives them two app roles: a side role (Legal
// access or Non-Legal access) and a level role (Admin, Senior or Junior). The platform gives
// each tenant its own role ids, so the ids live in ONE place, the settings row's `legalAccess`,
// and nowhere in this code. There is no fallback id: an empty or unreadable setting refuses, so
// nobody is Legal and nobody is an admin by default.
//
// A share role (Admin, Contributor, Commenter on one chat, playbook or document) is never a side
// and never a level: it is not in `legalAccess`, so it counts for nothing here. Team ids are
// never read. The per-record tests (owner, assignee, deal team, shared with, reporting line)
// stay with their callers and sit beside these.

/** The settings row's `legalAccess`: this tenant's role ids for each side and each level. */
export interface LegalAccess {
  legalSideRoleIds: string[]
  nonLegalSideRoleIds: string[]
  adminRoleIds: string[]
  seniorRoleIds: string[]
  juniorRoleIds: string[]
  /** the app whose role rows these ids are read under, as the server's gates read it */
  applicationId?: string
}

/** No ids at all: what an empty, missing or unreadable setting reads as. Refuses every gate. */
export const NO_ACCESS: LegalAccess = Object.freeze({
  legalSideRoleIds: [],
  nonLegalSideRoleIds: [],
  adminRoleIds: [],
  seniorRoleIds: [],
  juniorRoleIds: [],
}) as LegalAccess

/** A list of non-empty strings, or nothing: anything else in the setting counts as no ids. */
function idList(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  if (!value.every((v) => typeof v === 'string')) return []
  return (value as string[]).map((v) => v.trim()).filter((v) => v.length > 0)
}

/**
 * Reads the stored `legalAccess` strictly. An object (or JSON text of one) with lists of
 * strings; a key that is missing or not a list of strings is an empty list, and anything that
 * is not an object is `NO_ACCESS`. Never fills a gap with an id of its own.
 */
export function parseLegalAccess(stored: unknown): LegalAccess {
  let value = stored
  if (typeof value === 'string') {
    try {
      value = JSON.parse(value)
    } catch {
      return NO_ACCESS
    }
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) return NO_ACCESS
  const v = value as Record<string, unknown>
  return {
    legalSideRoleIds: idList(v.legalSideRoleIds),
    nonLegalSideRoleIds: idList(v.nonLegalSideRoleIds),
    adminRoleIds: idList(v.adminRoleIds),
    seniorRoleIds: idList(v.seniorRoleIds),
    juniorRoleIds: idList(v.juniorRoleIds),
    ...(typeof v.applicationId === 'string' && v.applicationId.trim() ? { applicationId: v.applicationId.trim() } : {}),
  }
}

/**
 * The settings read as the gates take it. Rows already read are kept through a failed refetch,
 * as the session's roles are; with no rows, a read that is neither loading nor failed is paused
 * (react-query pauses a hidden tab's retry and any read while offline) and still waits, so it
 * never reads as an empty setting that refuses a Legal person.
 */
export function legalAccessFromRead(read: {
  data: { legalAccess?: unknown }[] | undefined
  loading: boolean
  error: unknown
}): { access: LegalAccess; loading: boolean; error: unknown } {
  if (read.data) return { access: parseLegalAccess(read.data[0]?.legalAccess), loading: false, error: undefined }
  if (read.error) return { access: NO_ACCESS, loading: false, error: read.error }
  return { access: NO_ACCESS, loading: true, error: undefined }
}

type RoleIds = readonly string[] | undefined
type Access = LegalAccess | undefined

function holdsAny(roleIds: RoleIds, ids: readonly string[] | undefined): boolean {
  if (!roleIds || !ids || ids.length === 0) return false
  return roleIds.some((id) => ids.includes(id))
}

/** On the Legal side: holds a Legal access side role, at any level. */
export function isLegalSide(roleIds: RoleIds, access: Access): boolean {
  return holdsAny(roleIds, access?.legalSideRoleIds)
}

/** On the Non-Legal side (a requester, actor.requester): holds a Non-Legal access side role. */
export function isNonLegalSide(roleIds: RoleIds, access: Access): boolean {
  return holdsAny(roleIds, access?.nonLegalSideRoleIds)
}

/** Holds the Admin level role, on either side. Never alone a legal admin. */
export function isAdminLevel(roleIds: RoleIds, access: Access): boolean {
  return holdsAny(roleIds, access?.adminRoleIds)
}

/** Holds the Senior level role, on either side. */
export function isSenior(roleIds: RoleIds, access: Access): boolean {
  return holdsAny(roleIds, access?.seniorRoleIds)
}

/** Holds the Junior level role, on either side. */
export function isJunior(roleIds: RoleIds, access: Access): boolean {
  return holdsAny(roleIds, access?.juniorRoleIds)
}

/** A legal admin (actor.legal-admin): the Legal access side role AND the Admin level role. */
export function isLegalAdmin(roleIds: RoleIds, access: Access): boolean {
  return isLegalSide(roleIds, access) && isAdminLevel(roleIds, access)
}

/** A lawyer (actor.lawyer): the Legal access side role and the Senior or Junior level role. */
export function isLawyer(roleIds: RoleIds, access: Access): boolean {
  return isLegalSide(roleIds, access) && (isSenior(roleIds, access) || isJunior(roleIds, access))
}

// ─── Another person's side ───────────────────────────────────────────────────
//
// The session names the signed-in person's own roles; nobody else's. For somebody else the
// platform keeps one ROLE_MAPPING row per principal and app: `u_<userId>_APPLICATION_<appId>`
// for the roles given to the person directly, and `ug_<teamId>_APPLICATION_<appId>` for the
// roles a team gives its members. A person's roles are their own row's plus the rows of every
// team they are on. The team ids only find those rows: no gate compares a team id.

/** The ROLE_MAPPING row key of a person (`u`) or a team (`ug`) in this app. */
export function roleMappingKey(kind: 'u' | 'ug', id: string, appId: string): string {
  return `${kind}_${id}_APPLICATION_${appId}`
}

/** `/api/lookup`'s ROLE_MAPPING answer, by row key: the role ids each row gives. A row with no
 *  readable list gives none. */
export function roleMappingsOf(answer: unknown): Map<string, string[]> {
  const objects = (answer as { response?: { objects?: unknown } } | undefined)?.response?.objects
  const rows = Array.isArray(objects) ? objects : objects && typeof objects === 'object' ? Object.values(objects) : []
  const out = new Map<string, string[]>()
  for (const row of rows) {
    const r = row as { id?: unknown; roleIds?: unknown; deleted?: unknown }
    if (typeof r?.id !== 'string' || r.deleted === true) continue
    out.set(r.id, idList(r.roleIds))
  }
  return out
}

/** Every app role `userId` holds: the person's own mapping row and their teams' rows. */
export function rolesOf(
  userId: string,
  teamIds: readonly string[],
  mappings: ReadonlyMap<string, readonly string[]>,
  appId: string,
): string[] {
  const keys = [roleMappingKey('u', userId, appId), ...teamIds.map((t) => roleMappingKey('ug', t, appId))]
  return [...new Set(keys.flatMap((k) => mappings.get(k) ?? []))]
}
