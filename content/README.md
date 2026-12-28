# Topic content

`topics/*.txt` holds the wording for 78 topics. Each line starts with a letter:

| Letter | Section |
| --- | --- |
| `i` | Opening line |
| `s` | What you can say |
| `d` | What to do |
| `a` | Questions to ask |
| `f` | Good to know (always needs a source) |
| `w` | Watch for these |
| `v` | Rules vary by state |
| `r` | Who to call |

A sourced line is `letter: source | wording shown in the app | exact quote from the source`.
A line with no source is a general tip that nobody has verified. `sources.txt` lists every page.

- `npm run content` rebuilds `src/data/guides.json`. A test fails if you forget.
- `python3 scripts/check_quotes.py` opens every source page and checks that each quote is still there. A matching quote shows where a line came from. A person still has to judge whether the wording is fair and complete.

Dollar amounts and deadlines change, most often in January. Check them again before every release.
