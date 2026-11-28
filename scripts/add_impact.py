#!/usr/bin/env python3
"""Add a week's numbers to the Impact chart (assets/data/impact.json).

Interactive:      python3 scripts/add_impact.py
Skip prompts:     python3 scripts/add_impact.py --meals 130 --bags 45 -y
Different date:   python3 scripts/add_impact.py --date 2026-11-21

The date defaults to today. Press Enter at any prompt to accept the [default].
"""
import argparse
import datetime as dt
import json
import sys
from pathlib import Path

DATA_FILE = Path(__file__).resolve().parent.parent / "assets" / "data" / "impact.json"

GREEN, BLUE, DIM, BOLD, RESET = "\033[32m", "\033[34m", "\033[2m", "\033[1m", "\033[0m"
if not sys.stdout.isatty():
    GREEN = BLUE = DIM = BOLD = RESET = ""


def load():
    with open(DATA_FILE) as f:
        return json.load(f)


def save(data):
    data["entries"].sort(key=lambda e: e["date"])
    lines = ",\n".join("    " + json.dumps(e) for e in data["entries"])
    meta = {k: v for k, v in data.items() if k != "entries"}
    head = "".join(f"  {json.dumps(k)}: {json.dumps(v)},\n" for k, v in meta.items())
    with open(DATA_FILE, "w") as f:
        f.write("{\n" + head + '  "entries": [\n' + lines + "\n  ]\n}\n")


def parse_date(text, today):
    text = text.strip().lower()
    if text in ("", "today"):
        return today
    if text == "yesterday":
        return today - dt.timedelta(days=1)
    for fmt in ("%Y-%m-%d", "%m/%d/%Y", "%m/%d/%y"):
        try:
            return dt.datetime.strptime(text, fmt).date()
        except ValueError:
            pass
    try:  # m/d -> assume this year
        return dt.datetime.strptime(f"{text}/{today.year}", "%m/%d/%Y").date()
    except ValueError:
        raise ValueError(f"Can't read date '{text}'. Try 2026-11-28 or 11/28.")


def parse_count(text, allow_blank):
    text = text.strip()
    if text in ("", "-") and allow_blank:
        return None
    value = int(text)
    if value < 0:
        raise ValueError
    return value


def ask(prompt, default, parse):
    shown = "" if default in (None, "") else f" {DIM}[{default}]{RESET}"
    while True:
        try:
            raw = input(f"{BOLD}{prompt}{RESET}{shown}: ")
        except (EOFError, KeyboardInterrupt):
            print("\nCancelled. Nothing saved.")
            sys.exit(1)
        try:
            return parse(raw if raw.strip() else str(default if default is not None else ""))
        except ValueError as e:
            print(f"  {e}" if str(e) and not str(e).startswith("invalid") else "  Please enter a whole number.")


def fmt(e):
    bags = e.get("toiletryBags")
    bags_s = f"{BLUE}{bags:>3}{RESET} bags" if bags is not None else f"{DIM}  — bags{RESET}"
    day = dt.date.fromisoformat(e["date"]).strftime("%a %b %d, %Y")
    return f"  {day}   {GREEN}{e.get('meals', '—'):>3}{RESET} meals   {bags_s}"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--date", help="date of the share (default: today)")
    ap.add_argument("--meals", type=int, help="meals shared")
    ap.add_argument("--bags", type=int, help="toiletry bags handed out")
    ap.add_argument("-y", "--yes", action="store_true", help="save without asking for confirmation")
    args = ap.parse_args()

    data = load()
    entries = data["entries"]
    today = dt.date.today()

    print(f"\n{BOLD}Canton FNB · Add impact numbers{RESET}")
    print(f"{DIM}Last few entries:{RESET}")
    for e in entries[-5:]:
        print(fmt(e))
    print()

    # Date
    try:
        date = parse_date(args.date, today) if args.date else None
    except ValueError as e:
        sys.exit(str(e))
    if date is None:
        date = today if args.yes else ask("Date", today.isoformat(), lambda t: parse_date(t, today))
    iso = date.isoformat()

    existing = next((e for e in entries if e["date"] == iso), None)
    if existing:
        print(f"{BOLD}Already have an entry for {iso}:{RESET}")
        print(fmt(existing))
        print(f"{DIM}Enter new values to replace it (Enter keeps the current value).{RESET}")

    # Meals
    meals = args.meals
    if meals is None:
        default = existing.get("meals") if existing else None
        if args.yes and default is not None:
            meals = default
        elif args.yes:
            sys.exit("--meals is required with -y")
        else:
            meals = ask("Meals shared", default, lambda t: parse_count(t, allow_blank=False))

    # Toiletry bags (optional)
    bags = args.bags
    if bags is None:
        default = existing.get("toiletryBags") if existing else None
        if not args.yes:
            bags = ask("Toiletry bags (blank for none)", default, lambda t: parse_count(t, allow_blank=True))
        else:
            bags = default

    entry = {"date": iso, "meals": meals}
    if bags is not None:
        entry["toiletryBags"] = bags

    print(f"\n{BOLD}About to save:{RESET}")
    print(fmt(entry))
    if not args.yes:
        ok = ask("Save? (y/n)", "y", lambda t: t.strip().lower()[:1] or "y")
        if ok != "y":
            print("Nothing saved.")
            return

    if existing:
        entries.remove(existing)
    entries.append(entry)
    save(data)

    total_meals = sum(e.get("meals", 0) for e in entries)
    total_bags = sum(e.get("toiletryBags", 0) for e in entries)
    print(f"{GREEN}Saved.{RESET} Totals now: {total_meals:,} meals · {total_bags:,} toiletry bags · {len(entries)} shares")
    print(f"{DIM}Commit and push assets/data/impact.json to update the site.{RESET}\n")


if __name__ == "__main__":
    main()
