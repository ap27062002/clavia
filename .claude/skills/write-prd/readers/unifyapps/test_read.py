#!/usr/bin/env python3
"""Tests for the UnifyApps reader. Each test reads a small made-up app.

    python3 <plugin>/skills/write-prd/readers/unifyapps/test_read.py

The app is written to a temp folder: a few saved automations and objects,
and a few React files. Names are plain (acme_, Order, Task), not from any
real app. Python 3 standard library only.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(HERE)), "book", "scripts"))
from parse import SRC  # noqa: E402

# automation ids (24 hex characters, like the platform's)
ORDER_CRUD = "a00000000000000000000001"
QUEUE = "a00000000000000000000002"
TASK_WRITE = "a00000000000000000000003"
LIST_ADD = "a00000000000000000000004"
LIST_REMOVE = "a00000000000000000000005"
SYNC = "a00000000000000000000006"
NOTE_SAVE = "a00000000000000000000007"
NOTE_READ = "a00000000000000000000008"
STEP_SAVE = "a00000000000000000000009"
DYNAMIC_CRUD = "a0000000000000000000000a"
STATIC_CRUD = "a0000000000000000000000b"
REPORT_RUN = "a0000000000000000000000c"
WIDGET_CRUD = "a0000000000000000000000d"
TREE_MOVE = "a0000000000000000000000e"
FLOW_SAVE = "a0000000000000000000000f"
STOCK_LOOKUP = "a00000000000000000000010"
STOCK_REPORT = "a00000000000000000000011"
BLANK_RULE = "a00000000000000000000012"
STOCK_ADD = "a00000000000000000000013"
STOCK_SELL = "a00000000000000000000014"
STOCK_SEARCH = "a00000000000000000000015"
STOCK_PRICE = "a00000000000000000000016"
STOCK_FIND_READ = "a00000000000000000000017"
STOCK_FIND_WRITE = "a00000000000000000000018"


def start(props, enum=None, title=None):
    setup = {"type": "object", "properties": {k: {"type": "string"} for k in props}, "required": []}
    if "action" in props:
        if enum:
            setup["properties"]["action"]["enum"] = enum
        if title:
            setup["properties"]["action"]["title"] = title
    return {"id": "n_start", "type": "START", "context": {"resourceName": "callables_from_automation"},
            "inputs": {"setup": setup}}


def write(table, op="update_record", nid="n_w"):
    return {"id": nid, "type": "ACTION", "context": {"resourceName": "storage_by_unifyapps_" + op},
            "inputs": {"object_type": table}}


def read(table, nid="n_r"):
    return {"id": nid, "type": "ACTION", "context": {"resourceName": "storage_by_unifyapps_fetch_records"},
            "inputs": {"object_type": table}}


def call(aid, nid="n_c"):
    return {"id": nid, "type": "CALL_WORKFLOW", "inputs": {"automationId": aid, "parameters": {}}}


def code(text, nid="n_code"):
    return {"id": nid, "type": "ACTION", "context": {"resourceName": "code_by_unifyapps"},
            "inputs": {"code": text, "parameters": {"action": "{{ n_start.outputs.action }}"}}}


FLOW_SAVE_CODE = ("def ss = steps\n"
                  "def KEYS = [\n  callHook: ['hookId', 'payload'], addToList: ['staticListId'],\n"
                  "  addToCrm: ['crmProjectId'], changeOwner: ['newOwnerId'],\n]\n"
                  "for (def s : ss) {\n  def kind = s['kind']\n"
                  "  def scfg = (s['config'] instanceof Map) ? s['config'] : [:]\n"
                  "  for (def k : (KEYS[kind] ?: [])) { def v = scfg[k] }\n}\n")

AUTOMATIONS = {
    ORDER_CRUD: ("Acme | Order CRUD", [start(["action", "order_id"], enum=["create", "pause", "resume", "rename"]),
                                       write("acme_order")]),
    QUEUE: ("Acme | Run queue", [start(["action", "run_id"], title="Action (list, pause, resume, abort)"),
                                 write("acme_run")]),
    TASK_WRITE: ("Acme | Task update", [start(["task_id"]), write("acme_task")]),
    LIST_ADD: ("Acme | List members add", [start(["list_id"]), write("acme_list_member", "create_record")]),
    LIST_REMOVE: ("Acme | List member remove", [start(["list_id"]), write("acme_list_member", "delete_record")]),
    SYNC: ("Acme | Sync now", [start(["user_id"]), write("acme_sync")]),
    NOTE_SAVE: ("Acme | Note save", [start(["note_id"]), write("acme_note")]),
    NOTE_READ: ("Acme | Note read", [start(["note_id"]), {"id": "n_r", "type": "ACTION",
                                                         "context": {"resourceName": "storage_by_unifyapps_fetch_records"},
                                                         "inputs": {"object_type": "acme_note"}}]),
    STEP_SAVE: ("Acme | Step save", [start(["flow_id"]), write("acme_flow"),
                                     code("def kinds = ['email', 'wait', 'alert', 'score', 'data', 'stamp', 'webhook', 'task', 'appendField']\n"
                                          "return kinds")]),
    DYNAMIC_CRUD: ("Acme | Dynamic list CRUD", [start(["action", "dynamic_list_id"], enum=["clone", "archive", "delete"]), write("acme_dynamic_list")]),
    REPORT_RUN: ("Acme | Report run", [start(["report_id"]), write("acme_report_run", "create_record")]),
    WIDGET_CRUD: ("Acme | Widget CRUD", [start(["action", "widget_id"], enum=["create", "update", "archive", "unarchive", "move"]),
                                         write("acme_widget")]),
    TREE_MOVE: ("Acme | Tree node move", [start(["node_id"]), write("acme_tree_node")]),
    FLOW_SAVE: ("Acme | Flow save", [start(["flow_id"]), write("acme_flow"),
                                     {"id": "n_keys", "type": "ACTION", "context": {"resourceName": "code_by_unifyapps"},
                                      "inputs": {"code": FLOW_SAVE_CODE, "parameters": {"steps": "{{ n_start.outputs.steps }}"}}}]),
    # only reads, and 2 others call it
    STOCK_LOOKUP: ("Acme | Stock lookup", [start(["sku"]), read("acme_stock")]),
    STOCK_ADD: ("Acme | Stock add", [start(["sku"]), call(STOCK_LOOKUP), call(BLANK_RULE, "n_c2"), write("acme_stock", "create_record")]),
    STOCK_SELL: ("Acme | Stock sell", [start(["sku"]), call(STOCK_LOOKUP), call(STOCK_FIND_READ, "n_c2"), write("acme_stock")]),
    # a read-only automation and a writer whose names give the same id; the reader's name sorts first
    STOCK_FIND_READ: ("Acme | Stock find", [start(["sku"]), read("acme_stock")]),
    STOCK_FIND_WRITE: ("Acme | Stock-find", [start(["sku"]), write("acme_stock")]),
    # only reads, and nothing calls it but itself
    STOCK_REPORT: ("Acme | Stock report", [start(["sku"]), read("acme_stock"), call(STOCK_REPORT)]),
    # only works out a value: it reads no table, so no thing can hold its row
    BLANK_RULE: ("Acme | Blank rule", [start(["value"]), code("return value == null")]),
    # only reads: a button calls one, and a screen opening calls the other
    STOCK_SEARCH: ("Acme | Stock search", [start(["sku"]), read("acme_stock")]),
    STOCK_PRICE: ("Acme | Stock price", [start(["sku"]), read("acme_stock")]),
    STATIC_CRUD: ("Acme | Static list CRUD", [start(["action", "static_list_id"], enum=["clone", "archive", "delete"]), write("acme_static_list")]),
}

OBJECTS = {
    "acme_order": {"name": {"type": "string"}},
    "acme_stock": {"sku": {"type": "string"}},
    "acme_run": {"state": {"type": "string"}},
    "acme_task": {"title": {"type": "string"}, "priority": {"type": "string", "enum": ["low", "high"]},
                  "status": {"type": "string", "oneOf": [{"const": "open"}, {"const": "done"}]}},
    "acme_list_member": {"list_id": {"type": "string"}},
    "acme_sync": {"state": {"type": "string"}},
    "acme_note": {"body": {"type": "string"}},
    "acme_flow": {"steps": {"type": "array", "items": {"type": "object"}}},
    "acme_dynamic_list": {"rule_tree": {"type": "object", "properties": {
        "list_id": {"type": "string"},
        "children": {"type": "array", "items": {"type": "object", "properties": {"constraints": {"type": "object"}}}}}}},
    "acme_static_list": {"name": {"type": "string"}},
    "acme_report_run": {"rows": {"type": "integer"}},
    "acme_widget": {"name": {"type": "string"}},
    "acme_tree_node": {"parent_id": {"type": "string"}},
    "acme_hook_endpoint": {"url": {"type": "string"}},
    "acme_hook_call": {"hook_id": {"type": "string", "foreignKey": {"reference": "ENTITY_ID:acme_hook_endpoint"}}},
    "acme_task_template": {"name": {"type": "string"}},
    "acme_sales_person": {"name": {"type": "string"}},
    "acme_person": {"owner_id": {"type": "string", "foreignKey": {"reference": "ENTITY_ID:acme_sales_person"}}},
    # free JSON: the schema names no keys, the frontend code says what is in it
    "acme_report": {"dynamic_list": {"type": "object", "title": "Dynamic List"}},
}

FRONTEND = {
    "data/callables.ts": f"""
