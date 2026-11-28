# CantonFNB

Website for the Canton FNB chapter.

Quick way to test out changes. Check out this code, (recommended, github codespaces, gitpod, or a devcontainer) do your updates and run this command in your terminal:

```bash
python3 -m http.server
```
and go to localhost:8000 to see your changes!

## Adding weekly numbers

The meals and toiletry bag numbers live in `assets/data/impact.json`. To add a week:

```bash
python3 scripts/add_impact.py
```

It asks for the date, meals, and toiletry bags. The date defaults to today. Press Enter to accept a default, and leave toiletry bags blank if there were none. Entering a date that already exists lets you fix that week's numbers.

To skip the prompts:

```bash
python3 scripts/add_impact.py --meals 130 --bags 45 -y
python3 scripts/add_impact.py --date 11/21 --meals 125 -y
```

Then commit and push `assets/data/impact.json`. The site updates once GitHub Pages rebuilds.
