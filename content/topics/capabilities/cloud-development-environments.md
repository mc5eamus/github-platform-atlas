---
id: cloud-development-environments
title: Cloud development environments
type: capability
summary: Give developers secure, reproducible environments that are ready to use without lengthy local setup.
depth: intermediate
audiences:
  - developer
  - platform-engineer
intents:
  - improve-developer-onboarding
  - standardize-development-environments
maturity:
  - exploring
  - adopting
helps_with:
  - Faster onboarding
  - Environment consistency
  - Remote development
enabled_by:
  - GitHub Codespaces
  - Development containers
  - Repository configuration
relationships:
  - type: prerequisite
    target: scale-collaboration-and-reuse
  - type: adjacent
    target: ai-assisted-development
  - type: governed-by
    target: enterprise-governance
sources:
  - title: GitHub Codespaces documentation
    url: https://docs.github.com/en/codespaces
  - title: Introduction to dev containers
    url: https://docs.github.com/en/codespaces/setting-up-your-project-for-codespaces/introduction-to-dev-containers
reviewed: 2026-07-21
status: draft
---

## Why it matters

Repository-controlled environments reduce local configuration drift and shorten the path from gaining repository access to making a productive contribution.

## Useful when

- Development toolchains are complex or frequently changing.
- Developers regularly join or switch projects.
- Platform teams want a reusable development baseline.

## Considerations

- Validate access to private corporate resources and development dependencies.
- Establish machine sizing, lifecycle, and cost controls.
- Define how secrets and user identity enter the environment.