export const ORDER = '{ORDER_CRUD}'
export const QUEUE = '{QUEUE}'
export const TASK = '{TASK_WRITE}'
export const LIST_ADD = '{LIST_ADD}'
export const LIST_REMOVE = '{LIST_REMOVE}'
export const SYNC = '{SYNC}'
export const NOTE_SAVE = '{NOTE_SAVE}'
export const NOTE_READ = '{NOTE_READ}'
export const DYNAMIC = '{DYNAMIC_CRUD}'
export const STATIC = '{STATIC_CRUD}'
export const REPORT = '{REPORT_RUN}'
export const WIDGET = '{WIDGET_CRUD}'
export const TREE = '{TREE_MOVE}'
export const MAPS = {{ list_id: ['acme_dynamic_list', 'acme_static_list'] }}

export function callAutomation(id: string, input: object) {{
  return fetch('/run', {{ method: 'POST', body: JSON.stringify({{ id, input }}) }})
}}
""",
    "data/hooks.ts": """
import { ORDER, QUEUE, TASK, LIST_ADD, LIST_REMOVE, SYNC, NOTE_SAVE, NOTE_READ, DYNAMIC, STATIC, REPORT, callAutomation } from './callables'

export function useOrder() {
  const run = async (action: string, id: string) => callAutomation(ORDER, { action, order_id: id })
  return {
    pause: (id: string) => run('pause', id),
    resume: (id: string) => run('resume', id),
  }
}

export function useQueueActions() {
  const run = async (action: 'pause' | 'resume' | 'abort', id: string) => callAutomation(QUEUE, { action, run_id: id })
  return {
    pause: (id: string) => run('pause', id),
    resume: (id: string) => run('resume', id),
    abort: (id: string) => run('abort', id),
  }
}

export function useTaskSave() {
  const save = async (id: string, changes: object, version?: number) => callAutomation(TASK, { task_id: id, changes, version })
  return { save }
}

export function useListMembers() {
  return {
    add: async (ids: string[]) => callAutomation(LIST_ADD, { ids }),
    remove: async (ids: string[]) => callAutomation(LIST_REMOVE, { ids }),
  }
}

export function useSync() {
  return { syncNow: async () => callAutomation(SYNC, {}) }
}

export function useNoteSession() {
  const note = { body: '' }
  const save = async () => callAutomation(NOTE_SAVE, {})
  const edit = (body: string) => { note.body = body }
  return { note, save, edit }
}

export function useNoteDetail() {
  return { detail: callAutomation(NOTE_READ, {}) }
}

export function useListWrite() {
  return {
    dynamic: async (action: string, id: string) => callAutomation(DYNAMIC, { action, dynamic_list_id: id }),
    static: async (action: string, id: string) => callAutomation(STATIC, { action, static_list_id: id }),
  }
}

export type NoteSession = ReturnType<typeof useNoteSession>;

export function useQuery(id: string, input: object) {
  return { refetch: () => callAutomation(id, input) }
}

export function useReportRun() {
  const query = useQuery(REPORT, { purpose: 'view' })
  return { refetch: query.refetch ?? (() => {}) }
}

export function useOrderWrite() {
  return { run: async (w: object) => callAutomation(ORDER, w) }
}
""",
    "data/widgets.ts": """
import { WIDGET, TREE, callAutomation } from './callables'

export function useWidgetWrite() {
  return { run: async (w: object) => callAutomation(WIDGET, w) }
}
// builds the write; the job is picked by a flag
export function widgetWrite(args: { isNew: boolean; id: string; name: string }) {
  return {
    action: args.isNew ? "create" : "update",
    name: args.name,
    ...(args.isNew ? {} : { widget_id: args.id }),
  }
}
export const TREE_MOVE = { automationId: TREE as string, dataSourceId: 'ds_1' }
export const treeConnected = () => TREE_MOVE.automationId !== '' && TREE_MOVE.dataSourceId !== ''
export function useTreeMove() {
  return { run: async (id: string) => callAutomation(TREE_MOVE.automationId, { node_id: id }) }
}
let registered: object | null = null
export function connectWidgets(r: object) { registered = r }
""",
    "pages/widgets.tsx": """
import { useState, useEffect } from 'react'
import { useWidgetWrite, widgetWrite, treeConnected, useTreeMove, connectWidgets } from '../data/widgets'
import { callAutomation, WIDGET } from '../data/callables'

export function WidgetsPage({ isNew, id, name }: { isNew: boolean; id: string; name: string }) {
  const write = useWidgetWrite()
  const tree = useTreeMove()
  const [moving, setMoving] = useState(false)

  const onSave = async () => {
    const answer = await write.run(widgetWrite({ isNew, id, name }))
    return answer
  }
  const onQuickSave = async () => {
    await write.run({ action: isNew ? 'create' : 'update', widget_id: id })
  }
  const onFolderUpdate = async (nodeId: string, op: { kind: string; parentId?: string }) => {
    if (op.kind === "archive") return write.run({ action: 'archive', widget_id: nodeId })
    const res = op.kind === "unarchive" ? await write.run({ action: 'unarchive', widget_id: nodeId }) : await write.run({ action: 'move', widget_id: nodeId })
    return res
  }
  const onDropRow = async (dragged: { id: string }) => {
    await onFolderUpdate(dragged.id, { kind: "move", parentId: "p" })
  }
  const onDuplicate = async () => {
    const res = isNew ? await write.run({ action: 'create', name }) : await write.run({ action: 'update', widget_id: id })
    const copy = res.widget_id ?? res.id
    toast.success("Done", {
      action: copy ? { label: "Open", onClick: () => navigate({ to: "/w", params: { id: copy } }) } : undefined,
    })
  }
  const handleMove = () => {
    if (treeConnected()) return setMoving(true)
    toast("Moving isn't available yet")
  }
  const onRemove = () => {
    if (tree.count > 0) return toast.error(`${name} is used by ${tree.count} forms and cannot be removed`)
  }

  useEffect(() => {
    const timer = setTimeout(() => { void write.run({ action: 'update', widget_id: id }) }, 700)
    return () => clearTimeout(timer)
  }, [name])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault()
        void onSave()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])
  const remote = {
    create: async () => callAutomation(WIDGET, { action: 'create' }),
    archive: async () => callAutomation(WIDGET, { action: 'archive' }),
  }
  useEffect(() => {
    connectWidgets(remote)
  }, [])
  useEffect(() => {
    const kept = {
      create: async () => callAutomation(WIDGET, { action: 'create' }),
      archive: async () => callAutomation(WIDGET, { action: 'archive' }),
    }
    connectWidgets(kept)
  }, [])

  return (
    <div>
      <button onClick={() => void onSave()}>Save Widget</button>
      <button onClick={() => void onQuickSave()}>Quick Save</button>
      <button onClick={() => void onDuplicate()}>Duplicate</button>
      <button onClick={handleMove}>Move…</button>
      <Tree onMoveInto={onDropRow} />
    </div>
  )
}
function Tree({ onMoveInto }: { onMoveInto: (d: { id: string }) => void }) { return <div /> }
""",
    "lib/newOrder.ts": """
export async function newOrder(where: string, { run }: { run: (w: object) => Promise<unknown> }) {
  await run({ action: "create", name: where })
}
""",
    "lib/legacy.ts": """
export const LEGACY = {
  archive: {
    automation: "a0000000000000000000ffff",
  },
}
""",
    "lib/catalogue.ts": """
export const TRIGGER_CODES: Record<string, number> = {
  "trigger:opens_email": 10,
  "trigger:fills_out_form": 2,
  "trigger:visits_page": 1,
}
export type StepKind =
  | "email" | "wait" | "alert" | "score" | "data" | "stamp" | "webhook" | "task";
""",
    "pages/stock.tsx": f"""
import {{ useEffect }} from 'react'
import {{ callAutomation }} from '../data/callables'

export function StockPage() {{
  useEffect(() => {{ void callAutomation('{STOCK_PRICE}', {{}}) }}, [])
  return <button onClick={{() => void callAutomation('{STOCK_SEARCH}', {{}})}}>Search stock</button>
}}
""",
    "pages/orders.tsx": """
import { useOrder, useQueueActions, useTaskSave, useListMembers, useSync, useNoteDetail, useListWrite, useReportRun, useOrderWrite } from '../data/hooks'
import { newOrder } from '../lib/newOrder'

