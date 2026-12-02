#!/usr/bin/env bash
# bash .claude/lb-loops/scripts/prverify-pr-search.sh <ticket key> [<pr input>]
# pr-verify's pr_search stage. Finds the legal-brain PRs that name the ticket key and picks one by rule,
# so the pr_find agent reads a pick instead of weighing a list.
#   inputPr  the digits of the loop's `pr` input (a number or a /pull/<n> link), "" when none
#   prs      every PR naming the key in its title or body (LB-121 never matches LB-1216)
#   pick     {pr, url, why}: the one OPEN PR; more than one OPEN: those with the key in the title, then the highest
#            number. No OPEN but a MERGED one: pr "" and why names the merged PR.
# Writes .loop/pr-search.json. Always exits 0.
mkdir -p .loop
K="${1:-}"; P="${2:-}"
OUT=.loop/pr-search.json
J='[]'
if [ -n "$K" ]; then
  J=$(gh pr list --repo unify-apps/legal-brain --search "$K in:title,body" --state all --limit 20 \
    --json number,title,state,url,headRefName,body 2>/dev/null) || J='[]'
fi
printf '%s' "$J" | K="$K" P="$P" node -e '
let d = ""
process.stdin.on("data", (c) => (d += c)).on("end", () => {
  let a = []
  try { a = JSON.parse(d || "[]") } catch (e) {}
  const k = process.env.K || "", p = process.env.P || ""
  const m = p.match(/\/pull\/(\d+)/) || p.trim().match(/^#?(\d+)$/)
  const inputPr = m ? m[1] : ""
  let prs = []
  if (k) {
    const re = new RegExp("(^|[^0-9A-Za-z-])" + k.replace("-", "\\-") + "(?![0-9])")
    prs = a.filter((x) => re.test(x.title || "") || re.test(x.body || ""))
      .map((x) => ({ number: x.number, title: x.title, state: x.state, url: x.url, head: x.headRefName, inTitle: re.test(x.title || "") }))
  }
  const open = prs.filter((x) => x.state === "OPEN")
  const titled = open.filter((x) => x.inTitle)
  const pool = titled.length ? titled : open
  const best = pool.sort((x, y) => y.number - x.number)[0]
  const merged = prs.filter((x) => x.state === "MERGED").sort((x, y) => (y.inTitle - x.inTitle) || (y.number - x.number))[0]
  const pick = best ? { pr: String(best.number), url: best.url, why: "" }
    : merged ? { pr: "", url: "", why: "PR " + merged.url + " for this ticket is already merged" }
    : { pr: "", url: "", why: "" }
  console.log(JSON.stringify({ searched: !!k, key: k, inputPr, prs, pick }))
})' > "$OUT" 2>/dev/null || printf '{"searched": false, "key": "%s", "inputPr": "", "prs": [], "pick": {"pr": "", "url": "", "why": ""}}\n' "$K" > "$OUT"
cat "$OUT"
exit 0
