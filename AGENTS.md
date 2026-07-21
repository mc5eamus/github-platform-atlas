# Agent instructions

This repository builds a GitHub platform discovery experience from Markdown.

## Priorities

1. Preserve the separation between source content and presentation.
2. Prefer small edits to existing cards over duplicating content.
3. Use stable card IDs for all relationships and tours.
4. Do not invent product availability, licensing, limits, pricing, or roadmap statements.
5. Cite authoritative sources and record a review date for factual claims.

## Validation

- Run `npm run validate` after changing anything under `content/`.
- Run `npm run build` after changing `src/`, `scripts/`, or content rendering.
- Run `npm run check` before considering work complete.
- The output must remain a single `dist/index.html` file with no runtime network dependency.

## Editing boundaries

- `content/` contains editorial source material.
- `src/` and `scripts/` contain app and build logic.
- `dist/` is generated; do not hand-edit it.
- Use the nearest instructions under `.github/instructions/` for path-specific rules.