export function OrdersPage({ stopped, row, mode }: { stopped: boolean; row: { id: string; kind: string }; mode: 'add' | 'remove' }) {
  const order = useOrder()
  const queue = useQueueActions()
  const task = useTaskSave()
  const members = useListMembers()
  const sync = useSync()
  const detail = useNoteDetail()
  const write = useListWrite()
  const report = useReportRun()
  const orderWrite = useOrderWrite()
  const kind = "static" as "static" | "dynamic"

  const act = async (verb: 'pause' | 'resume' | 'abort', id: string) => {
    await queue[verb](id)
  }
  const add = async () => { await members.add([row.id]); return true }
  const remove = async () => { await members.remove([row.id]); return true }
  const submit = () => run(mode === "add" ? add : remove)
  const run = async (w: () => Promise<boolean>) => { await w() }
  const saveTask = async () => {
    await task.save(row.id, { title: 'x' }, detail.detail?.version)
  }
  const copy = async () => {
    if (kind === "static") await write.static('clone', row.id)
    else await write.dynamic('clone', row.id)
  }

  return (
    <div>
      <button onClick={() => void (stopped ? order.resume(row.id) : order.pause(row.id))}>
        {stopped ? "Resume" : "Pause"}
      </button>
      <button title={stopped ? "Resume the order first" : undefined} onClick={() => void sync.syncNow()}>
        Sync Now
      </button>
      <button onClick={() => void saveTask()}>{task ? "Saving…" : "Save Task"}</button>
      <button onClick={() => void copy()}>Copy</button>
      <button onClick={report.refetch}>Try Again</button>
      <button onClick={() => void newOrder('here', { run: orderWrite.run })}>New Order</button>
      <Modal title={mode === "add" ? "Add to List" : "Remove from List"} onSubmit={submit} />
      <RowMenu
        items={toItems({
          pause: () =>
            act('pause', row.id),
          abort: () =>
            act('abort', row.id),
        })}
      />
    </div>
  )
}

function Modal({ title, onSubmit }: { title: string; onSubmit: () => void }) {
  return <div title={title}><button onClick={onSubmit}>Go</button></div>
}
function RowMenu({ items }: { items: object[] }) { return <div /> }
function toItems(map: object): object[] { return [] }
""",
    "components/Tree.tsx": """
import { useListMembers } from '../data/hooks'

export function buildMenu({ category, handlers }: { category: string; handlers: { remove: () => void; rename: () => void } }) {
  const it = (icon: string, label: string, onClick: () => void) => ({ icon, label, onClick })
  switch (category) {
    case "member":
      return [it("x", "Remove from List", handlers.remove)]
    default:
      return [it("x", "Rename", handlers.rename)]
  }
}

export function TreeRow({ node }: { node: { kind: string; id: string } }) {
  const members = useListMembers()
  const handleRemove = async () => {
    if (node.kind === "member") {
      await members.remove([node.id])
      return
    }
    await members.add([node.id])
  }
  const items = buildMenu({ category: node.kind, handlers: { remove: handleRemove, rename: () => {} } })
  return <div>{items.length}</div>
}
""",
    "components/NoteEditor.tsx": """
import type { NoteSession } from '../data/hooks'

export function NoteEditor({ s }: { s: NoteSession }) {
  return <textarea onChange={(e) => s.edit(e.target.value)} />
}
export function NoteHeader({ s }: { s: NoteSession }) {
  return <button onClick={() => void s.save()}>Save Draft</button>
}
""",
    "pages/notes.tsx": """
import { useNoteSession } from '../data/hooks'
import { NoteEditor, NoteHeader } from '../components/NoteEditor'

export function NotesA() { const s = useNoteSession(); return <div><NoteEditor s={s} /><NoteHeader s={s} /></div> }
export function NotesB() { const s = useNoteSession(); return <div><NoteEditor s={s} /><NoteHeader s={s} /></div> }
export function NotesC() { const s = useNoteSession(); return <div><NoteEditor s={s} /><NoteHeader s={s} /></div> }
""",
    # The id key each step kind's choice varies, and the named list each rule
    # constraint's values come from: the target of an id depends on the kind.
    "lib/choiceSpec.ts": """
export const CHOICE_SPEC = {
  addToList: { label: "List", at: "config", key: "staticListId", options: "list" },
  callHook: {
    label: "Hook",
    at: "config",
    key: "hookId",
    requires: { at: "config", key: "mode", oneOf: ["a"] },
  },
  changeScore: { label: "Change", at: "config", key: "scoreChange" },
}
""",
    "lib/ruleConstraints.ts": """
const K = { list: "K-07", hook: "K-42" }
const lookup = (name: string) => ({ kind: "lookup", name })
const spec = (key: string, label: string, source: object) => ({ key, label, source })
export const LIST = spec(K.list, "List", lookup("static_list"))
export const HOOK = spec(K.hook, "Hook", lookup("hook"))
export const CRM = spec("K-29", "Campaign", lookup("crm_project"))
export const CAMPAIGN = spec("K-29", "Campaign", lookup("task_template"))
export const SCORE = spec("K-34", "Score", lookup("score_field"))
""",
    # Two views of one page, one per list kind. A hook takes the kind and hands
    # a map of both writers to a helper that picks one by the kind.
    "data/listLifecycle.ts": """
export type ListKind = 'dynamic' | 'static'
export interface Runners { dynamic: (w: object) => Promise<unknown>; static: (w: object) => Promise<unknown> }
export function runLifecycle(action: string, kind: ListKind, id: string, runners: Runners) {
  return kind === 'static'
    ? runners.static({ action, static_list_id: id })
    : runners.dynamic({ action, dynamic_list_id: id })
}
export async function deleteList({ id, kind, runners }: { id: string; kind: ListKind; runners: Runners }) {
  return runLifecycle('delete', kind, id, runners)
}
""",
    "data/listWrites.ts": """
import { DYNAMIC, STATIC, callAutomation } from './callables'
export function useDynamicWrite() { return { run: async (w: object) => callAutomation(DYNAMIC, w) } }
export function useStaticWrite() { return { run: async (w: object) => callAutomation(STATIC, w) } }
""",
    # Buttons and menu items that work in the browser alone: no automation call.
    "data/files.ts": """
export function downloadCsv(csv: string, name: string) {
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }))
  const a = document.createElement("a")
  a.href = url
  a.download = name
  a.click()
}
""",
    "pages/exports.tsx": """
import { useState } from 'react'
import { downloadCsv } from '../data/files'
export function Exports({ rows }: { rows: string[] }) {
  const [open, setOpen] = useState(false)
  const exportCsv = () => {
    const url = URL.createObjectURL(new Blob([rows.join("\\n")]))
    const a = document.createElement("a")
    a.href = url
    a.download = "rows.csv"
    a.click()
  }
  return (
    <div>
      <button onClick={exportCsv} aria-label="Download rows as CSV"><DownloadIcon /></button>
      <button onClick={exportCsv}><DownloadIcon /></button>
      <button onClick={() => setOpen(true)}>Open panel</button>
      <Menu items={[
        { label: "Export Used By", onSelect: () => { downloadCsv(rows.join(","), "used-by.csv") } },
      ]} />
    </div>
  )
}
function DownloadIcon() { return <svg /> }
function Menu({ items }: { items: object[] }) { return <div /> }
""",
    # A report keeps the rule editor's own groups as free JSON.
    "lib/reportStore.ts": """
type Group = { kind: "group"; children: object[] }
export type ReportDynamicList = Group;
""",
    # The save moves the CRM project ids out of constraints into a field of their own.
    "lib/ruleTree.ts": """
export function convertCrmRule(rule: { constraints: Record<string, { values: string[] }> }) {
  const leaf: { kind: string; crm_project_id?: string[] } = { kind: "crm_project" }
  const ids = rule.constraints["K-29"].values
  leaf.crm_project_id = ids;
  return leaf
}
""",
    "pages/lists.tsx": """
import { runLifecycle, deleteList, type ListKind } from '../data/listLifecycle'
import { useDynamicWrite, useStaticWrite } from '../data/listWrites'

function useLifecycle({ listId, kind }: { listId: string; kind: ListKind }) {
  const write = useDynamicWrite()
  const staticWrite = useStaticWrite()
  const runners = { dynamic: write.run, static: staticWrite.run }
  const flip = async (action: 'archive' | 'clone') => {
    await runLifecycle(action, kind, listId, runners)
  }
  return {
    archive: () => void flip("archive"),
    remove: () => void deleteList({ id: listId, kind, runners }),
  }
}

export function ListRoute({ row, list }: { row: { type: string }; list: { id: string; type: string } }) {
  if (row.type === "static") return <StaticListView list={list} />
  return <DynamicListView list={list} />
}

function StaticListView({ list }: { list: { id: string; type: string } }) {
  const lifecycle = useLifecycle({ listId: list.id, kind: "static" })
  const staticWrite = useStaticWrite()
  const onCopy = async () => staticWrite.run({ action: "clone", static_list_id: list.id })
  return <RowMenu items={toItems({ archive: lifecycle.archive, duplicate: onCopy, delete: lifecycle.remove })} />
}

