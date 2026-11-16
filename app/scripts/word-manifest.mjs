// Prints the Office manifest for the Word add-in, pointing at one deployment of this app.
//
//   node scripts/word-manifest.mjs https://legal.example.com > legal-brain-word.xml
//   node scripts/word-manifest.mjs https://host.example.com/c/app-7d0745e1e831
//
// The argument is where the app is served (its domain, plus the base path when the app is
// path-hosted). People install the add-in in Word with the file this prints. Settings › Get App &
// Extension downloads the same file for the app's own address: both build it with
// src/word/wordManifest.js, the one copy of the manifest.

import { buildWordManifest, NOT_HTTPS } from '../src/word/wordManifest.js'

const arg = process.argv[2]
if (!arg) {
  console.error('usage: node scripts/word-manifest.mjs <app url, e.g. https://legal.example.com>')
  process.exit(1)
}

const made = buildWordManifest(arg)
if (!made.ok) {
  console.error(made.reason === NOT_HTTPS ? 'Office loads add-ins over https only' : `not a url: ${arg}`)
  process.exit(1)
}
process.stdout.write(made.xml)
