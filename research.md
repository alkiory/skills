# Research: Alkiory skills landing page

## Request and scope

Build a developer- and agent-focused landing page that presents skills authored by Alkiory, using Astro 7.5. The user cited AI Hero Skills and Taste Skill as inspiration, while explicitly asking for a distinct site.

## Verified workspace facts

- Workspace: `/home/alkiory-dev/projects/alkiorySkills`.
- The workspace is not currently a Git repository and contains no Astro application or existing product/design docs.
- The registered author skills are in `/home/alkiory-dev/.agents/skills/*/SKILL.md`; 11 skill folders were found. Their frontmatter includes names and descriptions that can ground catalog content.
- Current folder is named `alkiorySkills`; user confirmed public creator attribution should be `Alkiory`.
- Astro 7.5 is a released version (Astro release post, 2026-12-10): https://astro.build/blog/astro-750/.
- AI Hero organizes its skills by workflow moments and provides install-oriented discovery; Taste Skill foregrounds the agent workflow and visual QA examples. These are reference patterns only, not a layout to copy: https://www.aihero.dev/skills and https://www.tasteskill.dev/.

## Product framing

- Primary audience: developers, programmers, and coding agents.
- Purpose: make Alkiory's authored skills easy to understand and discover.
- Confirmed constraint: use Astro 7.5 and do not reproduce the cited sites.
- Content truth: use actual skill names/descriptions from the registered skill folders; do not invent adoption metrics, testimonials, pricing, or unsupported compatibility claims.
- Still open: exact public install/distribution path and whether full skill files can be linked/downloaded. Avoid promising installation until a real public source is supplied.

## Technical direction to validate in Plan

- Static-first Astro page with a local catalog of verified skill metadata; no client framework required for a read-heavy landing page.
- Minimal client JavaScript; only add lightweight filtering/search if the catalog size warrants it.
- Preserve source skill files; this workspace can read them but should not mutate the external `.agents` directory.
- Test runner and package-manager availability are not yet established; inspect before implementation.

## FAR self-assessment

| Dimension | Score | Evidence |
| --- | ---: | --- |
| Factual | 4/5 | Workspace and skill inventory checked; reference pages and Astro 7.5 release verified. Distribution path remains unknown. |
| Actionable | 4/5 | Audience, content source, framework, and non-copy constraint are clear. |
| Relevant | 5/5 | Findings are directly scoped to the landing page. |

## Research gate

Confirm this product framing before entering Plan. No production code has been written.

## User correction and verified public skill

The user asked for a documentation-first experience inspired by `https://docs.caveman.so/`, with practical code/use examples, agent connection, quick setup, and `alkiory.com` in the footer. They identified the public skill `https://github.com/alkiory/custom-design-lab` and its README.

Verified from the public README and root `SKILL.md` (GitHub default branch, fetched 2026-12-25):

- Public skill: **Custom Design Lab**, version `0.2.0`, MIT license.
- Install command: `npx skills add alkiory/custom-design-lab`.
- It follows the portable Agent Skills format; the README says no agent-specific runtime or `skills.sh.json` manifest is required.
- Three real use prompts are provided: review onboarding without editing; adjust a specific card spacing while preserving style; compare component tokens with the interface.
- The skill's safety contract says inspection/proposals do not authorize edits; only an explicit user request or approval does.
- The local `/home/alkiory-dev/.agents/skills/alky-*` directory contains eight authored skills, but does not contain `custom-design-lab`; the original catalog missed it because it only read local folders.
- The README says remote installation has not been tested end to end. Present the documented command, but do not claim verified installation.

The visual brief changed from a persuasive, darkroom-inspired catalog to a documentation-first surface. A docs-style navigation/reading shell is now required; the earlier darkroom composition is superseded.
