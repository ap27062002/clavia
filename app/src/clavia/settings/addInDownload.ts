// Download, on the Add-In card of Settings › Get App & Extension (office-add-in.download-file): the
// Word add-in's Office manifest for this app's own address, saved as one .xml file.
// Nothing is read from or written to the backend; the file is made in the browser from wordManifest.js.
import { appBase } from '@/lib/appBase'
import { buildWordManifest } from '@/word/wordManifest.js'

export const ADD_IN_FILE_NAME = 'clavia-word-add-in.xml'

export const ADD_IN_TEXT = {
  download: 'Download',
  notHttps: 'The add-in file can only be made from the deployed app.',
} as const

/** Where this app is served: its origin plus the base path when it is path-hosted. */
export function addInAppUrl(origin: string = location.origin, base: string = appBase()): string {
  return `${origin}${base}`
}

/** True when this page can make the file: Office loads add-ins over https only. */
export function canMakeAddInFile(appUrl: string = addInAppUrl()): boolean {
  return buildWordManifest(appUrl).ok
}

/** Saves the manifest for `appUrl` as clavia-word-add-in.xml. False, and nothing saved, when it is not https. */
export function downloadAddInFile(appUrl: string = addInAppUrl()): boolean {
  const made = buildWordManifest(appUrl)
  if (!made.ok) return false
  const href = URL.createObjectURL(new Blob([made.xml], { type: 'application/xml' }))
  const a = document.createElement('a')
  a.href = href
  a.download = ADD_IN_FILE_NAME
  document.body.appendChild(a)
  a.click()
  a.remove()
  // the click has handed the file to the browser; a later revoke keeps Safari from losing it
  setTimeout(() => URL.revokeObjectURL(href), 0)
  return true
}