function DynamicListView({ list }: { list: { id: string; type: string } }) {
  const lifecycle = useLifecycle({ listId: list.id, kind: list.type === "Static" ? "static" : "dynamic" })
  const write = useDynamicWrite()
  const staticWrite = useStaticWrite()
  const onDuplicate = async () => {
    const isStatic = list.type === "Static"
    const answer = isStatic
      ? await staticWrite.run({ action: "clone", static_list_id: list.id })
      : await write.run({ action: "clone", dynamic_list_id: list.id })
    return answer
  }
  return <RowMenu items={toItems({ archive: lifecycle.archive, duplicate: onDuplicate, delete: lifecycle.remove })} />
}
function RowMenu({ items }: { items: object[] }) { return <div /> }
function toItems(map: object): object[] { return [] }
""",
}


def build_app(root):
    be = os.path.join(root, "backend")
    wf = os.path.join(be, "entities", "WORKFLOW_DEFINITION")
    ob = os.path.join(be, "entities", "ENTITY_TYPE")
    os.makedirs(wf)
    os.makedirs(ob)
    for aid, (name, nodes) in AUTOMATIONS.items():
        with open(os.path.join(wf, f"{aid}_1.json"), "w") as fh:
            json.dump({"id": aid, "version": 1, "entity": {"id": aid, "name": name, "version": 1, "nodes": nodes}}, fh, indent=2)
    for table, props in OBJECTS.items():
        with open(os.path.join(ob, f"{table}_1.json"), "w") as fh:
            json.dump({"entity": {"id": table, "schema": {"schema": {"properties": props}}}}, fh, indent=2)
    fe = os.path.join(root, "src")
    for rel, text in FRONTEND.items():
        p = os.path.join(fe, rel)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "w") as fh:
            fh.write(text)
    cfg = {
        "table_prefix": "acme_", "automation_name_prefix": "^Acme \\| ",
        "frontend": {"pages_dir": "pages",
                     "view_facts": [{"file": "pages/lists.tsx", "component": "DynamicListView",
                                     "facts": {"list.type": "Dynamic"}}]},
        "outside_id_words": ["crm"],
        "json_kind_maps": [
            {"table": "acme_flow", "path": "steps[].choices[].value", "file": "lib/choiceSpec.ts",
             "export": "CHOICE_SPEC", "id_key": "key"},
            {"inside": "constraints", "path": "{key}", "file": "lib/ruleConstraints.ts",
             "call": "spec", "target_call": "lookup",
             "also_in": [{"table": "acme_report", "field": "dynamic_list",
                          "paths": ["dynamic_list.children[]", "dynamic_list.children[].children[]"],
                          "file": "lib/reportStore.ts", "quote": "export type ReportDynamicList = Group;"}],
             "moved_out": [{"list": "crm_project", "field": "crm_project_id", "tables": ["acme_dynamic_list"],
                            "file": "lib/ruleTree.ts", "quote": "leaf.crm_project_id = ids;"}]}],
        "kinds": {"lists": [{"file": "lib/catalogue.ts", "export": "TRIGGER_CODES", "list": "activity-type"},
                            {"file": "lib/catalogue.ts", "export": "StepKind", "list": "flow-step"}]},
    }
    with open(os.path.join(root, "config.json"), "w") as fh:
        json.dump(cfg, fh)
    return be, fe


class ReaderTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.mkdtemp(prefix="reader-test-")
        be, fe = build_app(cls.tmp)
        out = os.path.join(cls.tmp, "out")
        # -W error: a pattern Python 3.11 and later refuse only warns on older ones, so make the warning stop the run
        subprocess.run([sys.executable, "-W", "error::DeprecationWarning", os.path.join(HERE, "read.py"), be,
                        "--out", out, "--frontend", fe, "--config", os.path.join(cls.tmp, "config.json")],
                       check=True, capture_output=True)
        with open(os.path.join(out, "inventory.json")) as fh:
            cls.inv = json.load(fh)
        cls.actions = {a["id"]: a for a in cls.inv["actions"]}
        cls.controls = cls.inv["screen_controls"]

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.tmp, ignore_errors=True)

    def control(self, label, screen=None):
        hits = [c for c in self.controls if c["label"] == label and (screen is None or c["screen"] == screen)]
        self.assertTrue(hits, f"no control labelled {label!r}; have {sorted(c['label'] for c in self.controls)}")
        return hits[0]

    def starts(self, action_id):
        return {s["ref"] for s in self.actions[action_id]["started_from"]}

    # A read-only automation someone calls gets an action row, so its page can be written and K77 can
    # ask what it does with an empty input.
    def test_called_read_only_automation_gets_a_row(self):
        row = self.actions.get("stock.lookup")
        self.assertIsNotNone(row, "2 automations call Stock lookup, so it needs a row")
        self.assertEqual(row["verb"], "read")
        self.assertTrue(row["only_reads"])
        self.assertEqual(self.starts("stock.lookup"), {STOCK_ADD, STOCK_SELL})
        self.assertNotIn("stock.lookup", self.inv["gaps"]["actions_with_no_start"])

    def test_read_only_automation_called_from_a_button_gets_a_row(self):
        self.assertIn("stock.search", self.actions)
        self.assertEqual(self.control("Search stock")["actions"], ["stock.search"])
        self.assertEqual(self.starts("stock.search"), {self.control("Search stock")["id"]})

    def test_read_only_automation_with_no_caller_gets_no_row(self):
        self.assertNotIn("stock.report", self.actions, "only calling itself is not a known caller")

    def test_read_only_automation_a_screen_opens_with_gets_no_row(self):
        self.assertNotIn("stock.price", self.actions)
        self.assertFalse([c for c in self.controls if c["calls"] == STOCK_PRICE], "a load that only reads starts nothing")

    def test_called_read_only_automation_with_no_table_is_named_as_a_gap(self):
        self.assertEqual(self.inv["gaps"]["called_reads_with_no_thing"],
                         [{"automation": BLANK_RULE, "name": "Acme | Blank rule"}])

    def test_a_writer_keeps_its_id_when_a_read_only_row_wants_it(self):
        self.assertEqual(self.actions["stock.find"]["automation"], STOCK_FIND_WRITE)
        self.assertEqual(self.actions["stock.find-2"]["automation"], STOCK_FIND_READ)

    # 1. one control, two actions by state: both actions list the control
    def test_control_by_state_starts_both_actions(self):
        c = self.control("Resume / Pause")
        self.assertEqual(sorted(c["actions"]), ["order.pause", "order.resume"])
        self.assertIn(c["id"], self.starts("order.pause"))
        self.assertIn(c["id"], self.starts("order.resume"))

    # 1. one control, two actions by row kind (one-of map from a hook)
    def test_dialog_by_mode_starts_both_actions(self):
        c = self.control("Add to List / Remove from List")
        self.assertEqual(sorted(c["actions"]), ["list-member.add", "list-member.remove"])

    # 2. missed starts: a menu map whose handler starts on the next line,
    #    calling a map that a hook returns (queue[verb](id)), job named by position
    def test_menu_map_next_line_and_hook_map(self):
        pause = self.control("Pause", "orders")
        abort = self.control("Abort", "orders")
        self.assertEqual(pause["actions"], ["run.queue-pause"])
        self.assertEqual(abort["actions"], ["run.queue-abort"])

    # 2. jobs read from the input's title: "Action (list, pause, resume, abort)"
    def test_jobs_from_input_title(self):
        self.assertIn("run.queue-resume", self.actions)
        self.assertNotIn("run.queue-list", self.actions)  # list only reads

    # 2. a menu item made by a helper, handler read off a parameter object,
    #    narrowed to the branch of its switch case
    def test_menu_item_helper_with_case_branch(self):
        c = self.control("Remove from List", "tree")
        self.assertEqual(c["actions"], ["list-member.remove"])
        self.assertEqual(c["id"], "screen.tree.remove-from-list-member")

    # 2. data handed to a call does not stop the reader following the call
    def test_data_argument_still_follows_callee(self):
        c = self.control("Save Task")
        self.assertEqual(c["actions"], ["task.update"])

    # 2. a member of a prop typed as a hook's return, with 3 parents
    def test_prop_typed_as_hook_return(self):
        c = self.control("Save Draft")
        self.assertEqual(c["actions"], ["note.save"])

    # 3. wrong starts: an editor that only changes the draft starts nothing
    def test_draft_edit_starts_nothing(self):
        self.assertFalse([c for c in self.controls if c["screen"] == "note-editor"])

    # 3. wrong starts: a branch under a constant test never runs
    def test_constant_branch_is_dead(self):
        c = self.control("Copy")
        self.assertEqual(c["actions"], ["static-list.clone"])

    # 4. labels: the button's own words beat its hint text; busy text is dropped
    # #740: the words a screen says on its own, each with its source, for scan-gaps to compare with the book
    def test_screen_texts(self):
        texts = {r["text"]: r for r in self.inv["screen_texts"]}
        self.assertIn("Moving isn't available yet", texts)
        plain = texts["Moving isn't available yet"]
        self.assertEqual((plain["kind"], plain["screen"], plain["built_from"]), ("toast", "widgets", []))
        self.assertTrue(plain["source"].startswith('fe:pages/widgets.tsx "'), plain["source"])
        self.assertIn("isn't available yet", plain["source"])
        built = texts["<name> is used by <count> forms and cannot be removed"]
        self.assertEqual((built["kind"], built["built_from"]), ("error", ["name", "count"]))
        self.assertEqual(texts["Done"]["kind"], "toast")

    def test_labels(self):
        self.control("Sync Now")
        self.assertFalse([c for c in self.controls if "first" in c["label"]])
        self.assertFalse([c for c in self.controls if "…" in c["label"]])

    # 5. kinds: a code table keeps its numbers; a backend code list adds a value
    def test_kinds(self):
        kinds = self.inv["kinds"]
        act = {k["value"]: k for k in kinds if k["list"] == "activity-type"}
        self.assertEqual(act["trigger:fills_out_form"]["code"], 2)
        steps = {k["value"]: k for k in kinds if k["list"] == "flow-step"}
        self.assertIn("appendField", steps)
        self.assertTrue(steps["appendField"]["source"].startswith("be:"))

    # #214: every single-select field of an object is a pick list, whatever its name
    def test_every_single_select_field_has_kind_rows(self):
        lists = {}
        for k in self.inv["kinds"]:
            lists.setdefault(k["list"], set()).add(k["value"])
        self.assertEqual(lists.get("task-priority"), {"low", "high"}, sorted(lists))
        self.assertEqual(lists.get("task-status"), {"open", "done"}, sorted(lists))

    # 2. query.refetch handed to a button runs the query again
    def test_refetch_is_a_call(self):
        self.assertEqual(self.control("Try Again")["actions"], ["report-run.create"])

    # 2. a helper handed a write names the job itself: newOrder(.., { run }) -> run({ action: "create" })
    def test_helper_names_the_job(self):
        self.assertEqual(self.control("New Order")["actions"], ["order.create"])

    # 6. a multi-target id keeps a|b and gets a list form
    def test_multi_target_list_form(self):
        rows = [r for r in self.inv["json_id_paths"] if r["path"].endswith("list_id")]
        self.assertTrue(rows)
        self.assertEqual(rows[0]["points_to"], "dynamic-list|static-list")
        self.assertEqual(rows[0]["points_to_list"], ["dynamic-list", "static-list"])

    # 6. ids kept in free JSON (steps with no declared keys) come from the code's map of kind -> id keys
    def test_json_ids_from_code_map(self):
        rows = {r["path"]: r for r in self.inv["json_id_paths"] if r["holder"] == "flow"}
        hook = rows.get("steps[].config.hookId")
        self.assertTrue(hook, sorted(rows))
        self.assertEqual(hook["kinds"], ["callHook"])
        self.assertEqual(hook["points_to"], "hook-endpoint")
        self.assertEqual(rows["steps[].config.staticListId"]["points_to"], "static-list")
        self.assertNotIn("steps[].config.payload", rows)  # not an id key

    # 1. a job picked by a flag: a payload helper, or a ternary in the call
    def test_job_by_flag_lists_both_jobs(self):
        for label in ("Save Widget", "Quick Save"):
            c = self.control(label, "widgets")
            self.assertEqual(c["actions"], ["widget.create", "widget.update"], label)
            self.assertFalse(c.get("not_matched"), label)

    # 3. a literal handed to a function decides its branches:
    #    onFolderUpdate(id, { kind: "move" }) never archives or unarchives
    def test_literal_argument_prunes_branches(self):
        c = [c for c in self.controls if c["screen"] == "widgets" and c["event"] == "onMoveInto"]
        self.assertEqual([x["actions"] for x in c], [["widget.move"]])

    # 3. a value read off a write's answer is data: a toast's Open button
    #    that only opens the copy starts nothing
    def test_value_from_an_answer_is_not_a_call(self):
        self.assertFalse([c for c in self.controls if c["screen"] == "widgets" and c["label"] == "Open"])
        self.assertEqual(self.control("Duplicate", "widgets")["actions"], ["widget.create", "widget.update"])

    # 3. "is it connected" reads the automation id but calls nothing:
    #    a menu item that only opens a dialog starts nothing
    def test_connected_check_is_not_a_call(self):
        self.assertFalse([c for c in self.controls if c["screen"] == "widgets" and c["label"].startswith("Move")])
        self.assertFalse(self.starts("tree-node.move"))

    # 3. a set of functions handed over to be kept is not a call of each
    def test_function_set_handed_over_is_not_a_call(self):
        rows = [c for c in self.controls if c["screen"] == "widgets" and "widget.archive" in c["actions"]]
        self.assertFalse(rows, [r["id"] for r in rows])

    # 4. labels: a timer is an autosave, a key listener is a keyboard save
    def test_autosave_and_keyboard_labels(self):
        auto = self.control("Autosave", "widgets")
        keys = self.control("Keyboard save", "widgets")
        self.assertEqual(auto["event"], "auto")
        self.assertEqual(keys["event"], "auto")
        self.assertEqual(auto["actions"], ["widget.update"])
        self.assertEqual(keys["actions"], ["widget.create", "widget.update"])
        self.assertFalse([c for c in self.controls if c["screen"] == "widgets" and c["label"].startswith("On load")])


    # 6. an id whose target depends on the item's kind: a step choice's value, and the
    #    values of a rule constraint, each with the target its kind gives
    def test_json_ids_by_kind(self):
        rows = {(r["holder"], r["path"]): r for r in self.inv["json_id_paths"]}
        choice = rows.get(("flow", "steps[].choices[].value"))
        self.assertTrue(choice, sorted(rows))
        self.assertEqual(choice["by_kind"], {"addToList": "static-list", "callHook": "hook-endpoint"})
        self.assertEqual(choice["points_to"], "hook-endpoint|static-list")
        hook = rows.get(("dynamic-list", "rule_tree.children[].constraints.K-42"))
        self.assertTrue(hook, sorted(rows))
        self.assertEqual(hook["points_to"], "hook-endpoint")
        self.assertIn('fe:lib/ruleConstraints.ts "', hook["source"])
        self.assertEqual(rows[("dynamic-list", "rule_tree.children[].constraints.K-07")]["points_to"], "static-list")
        self.assertNotIn(("dynamic-list", "rule_tree.children[].constraints.K-34"), rows)  # a field name, not an id

    # 6. an id kept in another system (crmProjectId) is not read as a thing here, though
    #    "campaign" alone names one; an id named for a role (newOwnerId) takes the table
    #    that fields of that name (owner_id) point at
    def test_outside_and_foreign_key_ids(self):
        rows = {(r["holder"], r["path"]): r for r in self.inv["json_id_paths"]}
        self.assertNotIn(("flow", "steps[].config.crmProjectId"), rows)
        # K-29 holds a task template id or a CRM project id: only the first is a link here
        self.assertEqual(rows[("dynamic-list", "rule_tree.children[].constraints.K-29")]["points_to"], "task-template")
        outside = self.inv["gaps"]["json_ids_outside"]
        self.assertTrue(any(x.startswith("flow steps[].config.crmProjectId:") for x in outside), outside)
        self.assertEqual(rows[("flow", "steps[].config.newOwnerId")]["points_to"], "sales-person")

    # 3. two views of one page, one per list kind: each button starts only its own kind.
    #    The static view hands kind "static" to a hook, which hands it and a map of
    #    both writers to a helper that calls runners.static or runners.dynamic by kind.
    #    The dynamic view picks the kind from row data; config view_facts says which.
    def test_view_kind_picks_one_writer(self):
        got = {}  # label -> [actions in the static view, actions in the dynamic view]
        for c in sorted(self.controls, key=lambda c: c["source"].split(' "')[0]):
            if c["screen"] == "lists":
                got.setdefault(c["label"], []).append(c["actions"])
        self.assertEqual(got["Archive"], [["static-list.archive"], ["dynamic-list.archive"]])
        self.assertEqual(got["Duplicate"], [["static-list.clone"], ["dynamic-list.clone"]])
        # handed on inside an object: deleteList({ kind, runners }) -> runLifecycle(.., kind, .., runners)
        self.assertEqual(got["Delete"], [["static-list.delete"], ["dynamic-list.delete"]])


    # 7. a labelled button or menu item that only works in the browser (makes a
    #    CSV from rows already read) is a control that starts no action
    def test_browser_only_controls(self):
        button = self.control("Download rows as CSV", "exports")
        item = self.control("Export Used By", "exports")
        for c in (button, item):
            self.assertTrue(c["browser_only"])
            self.assertEqual(c["calls"], "none: browser only")
            self.assertEqual(c["browser_work"], ["download"])
            self.assertEqual(c["actions"], [])
            self.assertRegex(c["source"], r'^fe:pages/exports\.tsx ".+"$')
        self.assertEqual(self.inv["gaps"]["browser_only_controls"],
                         sorted([button["id"], item["id"]]))
        # no words a person sees, or no browser work: not a control
        labels = {c["label"] for c in self.controls if c["screen"] == "exports"}
        self.assertEqual(labels, {"Download rows as CSV", "Export Used By"})
        for a in self.actions.values():
            self.assertFalse({button["id"], item["id"]} & {s["ref"] for s in a["started_from"]})

    # 6. a field the schema keeps as free JSON gets the rule ids too, when the
    #    code says it holds the rule editor's groups (config also_in)
    def test_report_dynamic_list_ids(self):
        rows = {(r["holder"], r["path"]): r for r in self.inv["json_id_paths"]}
        for path in ("dynamic_list.children[].constraints.K-42", "dynamic_list.children[].children[].constraints.K-42"):
            row = rows.get(("report", path))
            self.assertTrue(row, sorted(k for k in rows if k[0] == "report"))
            self.assertEqual(row["points_to"], "hook-endpoint")
            self.assertEqual(row["field"], "dynamic_list")
            self.assertIn('fe:lib/ruleConstraints.ts "', row["source"])
            self.assertEqual(row["field_source"], 'fe:lib/reportStore.ts "export type ReportDynamicList = Group;"')
        self.assertEqual(rows[("report", "dynamic_list.children[].constraints.K-07")]["points_to"], "static-list")

    # 6. on a table whose save moves one list's ids out of the rule's constraints
    #    (config moved_out), the key no longer names that list there
    def test_moved_out_ids(self):
        rows = {(r["holder"], r["path"]): r for r in self.inv["json_id_paths"]}
        dynamic = rows[("dynamic-list", "rule_tree.children[].constraints.K-29")]
        self.assertEqual(dynamic["kinds"], ["task_template"])
        self.assertEqual(dynamic["by_kind"], {"task_template": "task-template"})
        self.assertEqual(dynamic["moved_out"], [{"kind": "crm_project", "to": "crm_project_id",
                                               "source": 'fe:lib/ruleTree.ts "leaf.crm_project_id = ids;"'}])
        # the report keeps the editor's rules as they are: both lists stay
        report = rows[("report", "dynamic_list.children[].constraints.K-29")]
        self.assertEqual(report["by_kind"], {"crm_project": "outside", "task_template": "task-template"})
        self.assertNotIn("moved_out", report)
        outside = self.inv["gaps"]["json_ids_outside"]
        self.assertIn('dynamic-list rule_tree.children[].crm_project_id: fe:lib/ruleTree.ts "leaf.crm_project_id = ids;"', outside)

    # #238: an automation id the backend has no file for, held inside a named object, is listed with its key.
    # The pattern that finds the key once put a flag mid-pattern, which Python 3.11 and later refuse.
    def test_unknown_id_inside_an_object_is_listed(self):
        rows = {r["automation_id"]: r for r in self.inv["gaps"]["frontend_ids_with_no_automation"]}
        self.assertIn("a0000000000000000000ffff", rows)
        self.assertTrue(rows["a0000000000000000000ffff"]["binding"].startswith("LEGACY."))


class PreviousIdsTest(unittest.TestCase):
    """2. A control id never names a different control from one run to the next."""

    def test_ids_are_not_reused(self):
        tmp = tempfile.mkdtemp(prefix="reader-test-prev-")
        try:
            be, fe = build_app(tmp)
            page = os.path.join(fe, "pages", "twosaves.tsx")
            with open(page, "w") as fh:
                fh.write("""
