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
check("PLANTED FAULT caught: an uncommon word given a capital letter mid-sentence is still judged",
      pe.rare_words("The owner can Leverage it.", COMMON) == ["leverage"]
      and pe.problems("why", "The owner can Leverage it.", COMMON, set()) != [])
check("the app's name (app.name) passes inside a sentence", pe.rare_words("The owner on Taskboard can delete it.", COMMON,
                                                                          pe.allowed_words()) == [])
check("a name the settings allow passes inside a sentence, with or without a capital",
      pe.rare_words("The owner and Priya can delete it, and priya can see it.", COMMON, {"priya"}) == [])
check("a name no setting lists is judged like any word", pe.rare_words("The owner and Priya can delete it.", COMMON, set()) == ["priya"])
check("a compound word passes when each part is common", pe.rare_words("The task-list owner can't delete it.", COMMON) == [])
check("PLANTED FAULT caught: a compound with an uncommon part", pe.rare_words("The owner can hard-leverage it.", COMMON) == ["hard-leverage"])
check("an app's own word is allowed", pe.rare_words("The assignee can delete it.", COMMON, {"assignee"}) == [])
check("an app's own word with 's is allowed too", pe.rare_words("The assignee's task list.", COMMON, {"assignee"}) == [])
check("an app's own word counts with an ending too", pe.rare_words("The assignees can delete it.", COMMON, {"assignee"}) == [])
check("an unknown word with 's is still rare", pe.rare_words("The assignee's task list.", COMMON, set()) == ["assignee's"])
check("with no word list, only sentence length is checked", pe.problems("why", "We leverage synergies.", None, set()) == []
      if pe.load_common_words() is None else True)
said = " ".join(pe.problems("why", "The owner can leverage it.", COMMON, set()))
check("the refusal names the fix: the setting and the file it lives in, that a name goes there too, and that a "
      "capital letter is not the way", "plain.allowed_words" in said and "product-book.json" in said
      and "name" in said and "capital" in said)

print("\nall plain_english tests passed" if not errs else "\nFAILED: %s" % errs)
sys.exit(1 if errs else 0)
