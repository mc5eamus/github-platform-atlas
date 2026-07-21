# Content model

The Atlas is a graph of independently useful Markdown cards plus curated tours through those cards.

## Card types

| Type | Question it answers | Example |
|---|---|---|
| `outcome` | What organizational result can we pursue? | Accelerate software delivery |
| `capability` | What can the platform enable? | Continuous delivery automation |
| `pattern` | How do capabilities work together? | Reusable workflow platform |
| `product` | Which GitHub mechanism provides it? | GitHub Actions |
| `concept` | What must the reader understand? | Runner |
| `decision` | Which option should we choose? | Hosted or self-hosted runners |
| `implementation` | How do we put it in place? | Publish a reusable workflow |

## Required card frontmatter

```yaml
id: unique-kebab-case-id
title: Human-readable title
type: outcome
summary: One independently meaningful sentence.
depth: overview
audiences:
  - engineering-leader
intents:
  - standardize-ci-cd
maturity:
  - exploring
helps_with:
  - Predictable delivery
enabled_by:
  - GitHub Actions
relationships:
  - type: deeper
    target: continuous-delivery-automation
sources:
  - title: GitHub Actions documentation
    url: https://docs.github.com/en/actions
reviewed: 2026-07-21
status: draft
```

Required keys are `id`, `title`, `type`, `summary`, `depth`, `audiences`, `intents`, `maturity`, `relationships`, `sources`, `reviewed`, and `status`.

Allowed values:

- `type`: `outcome`, `capability`, `pattern`, `product`, `concept`, `decision`, `implementation`
- `depth`: `overview`, `intermediate`, `deep`
- relationship `type`: `deeper`, `adjacent`, `prerequisite`, `governed-by`, `comparison`
- `status`: `draft`, `reviewed`, `published`, `retired`

## Recommended card body

Use only the sections that add value:

- `## Why it matters`
- `## Business value` or `## Engineering value`
- `## Useful when`
- `## Considerations`
- `## What this unlocks`

Navigation belongs in frontmatter relationships, not duplicated body sections.

## Tour frontmatter

A tour requires `id`, `title`, `type`, `summary`, `audiences`, `intents`, `maturity`, `depth`, `steps`, `content_gaps`, `reviewed`, and `status`.

Each step contains:

```yaml
- card: accelerate-software-delivery
  reason: Establish the outcome before introducing implementation choices.
```

## Identity rules

- IDs are stable public identifiers.
- Filenames should match IDs.
- Rename an ID only with a migration of every relationship and tour reference.
- A tour may reuse any card. It must never clone a card's body.
