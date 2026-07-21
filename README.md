# GitHub Platform Atlas

GitHub Platform Atlas is a content-first project for explaining GitHub as a coherent platform. Readers can start with business outcomes, move laterally to adjacent capabilities, or drill down into patterns, products, decisions, and implementation guidance.

The source of truth is Markdown. A small build script validates and embeds that content into a self-contained browser application.

## Start here

1. Install dependencies with `npm install`.
2. Validate the content with `npm run validate`.
3. Build the standalone app with `npm run build`.
4. Open `dist/index.html` directly in a browser.

During authoring, use the prompt files in `.github/prompts` or ask Copilot to apply one of the skills in `.github/skills`.

## Repository map

```text
.github/
  copilot-instructions.md       Repository-wide Copilot guidance
  instructions/                 Path-specific authoring and app guidance
  prompts/                      Reusable slash-command workflows
  agents/                       Specialized Copilot personas
  skills/                       Reusable content workflows and references
content/
  topics/business/              High-level business outcome cards
  topics/capabilities/          Deeper platform capability cards
  tours/intents/                Intent-led paths through existing cards
  tours/roles/                  Role-led paths through existing cards
  templates/                    Copyable Markdown starting points
docs/                           Architecture, editorial, and sourcing policy
src/                            Browser app template
scripts/                        Validation and build scripts
dist/                           Generated standalone application
```

## Core principles

- Organize the upper layer around outcomes, not product names.
- Author each idea once and connect it to many tours.
- Keep cards independently useful and easy to consume in two to five minutes.
- Label relationships so readers know whether they are moving deeper, sideways, to a prerequisite, or to a comparison.
- Treat GitHub documentation as the authority for facts; treat this repository as the authority for synthesis and navigation.
- Keep volatile claims traceable through sources and review dates.

## Content workflow

1. Research an outcome, capability, pattern, decision, or implementation topic.
2. Create one card from `content/templates/card-template.md`.
3. Add explicit relationships to existing card IDs.
4. Add the card ID to one or more tour files where it improves the journey.
5. Run `npm run check` before committing.

See [the content model](docs/content-model.md) and [editorial guide](docs/editorial-guide.md) for the full contract.
