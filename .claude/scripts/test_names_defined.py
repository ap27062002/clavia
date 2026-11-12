#!/usr/bin/env python3
"""Every name a function of a skill script reads is defined: in the function, a function around it, the module,
or Python itself. A name nothing defines is a NameError the first time that line runs, and a line no test runs
hides it (PR #259: a still_open() in make-decisions read a 'C' that its function never set).

Fixture folders hold made-up app code that is never run, so they are left out. A module with `import *` is too.

    python3 scripts/test_names_defined.py
"""
import ast
import builtins
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.realpath(__file__)))
KNOWN = set(dir(builtins)) | {"__file__", "__name__", "__doc__", "__spec__", "__loader__", "__package__"}
DEFS = (ast.FunctionDef, ast.AsyncFunctionDef, ast.Lambda)


def own_names(node):
    """The names a function (or a module) binds in its own body, not in a function inside it."""
    out = set()
    if isinstance(node, DEFS):
        a = node.args
        out |= {x.arg for x in a.posonlyargs + a.args + a.kwonlyargs + [a.vararg, a.kwarg] if x}
    todo = list(ast.iter_child_nodes(node))
    while todo:
        n = todo.pop()
        if isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            out.add(n.name)
            todo.extend(n.decorator_list)
            continue
        if isinstance(n, ast.Lambda):
            continue
        if isinstance(n, ast.Name) and not isinstance(n.ctx, ast.Load):
            out.add(n.id)
        elif isinstance(n, (ast.Import, ast.ImportFrom)):
            out |= {(a.asname or a.name).split(".")[0] for a in n.names}
        elif isinstance(n, ast.ExceptHandler) and n.name:
            out.add(n.name)
        elif isinstance(n, (ast.Global, ast.Nonlocal)):
            out |= set(n.names)
        elif isinstance(n, ast.arg):
            out.add(n.arg)
        todo.extend(ast.iter_child_nodes(n))
    return out


def undefined(source, path):
    """'<path>:<line>: <function> reads <name>, which nothing defines', one per name read that nothing defines."""
    tree = ast.parse(source)
    if any(isinstance(n, ast.ImportFrom) and any(a.name == "*" for a in n.names) for n in ast.walk(tree)):
        return []
    module = own_names(tree) | {x for n in ast.walk(tree) if isinstance(n, ast.Global) for x in n.names}
    out = []

    def walk(node, seen, fn):
        todo = list(ast.iter_child_nodes(node))
        while todo:
            n = todo.pop()
            if isinstance(n, DEFS):
                walk(n, seen | own_names(n), getattr(n, "name", "a lambda"))
                continue
            if fn and isinstance(n, ast.Name) and isinstance(n.ctx, ast.Load) and n.id not in seen | module | KNOWN:
                out.append(f"{path}:{n.lineno}: {fn} reads {n.id}, which nothing defines")
            todo.extend(ast.iter_child_nodes(n))

    walk(tree, set(), None)
    return sorted(out)


def scripts():
    for top in ("skills", "scripts"):
        for folder, dirs, files in os.walk(os.path.join(ROOT, top)):
            dirs[:] = [d for d in dirs if d != "fixtures"]
            for f in files:
                if f.endswith(".py"):
                    yield os.path.join(folder, f)


def main():
    fails = []
    # planted: the shape PR #259 had, a function inside a function that reads a name neither one sets
    planted = ("def write_answers(decs):\n    decided = set()\n\n    def still_open(r):\n"
               "        return [q for q in r if q not in decided and C['questions'].get(q)]\n    return decs\n")
    got = undefined(planted, "planted.py")
    if got != ["planted.py:5: still_open reads C, which nothing defines"]:
        fails.append(f"planted: a name nothing defines must be found, got {got}")
    else:
        print("ok: planted: a name nothing defines is found")
    for p in scripts():
        with open(p, encoding="utf-8") as fh:
            fails += undefined(fh.read(), os.path.relpath(p, ROOT))
    if fails:
        print("\n".join(fails))
        return 1
    print("ok: every name a skill script reads is defined")
    return 0


if __name__ == "__main__":
    sys.exit(main())
