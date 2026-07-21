---
id: continuous-delivery-automation
title: Continuous delivery automation
type: capability
summary: Turn build, test, approval, and deployment practices into repeatable workflows that travel with the software they deliver.
depth: intermediate
audiences:
  - developer
  - platform-engineer
intents:
  - standardize-ci-cd
maturity:
  - adopting
  - scaling
helps_with:
  - Repeatable delivery
  - Faster feedback
  - Consistent controls
enabled_by:
  - GitHub Actions
  - Reusable workflows
  - Environments
  - Runners
relationships:
  - type: prerequisite
    target: accelerate-software-delivery
  - type: adjacent
    target: software-supply-chain-security
  - type: governed-by
    target: enterprise-governance
sources:
  - title: GitHub Actions documentation
    url: https://docs.github.com/en/actions
  - title: Reuse workflows
    url: https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows
reviewed: 2026-07-21
status: draft
---

## Why it matters

Repository-native automation lets teams review delivery logic with application code while platform teams provide reusable building blocks and policy boundaries.

## Useful when

- Teams maintain different implementations of the same delivery process.
- Manual release steps delay feedback or introduce avoidable errors.
- The organization needs consistent checks before deployment.

## Considerations

- Decide who owns shared workflows and how breaking changes are introduced.
- Select runner models based on workload, network, trust, and scale requirements.
- Protect workflow dependencies and deployment credentials.
