---
name: author-platform-card
description: Create or revise GitHub Platform Atlas cards from research while preserving the content schema, outcome-oriented language, source traceability, and graph relationships. Use for outcome, capability, pattern, product, concept, decision, and implementation cards.
---

# Author a platform card

## Workflow

1. Read `docs/content-model.md` and the nearest existing cards.
2. Search titles, summaries, aliases, and enabled capabilities for overlap.
3. Classify the topic at one level: outcome, capability, pattern, product, concept, decision, or implementation.
4. Draft from `content/templates/card-template.md`.
5. Lead with user value; move product mechanics lower.
6. Add relationships to existing IDs using the controlled relationship vocabulary.
7. Add authoritative sources and an ISO review date.
8. Run `npm run validate`.

## Quality bar

- The summary works without the title.
- The first screen answers what, why, and next.
- The card does not duplicate a tour or another card.
- Volatile claims are qualified and sourced.
- Relationship targets exist and the direction is meaningful.

Read [card-review-checklist.md](references/card-review-checklist.md) before finalizing a new outcome or decision card.