import { useSync, useOrderWrite } from '../data/hooks'
export function TwoSaves() {
  const sync = useSync()
  const w = useOrderWrite()
  return (
    <div>
      <button onClick={() => void sync.syncNow()}>Save</button>
      <button onClick={() => void w.run({ action: 'rename' })}>Save</button>
    </div>
  )
}
""")
            run = lambda out, *more: subprocess.run(
                [sys.executable, os.path.join(HERE, "read.py"), be, "--out", out, "--frontend", fe,
                 "--config", os.path.join(tmp, "config.json"), *more], check=True, capture_output=True)
            out1, out2 = os.path.join(tmp, "out1"), os.path.join(tmp, "out2")
            run(out1)
            with open(os.path.join(out1, "inventory.json")) as fh:
                first = {c["id"]: c for c in json.load(fh)["screen_controls"] if c["screen"] == "twosaves"}
            self.assertEqual(sorted(first), ["screen.twosaves.save", "screen.twosaves.save-2"])
            # the first button gets new words: its old id must not move to the second button
            with open(page) as fh:
                text = fh.read()
            with open(page, "w") as fh:
                fh.write(text.replace(">Save</button>", ">Save and Sync</button>", 1))
            run(out2, "--previous", os.path.join(out1, "inventory.json"))
            with open(os.path.join(out2, "inventory.json")) as fh:
                inv = json.load(fh)
            second = {c["id"]: c for c in inv["screen_controls"] if c["screen"] == "twosaves"}
            line_of = lambda c: c["source"].split('"')[0]
            for cid, c in second.items():
                if cid in first:
                    self.assertEqual(line_of(c), line_of(first[cid]), f"{cid} now names another control")
            synced = next(c for c in second.values() if c["label"] == "Save and Sync")
            self.assertEqual(synced["old_ids"], ["screen.twosaves.save"])
            renamed = next(c for c in second.values() if c["label"] == "Save")
            self.assertEqual(renamed.get("old_ids", ["screen.twosaves.save-2"]), ["screen.twosaves.save-2"])
            acts = {a["id"]: a for a in inv["actions"]}
            self.assertIn(renamed["id"], {s["ref"] for s in acts["order.rename"]["started_from"]})
        finally:
            shutil.rmtree(tmp, ignore_errors=True)

    def test_new_control_above_keeps_old_ids(self):
        """A new control with the same words, earlier in the file, takes the
        next free number. The old controls keep their ids."""
        tmp = tempfile.mkdtemp(prefix="reader-test-prev2-")
        try:
            be, fe = build_app(tmp)
            page = os.path.join(fe, "pages", "twosaves.tsx")
            body = """
