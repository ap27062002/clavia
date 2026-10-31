// Who the assignee picker offers, in the prototype's order (LB-126, proto mxAssignPicker):
// the suggested owner first when there is one, then the signed-in person marked You, then
// everyone else in legal by name. The one who has it is ticked where they stand.

export interface PickerPerson {
  id: string
  name: string
}

export interface PickerRow {
  id: string
  name: string
  on: boolean
  you: boolean
  /** "Suggested · …", only on the suggested row */
  why?: string
  /** the first row after the suggested one, which the prototype rules off */
  after?: boolean
}

export interface Suggestion {
  id: string
  why: string
}

export function assigneeRows(
  legal: readonly PickerPerson[],
  { assigneeId, meId, suggestion }: { assigneeId?: string; meId?: string; suggestion?: Suggestion | null },
): PickerRow[] {
  const byName = [...legal].sort((a, b) => Number(b.id === meId) - Number(a.id === meId) || a.name.localeCompare(b.name))
  const lead = suggestion && !assigneeId ? byName.find((p) => p.id === suggestion.id) : undefined
  const ordered = lead ? [lead, ...byName.filter((p) => p !== lead)] : byName
  return ordered.map((p, i) => ({
    id: p.id,
    name: p.name,
    on: p.id === assigneeId,
    you: !!meId && p.id === meId,
    ...(p === lead ? { why: `Suggested · ${suggestion!.why}` } : {}),
    ...(lead && i === 1 ? { after: true } : {}),
  }))
}

/**
 * The owner the routing rule that matched this request names — the one suggestion the data can
 * stand behind. Nothing is offered when the request is assigned, when no rule matched, or when
 * the rule names nobody who is in legal.
 */
export function ruleSuggestion(
  r: { assignee?: string; rule_name?: string },
  rules: readonly { name?: string; rule_key?: string; assign_to?: string }[],
  legal: readonly PickerPerson[],
): Suggestion | null {
  if (r.assignee || !r.rule_name) return null
  // The request keeps the rule's name, or its key when the rule has no name (adaptRequest).
  const rule = rules.find((x) => (x.name ?? x.rule_key) === r.rule_name)
  if (!rule?.assign_to || !legal.some((p) => p.id === rule.assign_to)) return null
  return { id: rule.assign_to, why: `The “${rule.name ?? rule.rule_key}” rule` }
}
