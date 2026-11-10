---
slice: slice.canvas-width-default
kind: limits
---

# Read limits in the code this change touches

Made by find_limits.py from 20 code files cited on the pages of: canvas.set-width, and read in today.md section 3.
A row is a candidate only. The scale finder judges if the number can decide something wrong.
Touched action runs it: yes 0, same file 12, not shown 0. 'yes' means a touched action's page cites a line within 40 lines; read those rows first. A 'not shown' row matters only when you can trace a call from a touched action to it.

| file | line | number | reads | loop words near it | touched action runs it | quote |
|---|---|---|---|---|---|---|
| fe:clavia/clavia.css | 870 | 50 | unknown | yes | same file: canvas.set-width | `position: absolute; right: calc(100% + 5px); top: 50%;` |
| fe:clavia/clavia.css | 955 | 100 | unknown | yes | same file: canvas.set-width | `position: absolute; top: 100%; margin-top: 1px;` |
| fe:clavia/clavia.css | 1798 | 50 | unknown | yes | same file: canvas.set-width | `position: absolute; top: 50%; margin-top: -11px;` |
| fe:clavia/clavia.css | 1838 | 50 | unknown | yes | same file: canvas.set-width | `position: absolute; left: 27px; top: 50%; width: 14px; height: 20px; margin-top:` |
| fe:clavia/clavia.css | 1920 | 100 | unknown | yes | same file: canvas.set-width | `.pbv-bar-sub { position: absolute; left: 0; right: 0; top: 100%; height: 52px; m` |
| fe:clavia/clavia.css | 2108 | 50 | unknown | yes | same file: canvas.set-width | `position: absolute; top: 50%; width: 22px; height: 24px; margin-top: -12px;` |
| fe:clavia/clavia.css | 2625 | 50 | unknown | yes | same file: canvas.set-width | `position: absolute; left: 0; right: 0; top: 50%;` |
| fe:clavia/clavia.css | 3913 | 50 | unknown | yes | same file: canvas.set-width | `.rqp-dc.is-drop-on::after { content: attr(data-drop); position: absolute; right:` |
| fe:clavia/clavia.css | 5011 | 50 | unknown | no | same file: canvas.set-width | `.mx-cmp-col.is-old::after { content: ''; position: absolute; left: -19.5px; top:` |
| fe:clavia/clavia.css | 5312 | 50 | unknown | no | same file: canvas.set-width | `.lb-quill-slot .cq.cq-s-work { position: absolute; left: 50%; top: 50%; width: 1` |
| fe:clavia/clavia.css | 6321 | 50 | unknown | no | same file: canvas.set-width | `position: absolute; right: 6px; top: 50%; transform: translateY(-50%);` |
| fe:clavia/clavia.css | 6371 | 50 | unknown | yes | same file: canvas.set-width | `.hx-more { position: absolute; right: -4px; top: 50%; transform: translateY(-50%` |