import { useSync, useOrderWrite } from '../data/hooks'
export function TwoSaves() {
  const sync = useSync()
  const w = useOrderWrite()
  return (
    <div>
TOP
      <button onClick={() => void sync.syncNow()}>Save</button>
      <button onClick={() => void w.run({ action: 'rename' })}>Save</button>
    </div>
  )
}
"""
            with open(page, "w") as fh:
                fh.write(body.replace("TOP", "      {/* a spare line */}"))
            run = lambda out, *more: subprocess.run(
                [sys.executable, os.path.join(HERE, "read.py"), be, "--out", out, "--frontend", fe,
                 "--config", os.path.join(tmp, "config.json"), *more], check=True, capture_output=True)
            out1, out2 = os.path.join(tmp, "out1"), os.path.join(tmp, "out2")
            run(out1)
            with open(os.path.join(out1, "inventory.json")) as fh:
                first = {c["id"]: c["label"] for c in json.load(fh)["screen_controls"] if c["screen"] == "twosaves"}
            self.assertEqual(sorted(first), ["screen.twosaves.save", "screen.twosaves.save-2"])
            with open(page, "w") as fh:
                fh.write(body.replace("TOP", "      <button onClick={() => void w.run({ action: 'create' })}>Save</button>"))
            run(out2, "--previous", os.path.join(out1, "inventory.json"))
            with open(os.path.join(out2, "inventory.json")) as fh:
                second = {c["id"]: c for c in json.load(fh)["screen_controls"] if c["screen"] == "twosaves"}
            self.assertEqual(sorted(second), ["screen.twosaves.save", "screen.twosaves.save-2", "screen.twosaves.save-3"])
            self.assertEqual(second["screen.twosaves.save-3"]["actions"], ["order.create"])
            self.assertEqual(second["screen.twosaves.save-2"]["actions"], ["order.rename"])
            self.assertFalse([c for c in second.values() if c.get("old_ids")])
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


TASKBOARD = os.path.join(HERE, "fixtures", "taskboard")


def read_taskboard(out, *more, root=TASKBOARD):
    subprocess.run([sys.executable, os.path.join(HERE, "read.py"), os.path.join(root, "backend"), "--out", out,
                    "--frontend", os.path.join(root, "app", "src"), "--config", os.path.join(root, "config.json"),
                    *more], check=True, capture_output=True)
    with open(os.path.join(out, "inventory.json")) as fh:
        return json.load(fh)


class CodeBuilderAppTest(unittest.TestCase):
    """The sample app Taskboard in fixtures/taskboard, written the way a Code Builder app is:
    callables.ts holds one generated binding per automation, a wrapper in data/ calls each one,
    and records are written through the storage bindings in bindings.ts with no automation.
    Shared components draw a control that each screen hands its work to (#214, #278)."""

    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.mkdtemp(prefix="reader-test-taskboard-")
        cls.inv = read_taskboard(os.path.join(cls.tmp, "out"))
        cls.actions = {a["id"]: a for a in cls.inv["actions"]}
        cls.controls = {c["id"]: c for c in cls.inv["screen_controls"]}

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.tmp, ignore_errors=True)

    def starts(self, action_id):
        return {s["ref"] for s in self.actions[action_id]["started_from"]}

    def test_a_wrapper_that_spreads_the_binding_starts_its_action(self):
        # inputs: { ...MOVE_TASK.storedInputs, parameters }: the automation id is only in storedInputs
        self.assertEqual(self.controls["screen.task.start"]["actions"], ["task.move"])
        self.assertIn("screen.task.start", self.starts("task.move"))
        self.assertEqual(self.inv["gaps"]["actions_with_no_start"], [])

    def test_a_record_the_frontend_writes_is_an_action(self):
        for aid, op, control in (("comment.add", "create_record", "screen.task.add-comment"),
                                 ("comment.delete", "delete_record_by_id", "screen.task.delete-comment"),
                                 ("task.rename", "update_record_by_id", "screen.task.rename")):
            row = self.actions.get(aid)
            self.assertIsNotNone(row, f"{aid}: the frontend writes this record with no automation")
            self.assertEqual(row["record_write"], op)
            self.assertIsNone(row["automation"])
            self.assertEqual(self.starts(aid), {control})
            self.assertEqual(self.controls[control]["actions"], [aid])
        self.assertEqual(self.actions["comment.add"]["verb"], "create")
        self.assertEqual(self.actions["comment.add"]["writes"], ["tb_comment"])
        self.assertEqual(self.controls["screen.task.add-comment"]["calls"], "record create_record tb_comment")
        self.assertNotIn("task.tasks", self.actions, "a read (useData) is not a write")

    def test_a_control_a_shared_component_draws_has_a_row_on_each_screen(self):
        # TaskCard draws Archive and hands it to onRemove: 3 screens mount it
        self.assertEqual(self.starts("task.archive"), {"screen.board.archive", "screen.my-tasks.archive", "screen.search.archive"})
        for cid in ("screen.board.archive", "screen.my-tasks.archive", "screen.search.archive"):
            c = self.controls[cid]
            self.assertEqual(c["label"], "Archive", "the words the component draws, not the prop's name")
            self.assertEqual(c["drawn_in"], 'fe:components/TaskCard.tsx "<button onClick={() => onRemove(task.id)}>Archive</button>"')
        # DoneButton: 2 screens mount it, each with its own work
        self.assertEqual(self.controls["screen.board.mark-done"]["actions"], ["task.move"])
        self.assertEqual(self.controls["screen.task.mark-done"]["actions"], ["task.move"])
        # StatusMenu hands one prop to 3 items that MenuItem draws: each item is its own control
        for cid, label in (("screen.task.to-do", "To do"), ("screen.task.doing", "Doing"), ("screen.task.done", "Done")):
            self.assertEqual(self.controls[cid]["label"], label)
            self.assertEqual(self.controls[cid]["actions"], ["task.move"])
            self.assertEqual(self.controls[cid]["drawn_in"], f'fe:components/StatusMenu.tsx "{label}"')
        self.assertFalse([c for c in self.controls.values()
                          if c["screen"] in ("task-card", "done-button", "status-menu", "menu-item")],
                         "a component is not a screen")

    def test_a_hook_that_hands_back_a_create_writes_only_where_create_is_used(self):
        # useRecords returns { rows, refetch, create }. ListPage uses rows and refetch only.
        self.assertFalse([a["id"] for a in self.actions.values() if a.get("record_write_in") == "ListPage"],
                         "a page that never calls create writes nothing")
        self.assertFalse([c["id"] for c in self.controls.values() if c["screen"] == "list"],
                         "Refresh calls refetch, not create")
        # NewTaskPage calls tasks.create(...) and, taken apart, create(...)
        self.assertEqual(self.starts("task.create-in-new-task-page"),
                         {"screen.new-task.add-task", "screen.new-task.add-and-start"})
        self.assertNotIn("screen.new-task.reload", self.controls)

    def test_a_record_write_id_stays_when_another_file_writes_the_same_record(self):
        # CommentBox and TaskPage each write a comment straight in the component
        self.assertEqual(self.actions["comment.create-in-comment-box"]["record_write_in"], "CommentBox")
        self.assertEqual(self.actions["comment.create-in-task-page"]["record_write_in"], "TaskPage")
        self.assertEqual(self.starts("comment.create-in-task-page"), {"screen.task.mark-seen"})
        # A new file, sorted first by path, writes a comment the same way
        tmp = tempfile.mkdtemp(prefix="reader-test-taskboard-attach-")
        try:
            root = os.path.join(tmp, "taskboard")
            shutil.copytree(TASKBOARD, root)
            with open(os.path.join(root, "app", "src", "components", "AttachNote.tsx"), "w") as fh:
                fh.write("import { ENTITY } from '@/data/bindings'\n"
                         "import { useCreateRecord } from '@/lib/data'\n\n"
                         "export function AttachNote({ taskId }: { taskId: string }) {\n"
                         "  const attach = useCreateRecord(ENTITY.comment)\n"
                         "  return <button onClick={() => attach({ body: 'Note', task_id: taskId })}>Attach note</button>\n"
                         "}\n")
            # and a new hook whose words clash with an automation's action (task.move)
            with open(os.path.join(root, "app", "src", "data", "quickMove.ts"), "w") as fh:
                fh.write("import { ENTITY } from '@/data/bindings'\n"
                         "import { useUpdateRecord } from '@/lib/data'\n\n"
                         "export const useMoveTasks = () => useUpdateRecord(ENTITY.task)\n")
            prev = os.path.join(tmp, "previous.json")
            with open(prev, "w") as fh:
                json.dump(self.inv, fh)
            inv = read_taskboard(os.path.join(tmp, "out"), "--previous", prev, root=root)
            fn = {a["id"]: a.get("record_write_in") for a in inv["actions"]}
            for aid in ("comment.create-in-comment-box", "comment.create-in-task-page", "comment.add"):
                self.assertEqual(fn.get(aid), self.actions[aid]["record_write_in"], f"{aid} moved to another write")
            self.assertEqual(fn.get("comment.create-in-attach-note"), "AttachNote")
            autos = {a["id"]: a["automation_name"] for a in inv["actions"]}
            self.assertEqual(autos.get("task.move"), self.actions["task.move"]["automation_name"],
                             "a new record write took an automation's action id")
            self.assertEqual(fn.get("task.move-2"), "useMoveTasks")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)

    def test_every_source_quotes_its_line(self):
        roots = {"be": os.path.join(TASKBOARD, "backend"), "fe": os.path.join(TASKBOARD, "app", "src")}
        rows = [r for sec in ("things", "actions", "screen_controls", "automations", "kinds") for r in self.inv[sec]]
        quotes = [r["source"] for r in rows] + [c["drawn_in"] for c in self.inv["screen_controls"] if c.get("drawn_in")]
        for src in quotes:
            m = SRC.fullmatch(src)
            self.assertTrue(m, src)
            with open(os.path.join(roots[m.group("alias")], m.group("path"))) as fh:
                self.assertIn(m.group("quote"), fh.read(), src)

    def test_screens_it_did_not_read_are_named(self):
        # #214: a no-code app keeps its pages in entities/e_interface, which this reader does not read.
        # Its actions then have no screen start, and the inventory must say it never looked, or every
        # check that trusts the inventory blames the book for a start the code really has.
        self.assertEqual(self.inv["gaps"]["screens_not_read"], [])
        tmp = tempfile.mkdtemp(prefix="reader-test-taskboard-nocode-")
        try:
            root = os.path.join(tmp, "taskboard")
            shutil.copytree(TASKBOARD, root)
            pages = os.path.join(root, "backend", "entities", "e_interface")
            os.makedirs(pages)
            for name in ("taskboard_3.json", "taskboard_4.json"):
                with open(os.path.join(pages, name), "w") as fh:
                    json.dump({"id": "taskboard", "name": "Taskboard"}, fh)
            inv = read_taskboard(os.path.join(tmp, "out"), root=root)
            self.assertEqual(inv["gaps"]["screens_not_read"],
                             ["be:entities/e_interface/taskboard_4.json: a no-code app's pages are not read"])
            out = os.path.join(tmp, "backend-only")
            with open(os.path.join(TASKBOARD, "config.json")) as fh:
                cfg = json.load(fh)
            del cfg["frontend_root"]
            with open(os.path.join(tmp, "backend-only.json"), "w") as fh:
                json.dump(cfg, fh)
            subprocess.run([sys.executable, os.path.join(HERE, "read.py"), os.path.join(TASKBOARD, "backend"), "--out", out,
                            "--config", os.path.join(tmp, "backend-only.json")], check=True, capture_output=True)
            with open(os.path.join(out, "inventory.json")) as fh:
                self.assertEqual(json.load(fh)["gaps"]["screens_not_read"],
                                 ["no frontend root: the code's screens are not read"])
        finally:
            shutil.rmtree(tmp, ignore_errors=True)

    def test_a_component_row_id_moves_to_the_first_screen_that_mounts_it(self):
        # The reader once gave DoneButton's control one row, on the component. A book that names
        # that id still finds it, as an old id of the first screen's row.
        tmp = tempfile.mkdtemp(prefix="reader-test-taskboard-prev-")
        try:
            prev = os.path.join(tmp, "previous.json")
            with open(prev, "w") as fh:
                json.dump({"screen_controls": [{
                    "id": "screen.done-button.mark-done", "label": "Mark done", "screen": "done-button", "event": "onClick",
                    "calls": "6b0000000000000000000002", "actions": ["task.move"],
                    "source": 'fe:components/DoneButton.tsx "return <button onClick={onDone}>Mark done</button>"'}]}, fh)
            inv = read_taskboard(os.path.join(tmp, "out"), "--previous", prev)
            rows = {c["id"]: c for c in inv["screen_controls"]}
            self.assertEqual(rows["screen.board.mark-done"].get("old_ids"), ["screen.done-button.mark-done"])
            self.assertNotIn("old_ids", rows["screen.task.mark-done"])
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


