// Real-browser proof for slice.request-page-word-preview-safe (2026-11-13). Serve this folder with the app's vite
// (root here, port 5191, alias @ -> app/src, jszip and docx-preview -> app/node_modules), then: node run.mjs
// ?mode=unsafe draws with docx-preview's renderAsync as origin/main did; ?mode=safe through drawDocxInPage.
import { chromium } from 'playwright'
const base = 'http://localhost:5191/'
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {})
const results = []
for (const [mode, file] of [['unsafe', 'crafted'], ['safe', 'crafted'], ['safe', 'plain'], ['unsafe', 'plain'], ['safe', 'markup'], ['safe', 'media']]) {
  const page = await browser.newPage()
  const dialogs = [], outside = []
  page.on('dialog', (d) => { dialogs.push(d.message()); d.dismiss() })
  page.on('request', (r) => { const u = r.url(); if (!/^(https?:\/\/localhost:5191|data:|blob:|about:)/.test(u)) outside.push(u) })
  await page.route(/evil\.example|example\.com/, (r) => r.abort())
  page.on('popup', (p) => outside.push('popup:' + p.url()))
  await page.goto(`${base}?mode=${mode}&file=${file}`)
  await page.waitForSelector('body[data-done]', { timeout: 120000 })
  await page.waitForTimeout(800)
  const before = await page.evaluate(() => ({ bg: getComputedStyle(document.body).backgroundColor, chrome: getComputedStyle(document.getElementById('app-chrome')).display, chromeColor: getComputedStyle(document.getElementById('app-chrome')).color }))
  // click every link in the drawing, like a reader would
  const links = await page.$$eval('#host a', (as) => as.map((a) => ({ text: a.textContent, href: a.getAttribute('href'), target: a.getAttribute('target'), rel: a.getAttribute('rel') })))
  for (let i = 0; i < links.length; i++) {
    if (links[i].href && /^https?:/i.test(links[i].href)) continue // opens a new tab, checked by its attributes
    await page.locator('#host a').nth(i).click({ timeout: 3000 }).catch(() => {})
  }
  await page.waitForTimeout(500)
  const facts = await page.evaluate(() => ({
    out: document.getElementById('out').textContent,
    url: location.href,
    escapedImgs: document.querySelectorAll('img[onerror], img[src="x"]').length,
    onAttrs: [...document.querySelectorAll('#host *')].filter((e) => [...e.attributes].some((a) => a.name.startsWith('on'))).length,
    badClasses: [...document.querySelectorAll('#host [class]')].filter((e) => /[^\p{L}\p{N}_\- ]/u.test(e.getAttribute('class'))).length,
    iframes: [...document.querySelectorAll('#host iframe')].map((f) => ({ sandbox: f.getAttribute('sandbox'), csp: /Content-Security-Policy/.test(f.getAttribute('srcdoc') ?? '') })),
    styleRulesOutsideScope: [...document.querySelectorAll('#host style')].flatMap((s) => [...s.sheet.cssRules]).filter((r) => r.selectorText && !r.selectorText.split(',').every((x) => x.trim().startsWith(':where([data-docx-scope='))).length,
    styleCount: document.querySelectorAll('#host style').length,
    heading: (() => { const p = document.querySelector('#host article p'); return p ? getComputedStyle(p.querySelector('span') ?? p).fontSize + ' ' + getComputedStyle(p.querySelector('span') ?? p).color : null })(),
  }))
  results.push({ mode, file, dialogs, outside, before, links, ...facts })
  await page.close()
}
await browser.close()
console.log(JSON.stringify(results, null, 1))
