# GitHub Platform Atlas instructions

This repository creates an interconnected, progressively disclosed map of the GitHub platform. Markdown is the content source; `dist/index.html` is generated.

## Content model

- Cards represent `outcome`, `capability`, `pattern`, `product`, `concept`, `decision`, or `implementation` topics.
- Tours are ordered routes through existing card IDs. Never duplicate card prose inside a tour.
- A card must help readers answer: What is it? Why should I care? Where can I go next?
- High-level cards lead with business outcomes. Mention products only as enabling mechanisms.
- Relationships must use one of: `deeper`, `adjacent`, `prerequisite`, `governed-by`, `comparison`.

## Authoring rules

- Write for scanning: short paragraphs, concrete headings, and three to five bullets per section.
- Separate durable concepts from volatile facts.
- Do not state pricing, limits, licensing, availability, or roadmap status without a current authoritative source.
- Prefer GitHub Docs and other first-party GitHub sources. Record every source in frontmatter.
- Use ISO dates for `reviewed` and set new material to `draft` until reviewed.
- Use lowercase kebab-case IDs and filenames. Do not change an existing ID casually because tours and links depend on it.
- Link related topics by ID, not filename.

## Application rules

- The built result must be a single HTML file that opens directly without a server.
- Do not fetch Markdown at runtime. Embed parsed content during the build.
- Keep the interface accessible, keyboard-friendly, responsive, and progressively disclosed.
- Render source Markdown safely; do not allow arbitrary scripts from content.

## Required checks

Run `npm run check` after modifying content, scripts, or the app template. Do not hand-edit `dist/index.html`.
