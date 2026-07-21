---
id: enterprise-governance
title: Enterprise governance
type: capability
summary: Manage identity, policies, administrative responsibility, and auditability consistently across GitHub organizations and repositories.
depth: intermediate
audiences:
  - platform-engineer
  - security-leader
  - engineering-leader
intents:
  - govern-github-enterprise
  - meet-compliance-requirements
maturity:
  - adopting
  - scaling
helps_with:
  - Policy consistency
  - Identity lifecycle management
  - Delegated administration
  - Audit evidence
enabled_by:
  - Enterprise accounts
  - Organizations and teams
  - Enterprise roles and policies
  - Audit logs
relationships:
  - type: prerequisite
    target: govern-developer-platform-at-scale
  - type: adjacent
    target: software-supply-chain-security
  - type: adjacent
    target: inner-source-collaboration
sources:
  - title: Enterprise fundamentals
    url: https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/enterprise-fundamentals
  - title: Setting policies for your enterprise
    url: https://docs.github.com/en/enterprise-cloud@latest/admin/enforcing-policies
reviewed: 2026-07-21
status: draft
---

## Why it matters

Governance establishes shared boundaries and decision rights across a platform used by many autonomous teams. It combines technical controls with ownership and operating practices.

## Useful when

- Multiple organizations need consistent identity and security controls.
- Administrative responsibility must be delegated without excessive privilege.
- Internal or external assurance depends on traceable platform activity.

## Considerations

- Decide which controls must be centralized and which can remain local.
- Align organization structure with ownership without creating unnecessary silos.
- Stream or retain audit data according to the organization's evidence needs.
