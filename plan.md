# Plan: Alkiory Skills Landing Page

## Scope

Build a responsive, docs-first home in Astro 7.5 for Alkiory's authored skills. Show the public Custom Design Lab skill with real setup and usage; distinguish the eight local-only skills; link alkiory.com. Use the Caveman docs as an information-architecture reference, not a template.

## Runtime and architecture

| Axis | Finding | Decision |
| --- | --- | --- |
| Team size | Individual creator / small audience-facing site | One Astro project; no service boundaries |
| Transactional coupling | None | Static rendering |
| Domain stability | One published skill plus eight local workflows | Local typed catalog data, verified public repository links |
| Execution profile | Read-heavy documentation and quickstart | Astro static output, minimal client JavaScript |
| Operational budget | No hosting target supplied | Keep output host-agnostic and static |

Module map: `src/data/skills.ts` provides verified catalog metadata to Astro pages; `src/pages/index.astro` renders the docs home; `src/styles/global.css` owns tokens, responsive layout, and interactive states. No cross-module persistence or backend.

## Specs

1. Use Astro 7.5.0. Show Alkiory as creator and make the page serve developers, programmers, and agents.
2. Present Custom Design Lab as the public skill, with its documented version, MIT license, repository, quick install command, and real usage prompts.
3. Present the other eight authored skills as local-only; do not imply they are published or installable.
4. Use docs-first navigation and code/use examples, informed by the Caveman docs reference but not copied from it.
5. Link `https://alkiory.com` in the footer; do not fabricate testimonials or adoption data.
6. Support responsive reading, keyboard interaction, reduced motion, and accessible search.

## Tasks

- [x] T1 — Implement Astro shell, public skill quickstart/use examples, local skill reference, and docs navigation. `pnpm test` and `pnpm run build` pass; generated static HTML inspected.
- [x] T2 — Responsive and accessibility behavior implemented; `impeccable detect` ran once and its font warning was fixed. Browser screenshot verification was unavailable because no supported browser is installed.

## Mandatory contracts

- **Rendering budget:** static HTML; no hydration by default; only the catalog's lightweight search/filter behavior may run in-browser. Reserve layout space for content and avoid external blocking assets.
- **Cascade:** declare `@layer reset, tokens, base, layout, components, utilities;` and keep authored CSS inside these layers.
- **Offline/state:** no persistence or network-backed state; the catalog remains usable without client JavaScript, and browse enhancement degrades to the full catalog.

## Verification

- Confirm exactly the documented catalog entries and truthful descriptions.
- Run `pnpm run build` and inspect generated output.
- Run the responsive/design checks available in the environment.

## FACTS gate

| Phase | Feasibility | Atomicity | Clarity | Testability | Size | Mean |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Build and verify | 4 | 4 | 4 | 4 | 4 | 4.00 |

## Log

### L1 — Original request

> lets build a landing with Astro 7.5 to present my Skills (the skills I made) the website should be focus on developers, programmers and agents so use the Skills registered in my the route \\\\wsl.localhost\\Ubuntu\\home\\alkiory-dev\\.agents an example (but not should be equal to this one) is [https://www.aihero.dev/skills](https://www.aihero.dev/skills) other example should be [https://www.tasteskill.dev/](https://www.tasteskill.dev/)

### L2 — User correction

> I preferr something like this [https://docs.caveman.so/](https://docs.caveman.so/) and I dont see the published skill [https://github.com/alkiory/custom-design-lab](https://github.com/alkiory/custom-design-lab) here is the readme [https://github.com/alkiory/custom-design-lab/blob/main/README.md) change the current landing design I want to show real code and how to use them, connect with agents, quick setup, etc. In the footer or whatever add the alkiory.com

Verified update: public skill is Custom Design Lab v0.2.0, MIT; README documents `npx skills add alkiory/custom-design-lab` and real sample prompts. Local workspace has eight other authored `alky-*` skills. Reopened T1; replaced the persuasive darkroom concept with docs-first information architecture. The approved npm access downloaded Astro 7.5.0; npm's Arborist failed while linking the pnpm-shaped tree, but `pnpm install --frozen-lockfile --offline` verified the lock and `astro build` succeeded.


Final verification: `pnpm test` (2 passing test files) and `pnpm run build` (one static `/index.html` route) both pass. Public install command, sample prompts, local-only labels, and footer link are present in generated HTML. Browser screenshot check unavailable (no supported browser installed); no screenshot result is claimed.
The workspace is not a Git repository; no commit or Git status is available. The project is configured for pnpm 11.13.1 because the frozen lockfile installs Astro 7.5.0 successfully offline.

### L3 — Dark theme correction

> make it dark, change the color palete to make it focus on programers, developers nad agents. No need whites we need darks

Changed the surface to a dark blue-charcoal palette with readable light text and a terminal-green accent. Kept the docs structure, content, and skill-status semantics unchanged. `pnpm test` and the static Astro build pass. The one Impeccable detector run reported font-size/radius and monospace documentation advisories; no palette warning was reported. A browser screenshot remains unavailable because the environment has no supported browser.

### L4 — Purple accent and future catalog growth

> perfecto, just update the facion, I like it, just change the green color for purple and same for he favicon. then let the space for future skills so we do not have to format or refactor nonothing else.

Swapped accent/focus/status hues to violet, updated the favicon mark and dark background, and kept the skills index data-driven. Relaxed the catalog count test so new entries do not require changing a hard-coded total.

### L5 — Match favicon to the navbar mark

> last change, change "A" fot he favicon if does not exist generate the same icon for this navbar, then commit with [https://www.conventionalcommits.org/en/v1.0.0/](https://www.conventionalcommits.org/en/v1.0.0/) and finaly push

Replaced the geometric favicon mark with the navbar's violet rounded-square `A.` mark. The whole uncommitted site is the single initial feature commit; remote push remains pending explicit destination and credential/session authorization.

### L6 — Use the supplied mark in the navbar

> bro, I mean to change the "A" for the image I attached

Reused `/favicon.svg` for the navbar brand image so the supplied geometric mark replaces the text `A.` and stays consistent with the browser icon.

### L7 — Add project README

> bro, add the README.md we miss that important file

Added project setup, catalog semantics, future-skill contribution steps, project structure, testing/build, and static deployment notes. Verified each command against `package.json` and ran tests/build successfully.

### L8 — Increase small text sizes

> found a problem, the font size is bery small like xs make it dificult to read. I see you used 11px and 12.48px that is very small

Verified the stylesheet had 0.7rem (11.2px), 0.78rem (12.48px), and several smaller labels. Raised body copy to 16px, supporting copy to at least 14px, secondary text to at least 13px, and added a regression check for the minimum.
