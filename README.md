# Alkiory Skills

A documentation-first Astro site for discovering Alkiory's skills, seeing how to use them with coding agents, and getting the public skill into a project.

## Quick start

Requirements: Node.js `>=22.23.4` and pnpm `11.13.1`.

```sh
pnpm install
pnpm dev
```

Open the local URL printed by Astro. To run the checks and build the static site:

```sh
pnpm test
pnpm build
pnpm preview
```

The production site is written to `dist/`.

## Skills in this catalog

The catalog features **Custom Design Lab**, the public skill. Its documented install command is:

```sh
npx skills add alkiory/custom-design-lab
```

The site also lists Alkiory's other authored skills as **local only**. Their presence in this catalog does not mean they are published or installable from the Custom Design Lab repository.

## Add a skill

Add a `Skill` entry to `src/data/skills.ts`. The page, sidebar index, and local-skill search are rendered from this catalog, so adding an entry does not require editing the page layout.

- Use `surface: "local"` for a workspace-only skill.
- Use `surface: "public"` only when the skill has a public source. Include its verified version, license, repository URL, install command, and usage examples where available.
- Keep `slug` values unique. The catalog test checks uniqueness and required fields.

## Project structure

```text
src/
  data/skills.ts       Skill metadata and examples
  layouts/             Shared page shell and document metadata
  pages/index.astro    Documentation home and catalog rendering
  styles/global.css    Theme tokens, layout, responsive and interaction styles
public/favicon.svg     Shared favicon and navbar mark
test/                  Catalog and rendered-page tests
DESIGN.md              Visual design tokens and usage guidance
```

## Tests and build

```sh
pnpm test
pnpm build
```

The tests cover catalog integrity, public skill setup and examples, publication labels, the shared navbar/favicon mark, and the dark violet palette. The build outputs static HTML for the root page.

## Deployment

Deploy the contents of `dist/` to a static hosting provider. No provider-specific deployment configuration is included.

## Contributing

Keep public and local-only skill status accurate. Verify new metadata and example prompts against their source, then run `pnpm test` and `pnpm build` before submitting changes.
