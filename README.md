# Doomsday: The Leak Issue

An unofficial, non-commercial research archive for Marvel Studios' *Avengers: Doomsday* (18 December 2026).

The site is built around the film's leaked plot, not its marketing. It skips the material a casual reader already knows and starts at the deep end: the four competing outlines, the specific deaths, the ending, the comics patterns, and the parts of the marketing that quietly confirm the leak. Every substantive claim is dated, graded and linked.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Cover dossier: the film in one breath, confirmed marketing, six deep cuts, the death board, the ending and a comparison of the four leak versions |
| `leak.html` | The full plot, chapter by chapter — cold open to both post-credits scenes — with the contradictions left visible |
| `opening-audit.html` | Opening-sequence source lineage: first reports, copied/expanded versions, Earth-number conflicts and falsifiable predictions |
| `court-audit.html` | Latverian court mystery: Boris, the masked magician, the Doom Guard, conflicting removal reports and the Strange identity test |
| `predictions.html` | Twelve confidence-graded calls, the death pool, three possible endings, six wildcards and the falsifiers |
| `evidence.html` | Dated timeline of confirmations, official image gallery, on-record quotes, release and runtime facts |
| `dispatch.html` | Release-week intelligence: Magneto before a dying Earth, the “stolen lives” child edit, the unverified 19-page document, hidden cast and the late prediction board |
| `connections.html` | The indirect evidence: Tom Holland’s set slip, the Brand New Day post-credits corridor, official LEGO rosters, Hot Toys and Funko |
| `sources.html` | All 93 source records, grouped as official, reporting, leaks and comics context, with a methodology note |

`avengers-doomsday-investigation.html` is a legacy redirect to `index.html`.

## Editorial priorities

The site must preserve this order:

1. **Predictions and leaks first.** Search for substantive Doomsday plot information, trace the earliest public source, compare competing versions, identify whether reports are independent, and make each prediction testable.
2. **Doomsday visual identity second.** Keep the distinctive cinematic Latverian design: near-black, acid green, bone, tarnished gold, restrained warning red and the existing display/type system.
3. **No beginner-level filler.** Do not explain basic MCU lore, obvious character identities, standard multiverse terminology or familiar franchise history. Include background only when it changes a plot theory, resolves a contradiction or establishes a source’s provenance.

## Editorial priorities

The site must preserve this order:

1. **Predictions and leaks first.** Search for substantive Doomsday plot information, trace the earliest public source, compare competing versions, identify whether reports are independent, and make each prediction testable.
2. **Doomsday visual identity second.** Keep the distinctive cinematic Latverian design: near-black, acid green, bone, tarnished gold, restrained warning red and the existing display/type system.
3. **No beginner-level filler.** Do not explain basic MCU lore, obvious character identities, standard multiverse terminology or familiar franchise history. Include background only when it changes a plot theory, resolves a contradiction or establishes a source’s provenance.

## Run locally

No build step, no dependencies. Open `index.html`, or serve the repository root:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Design

- Custom design system in `assets/css/doom.css`: near-black, acid green, bone, tarnished gold; Anton display, Bodoni Moda italics, Inter Tight body and Space Mono labels.
- Six official Marvel Studios images in `assets/img/`. No generated artwork.
- Sticky header, scroll progress, countdown to release, ticker marquees, scroll reveals, responsive navigation and a click-to-reveal redaction gate.
- Motion is disabled under `prefers-reduced-motion`.

## Evidence policy

Claims are labelled:

- **Confirmed** — seen or heard in released footage, or stated by Marvel.
- **Reported** — a named outlet with a track record, or an on-record interview.
- **Leak** — an outline or viral thread. Unverified, even when corroborated later.
- **Contested** — the drafts disagree.
- **Theory** — the archive's own reading, clearly marked.

A repost is not a second source. An outlet summarising the same anonymous thread does not corroborate it. A comics precedent is not a film scene. The February 2026 outline is treated as the foundational leak because named people validated it, not because it is official.

Research cut-off: **10 December 2026**.

## Browser verification

`.agents/skills/agent-browser/SKILL.md` documents the `agent-browser` CLI (Firefox engine) used to check the layout at desktop and mobile widths and to capture screenshots.

## Attribution

Unofficial fan research. Not affiliated with Marvel Studios, Disney or Marvel Comics. Official promotional imagery © Marvel Studios / Disney, reproduced for commentary and criticism. Leaked plot details remain unverified until the film is released.
