#!/usr/bin/env node
// Keep .claude/lb-loops/factory/<loop>/loop.json and the loops on AI Factory the same.
//   node factory.mjs pull | push [--check] [loop-name ...]
// Needs UA_AT, the AI Factory session cookie. push validates first and keeps the live status.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const BASE = process.env.AI_FACTORY_URL ?? 'https://ai-factory.engineering.unifyapps.com'
const AT = process.env.UA_AT
if (!AT) throw new Error('UA_AT (the AI Factory session cookie) is not set')
const here = dirname(fileURLToPath(import.meta.url))
const [cmd, ...rest] = process.argv.slice(2)
const check = rest.includes('--check')
const only = rest.filter(a => !a.startsWith('--'))
// fields that change on every run, so they never belong in the repo
const RUNTIME = ['runCount', 'lastRunId', 'activeRunId', 'activeRunIds', 'lastRunAt', 'lastRunStatus', 'totalCostUsd', 'prs',
  'openPrs', 'sleeping', 'idlePassStreak', 'principalId', 'pausedAt', 'pausedBy', 'slotEpoch', 'statusReason', 'applicationId',
  'packagedApplicationId', 'principalType', 'nameTokens', 'nameTokensTruncated', 'agentIds']

async function http(method, path, body) {
  const res = await fetch(`${BASE}/api/loops${path}`, {
    method, headers: { cookie: `_at=${AT}`, 'content-type': 'application/json' }, body: body && JSON.stringify(body) })
  const text = await res.text()
  if (!res.ok) throw new Error(`${method} ${path}: HTTP ${res.status} ${text.slice(0, 300)}`)
  return text ? JSON.parse(text) : undefined
}

const strip = properties => Object.fromEntries(Object.entries(properties).filter(([k]) => !RUNTIME.includes(k)))
const loops = readdirSync(here, { withFileTypes: true })
  .filter(d => d.isDirectory() && existsSync(join(here, d.name, 'loop.json')) && (!only.length || only.includes(d.name)))
  .map(d => ({ name: d.name, file: join(here, d.name, 'loop.json') }))

for (const { name, file } of loops) {
  const local = JSON.parse(readFileSync(file, 'utf8'))
  // a loop not made on AI Factory yet has no id: create it there by hand, then pull to write its id
  if (!local.id) { console.log(`skipped ${name}: no id yet (not created on AI Factory)`); continue }
  const live = await http('GET', `/${local.id}`)
  if (cmd === 'pull') {
    writeFileSync(file, JSON.stringify({ id: live.id, properties: strip(live.properties) }, null, 2) + '\n')
    console.log(`pulled ${name} (version ${live.version})`)
  } else if (cmd === 'push') {
    const properties = { ...local.properties, status: live.properties.status }
    const verdict = await http('POST', '/validate', { properties })
    if (!verdict?.valid) throw new Error(`${name} is not valid: ${JSON.stringify(verdict?.errors)}`)
    if (check) { console.log(`${name} valid`, verdict.warnings ?? []); continue }
    const saved = await http('PUT', `/${live.id}`, { id: live.id, version: live.version, properties })
    console.log(`pushed ${name} (version ${saved?.version ?? '?'})`, verdict.warnings ?? [])
  } else throw new Error('usage: factory.mjs pull | push [--check] [loop-name ...]')
}
