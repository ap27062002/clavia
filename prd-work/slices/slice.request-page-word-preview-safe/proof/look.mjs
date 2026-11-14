// Real-browser proof for slice.request-page-word-preview-safe (2026-11-13). Serve this folder with the app's vite
// (root here, port 5191, alias @ -> app/src, jszip and docx-preview -> app/node_modules), then: node look.mjs
// ?mode=unsafe draws with docx-preview's renderAsync as origin/main did; ?mode=safe through drawDocxInPage.
// look.mjs also needs rich.docx here: any Word file with headings, bullets, numbers and a table (python-docx made one).
import { chromium } from 'playwright'
import fs from 'fs'
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {})
const shots = {}
for (const file of ['rich', 'plain']) for (const mode of ['unsafe', 'safe']) {
  const page = await browser.newPage({ viewport: { width: 1100, height: 1400 } })
  await page.goto(`http://localhost:5191/?mode=${mode}&file=${file}`)
  await page.waitForSelector('body[data-done]'); await page.waitForTimeout(800)
  const buf = await page.locator('#host').screenshot()
  fs.writeFileSync(`look-${file}-${mode}.png`, buf)
  shots[`${file}-${mode}`] = buf
  await page.close()
}
await browser.close()
for (const f of ['rich', 'plain']) console.log(f, 'identical pixels:', Buffer.compare(shots[`${f}-unsafe`], shots[`${f}-safe`]) === 0, shots[`${f}-unsafe`].length, shots[`${f}-safe`].length)
