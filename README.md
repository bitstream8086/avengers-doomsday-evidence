# Project Doomsday — Investigative Archive

A source-led, eleven-page static website investigating Marvel Studios' *Avengers: Doomsday*.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Command centre: key discoveries, central questions and the leading hypothesis |
| `dossier.html` | Searchable evidence ledger with six evidence classifications |
| `architect.html` | Victor von Doom, his motive and the Reed/Sue relationships |
| `multiverse.html` | MCU continuity, universe map and chronology |
| `gathering.html` | Character affiliations and characters identified through tie-in scenes |
| `evidence.html` | Trailers, public clips, event footage reports and official still gallery |
| `comics.html` | Comic-book precedents, including the 2015 *Secret Wars* event and S43 reading map |
| `theories.html` | Competing reconstructions, leak audit and claim-by-claim audit of “The End of the World” |
| `reconstruction.html` | A predicted narrative with explicit uncertainty |
| `sources.html` | Dated, classified source registry |
| `field-report.html` | 10 December intelligence dispatch: Magneto, the threatened Earth, “stolen lives” and testable predictions |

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

The current source registry contains **79 uniquely identified records** (S01–S79, with intentional gaps in the numbering). The dossier contains **69 uniquely identified evidence entries** (E-001–E-069, with intentional gaps in the numbering). The registry distinguishes official source material from secondary scene descriptions and records event dates separately from publication dates when known.

The official still gallery uses image assets linked from Disney's current film page. Those stills are credited to Marvel Studios / Disney and are promotional evidence, not plot summaries.

The 10 December field report is linked from the command centre and source registry. Its follow-up separates the anonymous 19-page plot claim and the older white-armoured Battleworld rumour from Joe Russo’s on-record statement that many characters remain unrevealed. A further preview cross-check records one narrow match between the 3 December “buzzingmovie” thread and The Direct’s 4 December first-hand Gold Coast footage report: Steve and Peggy’s son James. A hidden-cast board then separates Joe Russo’s “only Victor von Doom” statement from the Hugh Jackman and Tom Holland actor hints, and records Hüller’s confirmed cameo without guessing her role or the Latverian Witches’ identities. The latest provenance audit revisits the July Qewbite/Russian Telegram summary and Anthony Russo’s late finalisation comment; it does not count trailer-era matches as pre-release predictions. A story-structure update adds Anthony Russo’s earlier confirmation that the full cast was not yet announced, Simu Liu’s account of scene-level actor guidance, and Stan/John-Kamen’s description of the New Avengers’ unresolved team dynamics at the start.

All site pages load `assets/site.css` and `assets/site.js`. The unused root-level `styles.css` has been removed to avoid maintaining a stale duplicate stylesheet.

The former `avengers-doomsday-investigation.html` address redirects visitors to `index.html`.

## Attribution

Unofficial fan research. Official promotional imagery remains the property of Marvel Studios / Disney. This project is not affiliated with Marvel Studios, Disney or Marvel Comics.
