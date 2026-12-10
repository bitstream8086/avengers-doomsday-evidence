# Project Doomsday — Investigative Archive

A plot-first, twelve-page static website investigating Marvel Studios' *Avengers: Doomsday*.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Command centre: highest-priority plot leads and current predictions |
| `opening-file.html` | Priority case file: June/August opening leaks, conflicting Spider-Man outcomes and Earth-number mismatch |
| `dossier.html` | Searchable evidence ledger with six evidence classifications |
| `theories.html` | Competing endgame reconstructions and leak-family audits |
| `reconstruction.html` | Predicted narrative with explicit falsifiers |
| `field-report.html` | Intelligence dispatches: leak audits, hidden-cast signals and targeted predictions |
| `sources.html` | Dated source registry with original report lineage |
| `architect.html` | Doom’s motive, grief and Reed/Sue history |
| `multiverse.html` | Advanced Earth-number and collision analysis; no beginner glossary |
| `gathering.html` | Team map focused on strategic roles and faction fault lines |
| `evidence.html` | Trailers, public clips, event-footage reports and visual clues |
| `comics.html` | Comic precedents used as adaptation models, not spoilers |

## Project priorities

1. **Plot predictions and leaks first.** Find relevant Doomsday plot claims, trace their earliest known source, compare versions, separate independent reporting from repeated retellings, and state what would falsify each prediction.
2. **A distinctive Doomsday identity.** Use Latverian iron, deep emerald, restrained gold, ominous red and classified intelligence-file details.
3. **No beginner-level filler.** Do not explain obvious MCU characters, familiar multiverse vocabulary or basic franchise history. Include background only when it changes a plot hypothesis, exposes a contradiction or establishes a source’s provenance.

## Run locally

Open `index.html` in a browser, or serve the repository root with any static HTTP server. No package installation or build step is required.

For example, from the repository directory:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`.

## GitHub Pages

The site is plain static HTML, CSS and JavaScript. To publish it, open **Settings → Pages**, select deployment from the `main` branch and the root folder, then wait for the Pages deployment to finish. The repository includes `.nojekyll`.

The public deployment URL was not verified during this audit; repository commits being present does not by itself prove that Pages is serving the site.

## Interaction and accessibility

- The dossier's search box and classification selector filter evidence entries.
- The multiverse timeline has a working year filter.
- All pages share the same navigation, active-page state, stylesheet and footer.
- Layouts adapt to mobile widths.
- Reduced-motion preferences are respected.
- External links open in a new tab with `rel="noopener noreferrer"`.

## Research cut-off and evidence policy

**Research cut-off: 10 December 2026.** This is a pre-release investigation, not a review or a spoiler report.

Every substantive claim should be classified as one of:

- **Confirmed** — official studio material or directly inspectable released footage.
- **Corroborated** — independently supported by multiple credible sources, without direct official confirmation.
- **Reported** — a recognised outlet's account or an on-record interview.
- **Unverified** — leaks, anonymous posts and claims without authenticated provenance.
- **Inference** — a reasoned conclusion derived from evidence.
- **Speculation** — a plausible possibility beyond what the evidence establishes.

A source may be reliable for one narrow claim and irrelevant to another. A quote from a filmmaker is evidence of what that person said; it is not the same as a scene from the film. A Reddit retrospective is not independent corroboration of the underlying leak. Comic-book parallels provide an interpretive model, not proof of an adaptation.

The archive deliberately does **not** treat Feige's comments about the singular-world setting of *Secret Wars* and looking to the comics as confirmation that *Doomsday* ends with Doom victorious. The ending remains a prediction. Likewise, a preview-reel sequence is not automatically the feature film's first scene.

The ComicBookMovie article “The End of the World” (S43) is classified as a user-submitted editorial. Its creative argument is traced to director interviews, a music-label announcement, released scenes and comic precedents. The editorial's specific predictions are not treated as plot evidence.

## Current audit notes

The current source registry contains **87 uniquely identified records** (S01–S87, with intentional gaps in the numbering). The dossier contains **76 uniquely identified evidence entries** (E-001–E-076, with intentional gaps in the numbering). The registry distinguishes official source material from secondary scene descriptions and records event dates separately from publication dates when known.

The official still gallery uses image assets linked from Disney's current film page. Those stills are credited to Marvel Studios / Disney and are promotional evidence, not plot summaries.

The opening-sequence case file is the first research destination after the command centre. It tracks the June and August prologue leak versions, the conflicting Spider-Man outcomes and the Earth-1127/Earth-96283 discrepancy. The World Index is now an advanced collision analysis rather than a beginner timeline. The 10 December field report remains linked from the command centre and source registry. Its follow-up separates the anonymous 19-page plot claim and the older white-armoured Battleworld rumour from Joe Russo’s on-record statement that many characters remain unrevealed. A further preview cross-check records one narrow match between the 3 December “buzzingmovie” thread and The Direct’s 4 December first-hand Gold Coast footage report: Steve and Peggy’s son James. A hidden-cast board then separates Joe Russo’s “only Victor von Doom” statement from the Hugh Jackman and Tom Holland actor hints, and records Hüller’s confirmed cameo without guessing her role or the Latverian Witches’ identities. The latest provenance audit revisits the July Qewbite/Russian Telegram summary and Anthony Russo’s late finalisation comment; it does not count trailer-era matches as pre-release predictions. A story-structure update adds Anthony Russo’s earlier confirmation that the full cast was not yet announced, Simu Liu’s account of scene-level actor guidance, and Stan/John-Kamen’s description of the New Avengers’ unresolved team dynamics at the start.

All site pages load `assets/site.css` and `assets/site.js`. The shared visual system now uses a darker Latverian palette, emerald light, metallic gold and restrained red warning accents. The unused root-level `styles.css` has been removed to avoid maintaining a stale duplicate stylesheet.

The former `avengers-doomsday-investigation.html` address redirects visitors to `index.html`.

## Attribution

Unofficial fan research. Official promotional imagery remains the property of Marvel Studios / Disney. This project is not affiliated with Marvel Studios, Disney or Marvel Comics.
