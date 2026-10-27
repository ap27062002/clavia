#!/usr/bin/env node
// Open a built page in a hidden browser, once, and report what a reader would hit.
// Fails on: console errors, sideways page scroll, a stepper whose Next does not reach the last step,
// a question that does not open its answer. Saves screenshots for one look by the agent.
//
// Usage: node look.mjs <page.html> <out-dir>
// Needs Playwright. If `require('playwright')` fails, set PLAYWRIGHT_DIR to a folder that holds it.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const [, , page, outDir] = process.argv;
if (!page || !outDir) { console.error("usage: node look.mjs <page.html> <out-dir>"); process.exit(2); }
const require = createRequire(import.meta.url);
let pw;
try { pw = require("playwright"); } catch { pw = require(resolve(process.env.PLAYWRIGHT_DIR || ".", "playwright")); }
mkdirSync(outDir, { recursive: true });

const url = "file://" + resolve(page);
const problems = [];
const browser = await pw.chromium.launch();
for (const [name, width, scheme] of [["wide-light", 1280, "light"], ["phone-dark", 400, "dark"]]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme });
  const tab = await ctx.newPage();
  tab.on("console", (m) => { if (m.type() === "error" && !/fonts\.g|ERR_NETWORK|ERR_INTERNET/.test(m.text())) problems.push(`${name}: console: ${m.text()}`); });
  tab.on("pageerror", (e) => problems.push(`${name}: error: ${e.message}`));
  await tab.goto(url, { waitUntil: "networkidle" }).catch(() => tab.goto(url));
  const wide = await tab.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (wide > 1) problems.push(`${name}: page scrolls sideways by ${wide}px`);
  await tab.screenshot({ path: `${outDir}/${name}-top.png` });
  if (name === "wide-light") {
    const steppers = await tab.$$("[data-stepper]");
    for (let i = 0; i < steppers.length; i++) {
      const s = steppers[i];
      const total = await s.$$eval(".captions > li", (l) => l.length);
      for (let k = 1; k < total; k++) await s.$eval('[data-act="next"]', (b) => b.click());
      const where = await s.$eval(".where", (e) => e.textContent);
      if (where !== `Step ${total} of ${total}`) problems.push(`stepper ${i + 1}: Next reached "${where}"`);
      await tab.waitForTimeout(1500);
      await s.screenshot({ path: `${outDir}/stepper-${i + 1}-last.png` });
    }
    const quizzes = await tab.$$("[data-quiz]");
    for (let i = 0; i < quizzes.length; i++) {
      await quizzes[i].$eval(".choices button", (b) => b.click());
      const open = await quizzes[i].evaluate((q) => q.classList.contains("done"));
      if (!open) problems.push(`question ${i + 1}: answer did not open`);
    }
    await tab.screenshot({ path: `${outDir}/${name}-full.png`, fullPage: true });
  }
  await ctx.close();
}
await browser.close();
for (const p of problems) console.log("PROBLEM", p);
console.log(problems.length ? `${problems.length} problems` : "0 problems");
process.exit(problems.length ? 1 : 0);
