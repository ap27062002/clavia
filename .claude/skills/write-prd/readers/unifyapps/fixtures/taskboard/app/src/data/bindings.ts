// provision_data_sources writes this file. The five bindings serve every object.
export const ENTITY = {
  task: 'tb_task',
  comment: 'tb_comment',
} as const satisfies Record<string, string>

export const FETCH = {
  id: "e_6b0000000000000000000b01",
  context: {"appName": "storage_by_unifyapps", "resourceName": "storage_by_unifyapps_fetch_records"},
  storedInputs: {
  "numberOfRecordsToFetch": "MULTIPLE",
  "object_type": "{{object_type}}"
},
  overridable: ["object_type"],
} as const

export const CREATE = {
  id: "e_6b0000000000000000000b02",
  context: {"appName": "storage_by_unifyapps", "resourceName": "storage_by_unifyapps_create_record"},
  storedInputs: {
  "useRawPayload": true,
  "object_type": "{{object_type}}",
  "rawPayload": "{{rawPayload}}"
},
  overridable: ["object_type", "rawPayload"],
} as const

export const UPDATE = {
  id: "e_6b0000000000000000000b03",
  context: {"appName": "storage_by_unifyapps", "resourceName": "storage_by_unifyapps_update_record_by_id"},
  storedInputs: {
  "useRawPayload": true,
  "object_type": "{{object_type}}",
  "recordId": "{{recordId}}",
  "rawPayload": "{{rawPayload}}"
},
  overridable: ["object_type", "recordId", "rawPayload"],
} as const

export const DELETE = {
  id: "e_6b0000000000000000000b04",
  context: {"appName": "storage_by_unifyapps", "resourceName": "storage_by_unifyapps_delete_record_by_id"},
  storedInputs: {
  "object_type": "{{object_type}}",
  "entityId": "{{entityId}}"
},
  overridable: ["object_type", "entityId"],
} as const
