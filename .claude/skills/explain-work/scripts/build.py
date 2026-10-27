#!/usr/bin/env python3
"""Join a lesson file with the shell into one HTML page.

The lesson file holds only content: a <title>, a glossary JSON block and the
chapters. The shell (shell/page.css and shell/page.js) holds all style and
behaviour. The page writer never edits the shell.

Usage: build.py <lesson.html> <out.html>
"""
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?'
         'family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&'
         'family=Bricolage+Grotesque:opsz,wght@12..96,500..800&'
         'family=JetBrains+Mono:wght@400;600;700&display=swap">')


def build(lesson: str) -> str:
    title = re.search(r"<title>.*?</title>", lesson, re.S)
    if not title:
        raise SystemExit("lesson has no <title>")
    body = lesson.replace(title.group(0), "", 1).strip()
    css = (HERE / "shell" / "page.css").read_text()
    js = (HERE / "shell" / "page.js").read_text()
    return (f"{title.group(0)}\n{FONTS}\n<style>\n{css}\n</style>\n"
            f'<div class="wrap">\n<nav class="map" data-map aria-label="Chapters"></nav>\n'
            f"<main>\n{body}\n</main>\n</div>\n<script>\n{js}\n</script>\n")


def main() -> None:
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    src, out = Path(sys.argv[1]), Path(sys.argv[2])
    out.write_text(build(src.read_text()))
    print(f"wrote {out} ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
