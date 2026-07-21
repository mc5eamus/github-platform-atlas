---
name: compose-guided-tour
description: Create or revise role-, intent-, or maturity-based tours through existing GitHub Platform Atlas cards. Use when sequencing cards into a coherent journey without duplicating their content.
---

# Compose a guided tour

## Workflow

1. Read `docs/content-model.md` and the tour template.
2. Define the audience, intent, maturity, depth, and expected outcome.
3. Search existing cards and select the smallest coherent route.
4. Order steps from orientation through choices to action or measurement.
5. Explain the transition in each step's `reason` field.
6. Record missing material in `content_gaps`; never invent unresolved IDs.
7. Run `npm run validate`.

## Heuristics

- Prefer four to eight steps.
- Avoid consecutive cards that repeat the same level and message.
- Do not jump from an outcome directly to configuration without a capability, pattern, or decision bridge.
- A tour points to cards; it does not restate them.
- The same card may appear in many tours.

Read [tour-shapes.md](references/tour-shapes.md) when choosing a sequence.
