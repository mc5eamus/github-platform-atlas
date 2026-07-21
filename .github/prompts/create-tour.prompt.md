---
agent: agent
description: Compose a role- or intent-based tour from existing cards
---

Create a `${input:tourType:role or intent}` tour for `${input:target:Role or intent}` at `${input:depth:overview, intermediate, or deep}` depth.

Read `docs/content-model.md`, then inspect all existing cards. Reuse card IDs; do not duplicate their content. Build a coherent sequence in which every step answers why it follows the previous one.

If a required card is missing, add it to `content_gaps` rather than inventing a placeholder ID.

Save the tour under the matching `content/tours/` directory and run `npm run validate`.
