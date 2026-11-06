#!/usr/bin/env python3
"""Fail when the repo's copy of the backend is too old.

    python3 backend_age.py

A ticket commits only its own items, so a recent commit under `<backend>/entities/` says nothing
about the rest of the copy. One run found 190 of 338 items behind the tenant, one day after the last
ticket commit. So the age comes from the record a whole refresh writes, `<backend>/.nebula/sync.json`,
and only from the copy of it that is committed. A refresh nobody committed does not count.

The limit is `backend_copy.max_age_days` in product-book.json. With no limit set, the check is off
and passes. A refresh that failed on any item, or has not finished, does not count as a refresh.
"""
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "scripts"))
import settings  # noqa: E402

SYNC_FILE = Path(".nebula") / "sync.json"
FIX = (
    "Run the whole refresh, do not skip this check: `solution refresh` in the backend folder, then "
    "`one_version.py --fix --repoint`, then commit all of the backend folder in its own PR. "
    "List in that PR every quote it could not move. They need write-back or a person, never a rewrite."
)


def read_refreshed_at(path):
    """When the committed refresh ended, or raises ValueError saying why it does not count."""
    try:
        record = json.loads(path.read_text())
    except FileNotFoundError:
        raise ValueError(f"{path} does not exist, so no whole refresh is committed")
    except json.JSONDecodeError as error:
        raise ValueError(f"{path} is not valid JSON: {error}")
    if record.get("status") != "ok" or not record.get("endedAt"):
        raise ValueError(f"the last refresh in {path} did not finish (status {record.get('status')!r})")
    if record.get("failed"):
        raise ValueError(f"the last refresh in {path} failed on {record['failed']} items")
    try:
        ended = datetime.fromisoformat(record["endedAt"].replace("Z", "+00:00"))
    except (AttributeError, ValueError):
        raise ValueError(f"{path} has an endedAt that is not a date: {record['endedAt']!r}")
    return ended if ended.tzinfo else ended.replace(tzinfo=timezone.utc)


def main():
    s = settings.load()
    limit = s.get("backend_copy.max_age_days")
    if limit is None:
        print("backend_copy.max_age_days is not set, so this check is off.")
        return 0
    if isinstance(limit, bool) or not isinstance(limit, int) or limit < 1:
        print(f"backend_copy.max_age_days must be a whole number of 1 or more, not {limit!r}.")
        return 1
    try:
        ended = read_refreshed_at(s.folder("backend") / SYNC_FILE)
    except ValueError as error:
        print(f"The backend copy cannot be trusted: {error}.\n{FIX}")
        return 1
    age = (datetime.now(timezone.utc) - ended).total_seconds() / 86400
    if age > limit:
        print(f"The backend copy is {age:.1f} days old and the limit is {limit}.\n{FIX}")
        return 1
    print(f"The backend copy is {age:.1f} days old. The limit is {limit}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
