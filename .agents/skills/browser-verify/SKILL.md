---
name: browser-verify
description: Visual verification of the Doomsday site using agent-browser (Firefox engine). Use when you need to inspect layout, take screenshots, or check responsive behavior. Chrome/Chromium is not installed; agent-browser with --engine firefox is the available browser tool.
---

# Browser Verification with agent-browser

`agent-browser` (v0.45.0) is installed globally at `/usr/bin/agent-browser`. It drives a Firefox engine. Use it for visual checks of the GitHub Pages site or a local server.

## Core commands

```bash
# Open a URL
agent-browser --engine firefox open https://bitstream8086.github.io/avengers-doomsday-evidence/

# Interactive snapshot (accessibility tree with refs)
agent-browser snapshot -i

# Full-page screenshot
agent-browser screenshot /path/to/output.png

# Set viewport (mobile testing)
agent-browser set viewport 390 844

# Close the browser
agent-browser close
```

## Workflow for verifying the site

1. Open the target page (live URL or localhost:8000).
2. Run `snapshot -i` to confirm nav, headings, and interactive elements render.
3. Take a screenshot to `/home/bitstream/dday/artifacts/<name>.png`.
4. Inspect the screenshot via read_files.
5. Close the browser when done.

## Notes

- The site is static HTML/CSS/JS served from GitHub Pages. No build step.
- For local testing, serve with `python3 -m http.server 8000` from the project root, then open `http://localhost:8000`.
- Screenshots go in `artifacts/` (gitignored or commit as needed).
- The nav has 10 items (00–09); on narrow viewports it may wrap. Check responsive behavior by resizing if needed.
