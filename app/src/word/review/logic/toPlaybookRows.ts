/** One stored record: either `{ id, properties }`, or already flat. */
export interface StoredRecord {
  id: string
  properties?: Record<string, unknown>
  [field: string]: unknown
}

/** One published playbook: its record's fields, plus the ids and names the pane needs. */
export type PlaybookRow = Record<string, unknown> & {
  /** The playbook record id. */
  id: string
  /** The artifact id, which is what Edit with AI takes (the analysis takes `id`). */
  artifactId: string
  /** The title the list prints. */
  name?: string
  /** The playbook's own name, the list's fallback title. */
  playbookName?: string
}

interface ArtifactFields {
  artifactName?: string
  pageInputs?: {
    title?: string
    data?: { entityId?: string }
    /** a copy of the playbook published with the artifact, on some */
    playbook?: Record<string, unknown>
  }
}

function fieldsOf(record: StoredRecord): Record<string, unknown> {
  const { properties } = record
  if (properties && typeof properties === 'object' && !Array.isArray(properties)) return properties
  const { id: _id, ...rest } = record
  return rest
}

/** The playbook record id an artifact points at. */
export function playbookIdOf(artifact: StoredRecord): string | undefined {
  const id = (fieldsOf(artifact) as ArtifactFields).pageInputs?.data?.entityId
  return typeof id === 'string' && id ? id : undefined
}

/**
 * Every published playbook, joined to its record. A reader allowed to see the artifact but not the
 * record still gets a row, from the copy published with the artifact, or with no content.
 */
export function toPlaybookRows(artifacts: StoredRecord[], playbooks: StoredRecord[]): PlaybookRow[] {
  const playbookById = new Map(playbooks.map((playbook) => [playbook.id, fieldsOf(playbook)]))

  return artifacts.reduce<PlaybookRow[]>((rows, artifact) => {
    const fields = fieldsOf(artifact) as ArtifactFields
    const pageInputs = fields.pageInputs
    const playbookId = playbookIdOf(artifact)
    if (!playbookId || !pageInputs) return rows

    const content = playbookById.get(playbookId) ?? pageInputs.playbook
    // the title is the playbook's name; artifactName can be an uploaded file's name
    const name = pageInputs.title || fields.artifactName
    const playbookName = typeof content?.name === 'string' ? content.name : undefined
    rows.push({
      ...content,
      id: playbookId,
      artifactId: artifact.id,
      ...(name ? { name } : {}),
      ...(playbookName ? { playbookName } : {}),
    })
    return rows
  }, [])
}

/** The ids of the playbook records the artifacts point at, without repeats. */
export function playbookIdsOf(artifacts: StoredRecord[]): string[] {
  return [...new Set(artifacts.map(playbookIdOf).filter((id): id is string => Boolean(id)))]
}