class ConfigRootsTest(unittest.TestCase):
    """3. A relative backend_root/frontend_root in the config resolves against
    the repo that holds the config file, not the caller's cwd: a config file
    checked into the repo has one path for every git worktree, and each
    worktree's own checkout sits at a different absolute path (todo.1)."""

    def test_relative_frontend_root_resolves_against_the_configs_repo(self):
        tmp = tempfile.mkdtemp(prefix="reader-test-roots-")
        elsewhere = tempfile.mkdtemp(prefix="reader-test-cwd-")
        try:
            be, fe = build_app(tmp)
            os.makedirs(os.path.join(tmp, ".git"))  # makes tmp look like a repo root
            config_path = os.path.join(tmp, "config.json")
            with open(config_path) as fh:
                cfg = json.load(fh)
            cfg["frontend_root"] = "src"  # relative: must resolve against tmp, the config's own repo
            with open(config_path, "w") as fh:
                json.dump(cfg, fh)
            out = os.path.join(tmp, "out")
            # no --frontend, and run from a cwd that is not the repo: a relative
            # frontend_root must still resolve against tmp, not elsewhere.
            subprocess.run([sys.executable, os.path.join(HERE, "read.py"), be, "--out", out,
                            "--config", config_path], check=True, capture_output=True, cwd=elsewhere)
            with open(os.path.join(out, "inventory.json")) as fh:
                inv = json.load(fh)
            self.assertTrue(inv["screen_controls"], "the frontend root resolved against the repo must be read")
            self.assertEqual({s["alias"] for s in inv["sources"]}, {"be", "fe"})
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
            shutil.rmtree(elsewhere, ignore_errors=True)

    def test_every_frontend_root_is_read_with_its_own_alias(self):
        """#224: a pane built under a second code root reaches the inventory, so R46 can see its screen."""
        tmp = tempfile.mkdtemp(prefix="reader-test-two-roots-")
        try:
            be, fe = build_app(tmp)
            pane = os.path.join(tmp, "panes", "pages", "history.tsx")
            os.makedirs(os.path.dirname(pane))
            with open(pane, "w") as fh:
                fh.write("import { callAutomation } from '../../src/data/callables'\n\n"
                         "export function HistoryPane() {\n"
                         f"  return <button onClick={{() => void callAutomation('{STOCK_SEARCH}', {{}})}}>Show history</button>\n"
                         "}\n")
            config_path = os.path.join(tmp, "config.json")
            with open(config_path) as fh:
                cfg = json.load(fh)
            cfg["frontend_root"] = [fe, os.path.join(tmp, "panes")]
            with open(config_path, "w") as fh:
                json.dump(cfg, fh)
            for how, extra in (("config list", []), ("--frontend twice", ["--frontend", fe, "--frontend", os.path.join(tmp, "panes")])):
                out = os.path.join(tmp, "out-" + how.replace(" ", "-"))
                subprocess.run([sys.executable, os.path.join(HERE, "read.py"), be, "--out", out,
                                "--config", config_path, *extra], check=True, capture_output=True)
                with open(os.path.join(out, "inventory.json")) as fh:
                    inv = json.load(fh)
                fronts = [s for s in inv["sources"] if s["kind"] == "frontend"]
                self.assertEqual([s["alias"] for s in fronts], ["fe", "fe2"], how)
                history = [c for c in inv["screen_controls"] if c["screen"] == "history"]
                self.assertTrue(history and history[0]["source"].startswith('fe2:pages/history.tsx "'), how)
                stock = [c for c in inv["screen_controls"] if c["screen"] == "stock"]
                self.assertTrue(stock and stock[0]["source"].startswith('fe:pages/stock.tsx "'),
                                f"{how}: the first root keeps alias fe")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)

    def test_absolute_root_in_config_is_kept_as_given(self):
        tmp = tempfile.mkdtemp(prefix="reader-test-roots-abs-")
        try:
            be, fe = build_app(tmp)
            config_path = os.path.join(tmp, "config.json")
            with open(config_path) as fh:
                cfg = json.load(fh)
            cfg["frontend_root"] = fe
            with open(config_path, "w") as fh:
                json.dump(cfg, fh)
            out = os.path.join(tmp, "out")
            subprocess.run([sys.executable, os.path.join(HERE, "read.py"), be, "--out", out,
                            "--config", config_path], check=True, capture_output=True)
            with open(os.path.join(out, "inventory.json")) as fh:
                inv = json.load(fh)
            self.assertTrue(inv["screen_controls"])
        finally:
            shutil.rmtree(tmp, ignore_errors=True)

    def test_roots_are_written_relative_to_the_inventory(self):
        """An absolute root names the machine that made it.

        Read anywhere else — a worktree of the same repo, another checkout — every alias resolved
        to nothing and check-today reported every source as a missing file. The root is written
        relative to the folder inventory.json lands in, which check-today already resolves.
        """
        tmp = tempfile.mkdtemp(prefix="reader-test-roots-rel-")
        try:
            be, fe = build_app(tmp)
            config_path = os.path.join(tmp, "config.json")
            with open(config_path) as fh:
                cfg = json.load(fh)
            cfg["frontend_root"] = fe
            with open(config_path, "w") as fh:
                json.dump(cfg, fh)
            out = os.path.join(tmp, "out")
            subprocess.run([sys.executable, os.path.join(HERE, "read.py"), be, "--out", out,
                            "--config", config_path], check=True, capture_output=True)
            with open(os.path.join(out, "inventory.json")) as fh:
                inv = json.load(fh)
            roots = {s["alias"]: s["root"] for s in inv["sources"]}
            for alias, root in roots.items():
                self.assertFalse(os.path.isabs(root), f"{alias} root is absolute: {root}")
                self.assertTrue(os.path.isdir(os.path.normpath(os.path.join(out, root))),
                                f"{alias} root does not resolve from the inventory's folder: {root}")
            moved = os.path.join(tmp, "moved")
            shutil.copytree(out, moved)
            self.assertTrue(os.path.isdir(os.path.normpath(os.path.join(out, roots["be"]))),
                            "the root must still resolve from the inventory's own folder")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


