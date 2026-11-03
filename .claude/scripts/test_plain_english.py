"""Tests for plain_english.py, with planted faults the check must catch."""
import os
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
os.environ["PRODUCT_BOOK_SETTINGS"] = str(HERE.parent / "examples/new-app.product-book.json")
sys.path.insert(0, str(HERE))
import plain_english as pe  # noqa: E402

errs = []


def check(name, ok):
    print(("ok   " if ok else "FAIL ") + name)
    if not ok:
        errs.append(name)


COMMON = {"a", "the", "task", "list", "owner", "can", "delete", "it", "anyone", "else", "see", "refuse", "refusal",
          "nothing", "is", "deleted", "and", "on", "board", "change", "person", "who", "make"}

plain = "The owner can delete a task list. Anyone else sees a refusal. Nothing is deleted."
check("plain text has no problems", pe.problems("why", plain, COMMON, set()) == [])
check("a list item is its own sentence", len(pe.sentences("- The owner can delete it.\n- Anyone else is refused.")) == 2)
check("code in backticks is not counted as words", pe.sentences("Run `a b c d e f g h` now.") == ["Run X now."])

long_one = " ".join(["task"] * (pe.SENTENCE_MAX_WORDS + 1)) + "."
check("PLANTED FAULT caught: a sentence over the limit", any("over 25" in p for p in pe.problems("why", long_one, COMMON, set())))
twenty_two = " ".join(["task"] * 22) + "."
check("PLANTED FAULT caught: an average over the limit",
      any("averages" in p for p in pe.problems("why", " ".join([twenty_two] * 3), COMMON, set())))
check("a long average over two sentences is not flagged", not any("averages" in p for p in pe.problems("why", twenty_two + " " + twenty_two, COMMON, set())))

check("PLANTED FAULT caught: an uncommon word", pe.rare_words("The owner can leverage it.", COMMON) == ["leverage"])
check("word endings are matched to the common word", pe.rare_words("The owners changed lists, deleting tasks.", COMMON) == [])
check("a name inside a sentence is left alone", pe.rare_words("The owner on Taskboard can delete it.", COMMON) == [])
check("a compound word passes when each part is common", pe.rare_words("The task-list owner can't delete it.", COMMON) == [])
check("PLANTED FAULT caught: a compound with an uncommon part", pe.rare_words("The owner can hard-leverage it.", COMMON) == ["hard-leverage"])
check("an app's own word is allowed", pe.rare_words("The assignee can delete it.", COMMON, {"assignee"}) == [])
check("an app's own word with 's is allowed too", pe.rare_words("The assignee's task list.", COMMON, {"assignee"}) == [])
check("an app's own word counts with an ending too", pe.rare_words("The assignees can delete it.", COMMON, {"assignee"}) == [])
check("an unknown word with 's is still rare", pe.rare_words("The assignee's task list.", COMMON, set()) == ["assignee's"])
check("with no word list, only sentence length is checked", pe.problems("why", "We leverage synergies.", None, set()) == []
      if pe.load_common_words() is None else True)

print("\nall plain_english tests passed" if not errs else "\nFAILED: %s" % errs)
sys.exit(1 if errs else 0)
