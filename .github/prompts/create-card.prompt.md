---
agent: agent
description: Create a validated platform card from research and existing content
---

Create a `${input:type:outcome, capability, pattern, product, concept, decision, or implementation}` card about `${input:topic:Topic}` for `${input:audience:Primary audience}`.

Before writing:

1. Read `docs/content-model.md` and `docs/editorial-guide.md`.
2. Search existing cards for duplication and reusable relationships.
3. Use `content/templates/card-template.md` as the structural contract.

Write the new card in the correct `content/topics/` directory. Lead with value, keep it independently consumable, add explicit relationships by ID, and cite authoritative sources for factual claims.

Run `npm run validate`. Report the new card, its key relationships, and any unresolved editorial questions.