class DefaultFolderTest(unittest.TestCase):
    """With no <backend-root> argument, the reader takes folders.backend from product-book.json."""

    def run_reader(self, settings_data):
        tmp = tempfile.mkdtemp()
        try:
            be, fe = build_app(os.path.join(tmp, "taskboard"))
            settings_path = os.path.join(tmp, "taskboard", "product-book.json")
            if settings_data is not None:
                with open(settings_path, "w") as fh:
                    json.dump(settings_data, fh)
            env = dict(os.environ, PRODUCT_BOOK_SETTINGS=settings_path)
            out = os.path.join(tmp, "out")
            cmd = [sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "read.py"),
                   "--out", out, "--config", os.path.join(tmp, "taskboard", "config.json")]
            return subprocess.run(cmd, capture_output=True, text=True, env=env), out
        finally:
            self._tmp = tmp

    def test_backend_from_settings(self):
        res, out = self.run_reader({"app": {"name": "Taskboard"}, "folders": {"backend": "backend"}})
        try:
            self.assertEqual(res.returncode, 0, res.stderr)
            self.assertTrue(os.path.exists(os.path.join(out, "inventory.json")))
        finally:
            shutil.rmtree(self._tmp, ignore_errors=True)

    def test_plain_error_when_folder_is_missing(self):
        res, _out = self.run_reader({"app": {"name": "Taskboard"}, "folders": {"backend": "no-such-folder"}})
        try:
            self.assertNotEqual(res.returncode, 0)
            self.assertIn("folders.backend", res.stderr)
        finally:
            shutil.rmtree(self._tmp, ignore_errors=True)


if __name__ == "__main__":
    unittest.main(verbosity=2)
