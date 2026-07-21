---
id: inner-source-collaboration
title: Inner-source collaboration
type: capability
summary: Apply open-source collaboration practices inside an organization so employees can discover, use, and contribute to shared software.
depth: intermediate
audiences:
  - developer
  - engineering-leader
  - platform-engineer
intents:
  - establish-inner-source
  - improve-developer-onboarding
maturity:
  - adopting
  - scaling
helps_with:
  - Internal discovery
  - Software reuse
  - Cross-team contribution
enabled_by:
  - Internal repositories
  - Repository documentation
  - Pull requests
  - CODEOWNERS
relationships:
  - type: prerequisite
    target: scale-collaboration-and-reuse
  - type: adjacent
    target: cloud-development-environments
  - type: governed-by
    target: enterprise-governance
sources:
  - title: Using innersource in your enterprise
    url: https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/enterprise-best-practices/use-innersource
reviewed: 2026-07-21
status: draft
---

## Why it matters

Repository visibility creates the possibility of reuse, but effective inner source also needs searchable documentation, clear maintainers, and contribution practices that welcome changes from outside the owning team.

## Useful when

- Teams repeatedly create similar services or libraries.
- Expertise is concentrated in a small number of teams.
- Developers struggle to discover approved internal solutions.

## Considerations

- Define support and maintenance expectations for shared components.
- Make contribution guidance visible where developers encounter the code.
- Preserve tighter controls for sensitive repositories.
