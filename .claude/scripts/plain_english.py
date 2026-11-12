"""Check that text is plain English: short sentences and common words.

A model told to "write simply" drifts, so a script measures the result. The limits follow
government plain-language guides: sentences average 20 words or fewer, and none is over 25.
Words are checked against a common-word list when one is set up (see SETTINGS.md,
`plain.word_list`; default `data/common-words.txt`, the NGSL list), plus the everyday app
words in `data/app-words.txt`. With no list, only sentence length is checked.

    python3 scripts/plain_english.py report --texts texts.json
        texts.json is a list of {"key": ..., "text": ...}. Prints one line per text and a total.

From Python:

    import plain_english
    plain_english.problems("why", text)   # [] when the text is plain
"""
import argparse
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import settings as _settings  # noqa: E402

SENTENCE_MAX_WORDS = 25
SENTENCE_AVG_MAX_WORDS = 20
RARE_WORDS_SHOWN = 5
ENDINGS = ("iest", "ier", "ing", "ies", "ied", "est", "ed", "es", "er", "ly", "s", "d")


def sentences(text):
    """The sentences in text. Code, links and markdown marks are removed first. Each list
    item and each line is its own sentence."""
    text = re.sub(r"```.*?```", " ", text or "", flags=re.S)
    text = re.sub(r"`[^`]*`", "X", text)
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"https?://\S+", "X", text)
    text = re.sub(r"[*_>#|]", " ", text)
    out = []
    for line in text.splitlines():
        line = re.sub(r"^\s*(?:[-+]|\d+\.)\s+", "", line)
        for part in re.split(r"(?<=[.!?])\s+", line):
            if words(part):
                out.append(part.strip())
    return out


def words(sentence):
    return re.findall(r"[A-Za-z][A-Za-z'-]*", sentence)


def load_common_words():
    """The common-word list as a set of lower-case words, or None when none is set up."""
    s = _settings.load()
    path = s.get("plain.word_list") or os.path.join(HERE, "data", "common-words.txt")
    if not os.path.isfile(path):
        return None
    found = set()
    for p in (path, os.path.join(HERE, "data", "app-words.txt")):
        if os.path.isfile(p):
            with open(p, encoding="utf-8") as fh:
                found |= {w.strip().lower() for w in fh if w.strip() and not w.startswith("#")}
    return found


def allowed_words():
    """The app's own words and names that may be used though they are not common: the words of
    `app.name` and of `plain.allowed_words`."""
    s = _settings.load()
    return {w.lower() for w in (s.get("plain.allowed_words") or []) + words(s.get("app.name") or "")}


def is_common(word, common):
    w = re.sub(r"(?:n't|'s|'re|'ll|'ve|'d|')$", "", word.lower()).strip("'-")
    if "-" in w:
        return all(is_common(part, common) for part in w.split("-") if part)
    if w in common or len(w) <= 3:
        return True
    for end in ENDINGS:
        if w.endswith(end):
            stem = w[: -len(end)]
            if stem in common or stem + "e" in common or stem + "y" in common or (len(stem) > 2 and stem[-1] == stem[-2] and stem[:-1] in common):
                return True
    return False


def rare_words(text, common, allowed=frozenset()):
    """The words in text that are not common, in order, each once. Every word is judged by its
    letters. A capital letter is no proof of a name, since a writer can give any word one. A name
    passes when the settings list it (`allowed_words`)."""
    found = []
    for s in sentences(text):
        for w in words(s):
            low = w.lower()
            # an app word counts in every form a common word does: "archived", "snippet's"
            if low in found or is_common(w, common) or (allowed and is_common(w, allowed)):
                continue
            found.append(low)
    return found


def problems(where, text, common=None, allowed=None):
    """Why text is not plain English, as a list of short messages (empty when it is)."""
    out = []
    ss = sentences(text)
    for s in ss:
        n = len(words(s))
        if n > SENTENCE_MAX_WORDS:
            out.append(f"{where} has a sentence of {n} words, over {SENTENCE_MAX_WORDS}: "
                       f"\"{' '.join(s.split()[:8])} ...\"; split it")
    if len(ss) >= 3:
        avg = sum(len(words(s)) for s in ss) / len(ss)
        if avg > SENTENCE_AVG_MAX_WORDS:
            out.append(f"{where} averages {avg:.0f} words a sentence, over {SENTENCE_AVG_MAX_WORDS}")
    if common is None:
        common = load_common_words()
    if common:
        rare = rare_words(text, common, allowed_words() if allowed is None else allowed)
        if rare:
            out.append(f"{where} uses words that are not common: {', '.join(rare[:RARE_WORDS_SHOWN])}"
                       f"{' and %d more' % (len(rare) - RARE_WORDS_SHOWN) if len(rare) > RARE_WORDS_SHOWN else ''}; "
                       "use a plainer word. If it is the app's own word or a name (a product, a person), add it to "
                       "plain.allowed_words in product-book.json. A capital letter does not make a word pass")
    return out


def measure(text, common=None, allowed=frozenset()):
    ss = sentences(text)
    lengths = [len(words(s)) for s in ss]
    return {
        "sentences": len(ss),
        "average": round(sum(lengths) / len(lengths), 1) if lengths else 0,
        "longest": max(lengths) if lengths else 0,
        "over_limit": sum(1 for n in lengths if n > SENTENCE_MAX_WORDS),
        "rare_words": rare_words(text, common, allowed) if common else None,
    }


def cmd_report(args):
    with open(args.texts, encoding="utf-8") as fh:
        texts = json.load(fh)
    common, allowed = load_common_words(), allowed_words()
    flagged = 0
    for t in texts:
        m = measure(t["text"], common, allowed)
        bad = bool(problems("text", t["text"], common or set(), allowed)) if common else bool(
            m["over_limit"] or (m["sentences"] >= 3 and m["average"] > SENTENCE_AVG_MAX_WORDS))
        flagged += bad
        rare = "" if m["rare_words"] is None else f"  rare words {len(m['rare_words'])}: {', '.join(m['rare_words'][:6])}"
        print(f"{'FLAG' if bad else 'ok  '} {t['key']:<8} sentences {m['sentences']:>3}  average {m['average']:>4}  "
              f"longest {m['longest']:>3}  over {SENTENCE_MAX_WORDS}: {m['over_limit']:>2}{rare}")
    print(f"\n{flagged} of {len(texts)} flagged. Word list: {'yes' if common else 'none set up, sentence length only'}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    r = sub.add_parser("report", help="measure a list of texts")
    r.add_argument("--texts", required=True)
    r.set_defaults(func=cmd_report)
    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
