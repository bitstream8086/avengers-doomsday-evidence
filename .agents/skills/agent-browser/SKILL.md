---
name: agent-browser
description: Drive a real browser with the npm/agent-browser CLI to inspect, screenshot, and verify web pages. Use for visual QA, responsive checks, console errors, and reading pages that block plain HTTP fetches.
---

# agent-browser

`agent-browser` is an npm-distributed browser automation CLI built for agents. A global install is present (`agent-browser 0.45.0`); if it is missing, install with `npm install -g agent-browser` or run `npx agent-browser`.

Chrome/Chromium is not installed in this environment. Drive Firefox with `--engine firefox`.

## Verify the CLI

```bash
agent-browser --version
agent-browser skills get core
```

## Core workflow

```bash
# Serve a static site from the project root
python3 -m http.server 8000

# Open a page in Firefox
agent-browser --engine firefox open http://localhost:8000

# Accessibility snapshot (interactive elements get refs)
agent-browser --engine firefox snapshot -i

# Desktop screenshot, then mobile
agent-browser --engine firefox set viewport 1440 1000
agent-browser --engine firefox screenshot artifacts/desktop.png
agent-browser --engine firefox set viewport 390 844
agent-browser --engine firefox screenshot artifacts/mobile.png

# Inspect console or runtime errors
agent-browser --engine firefox console
agent-browser --engine firefox errors

# Close the session
agent-browser --engine firefox close
```

## Notes

- Screenshots go in `artifacts/` (gitignored). Read them back with `read_files` to inspect visually.
- Use `snapshot -i` before clicking so you use the CLI's refs instead of guessed CSS selectors.
- Flags come before `--`; values after `--` are positional.
- For a local static site, start the server as a separate process and pass `--engine firefox` on every command.
- Useful extras: `read <url>` for agent-readable text, `network` for requests, `vitals` for performance, `pdf` for print output.
