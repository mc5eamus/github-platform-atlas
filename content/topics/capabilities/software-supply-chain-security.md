---
id: software-supply-chain-security
title: Software supply-chain security
type: capability
summary: Protect the identities, code, dependencies, workflows, and artifacts involved in producing and distributing software.
depth: intermediate
audiences:
  - security-leader
  - platform-engineer
  - developer
intents:
  - secure-software-supply-chain
maturity:
  - adopting
  - scaling
helps_with:
  - Vulnerability detection
  - Secret protection
  - Dependency visibility
  - Build integrity
enabled_by:
  - Code scanning
  - Secret scanning and push protection
  - Dependency graph and Dependabot
  - Artifact attestations
relationships:
  - type: prerequisite
    target: reduce-software-supply-chain-risk
  - type: adjacent
    target: continuous-delivery-automation
  - type: governed-by
    target: enterprise-governance
sources:
  - title: Supply chain security
    url: https://docs.github.com/en/code-security/concepts/supply-chain-security
  - title: Best practices for securing your build system
    url: https://docs.github.com/en/code-security/tutorials/implement-supply-chain-best-practices/securing-builds
reviewed: 2026-07-21
status: draft
---

## Why it matters

Attackers can target any trusted part of the path from contributor account to released artifact. A complete approach therefore covers more than source scanning.

## Useful when

- The organization consumes open-source dependencies at scale.
- Credentials or tokens can enter repositories and build logs.
- Builds and artifacts require stronger provenance and integrity evidence.

## Considerations

- Assign remediation ownership before creating alert volume.
- Secure actions and build identities as third-party dependencies.
- Connect risk prioritization to application and business context.
