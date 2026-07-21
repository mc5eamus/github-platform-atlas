---
id: ai-assisted-development
title: AI-assisted development
type: capability
summary: Apply contextual AI assistance across understanding, implementation, testing, review, and other software-development tasks.
depth: intermediate
audiences:
  - developer
  - engineering-leader
  - platform-engineer
intents:
  - adopt-ai-assisted-development
  - improve-developer-experience
maturity:
  - exploring
  - adopting
helps_with:
  - Code understanding
  - Implementation assistance
  - Review and testing support
enabled_by:
  - GitHub Copilot
  - Copilot Chat
  - Copilot coding agent
  - Custom instructions and skills
relationships:
  - type: prerequisite
    target: increase-developer-productivity-with-ai
  - type: adjacent
    target: continuous-delivery-automation
  - type: governed-by
    target: enterprise-governance
sources:
  - title: What is GitHub Copilot?
    url: https://docs.github.com/en/copilot/get-started/what-is-github-copilot
  - title: About agent skills
    url: https://docs.github.com/en/copilot/concepts/agents/about-agent-skills
reviewed: 2026-07-21
status: draft
---

## Why it matters

Developers spend significant time navigating code, learning unfamiliar systems, writing routine changes, and moving feedback through review. Contextual assistance can reduce that friction when it is integrated into established engineering practices.

## Useful when

- Developers need to understand unfamiliar repositories or languages.
- Teams want assistance with implementation, tests, documentation, or review.
- Repeated tasks benefit from repository instructions, prompts, or reusable skills.

## Considerations

- Measure impact through engineering outcomes as well as feature usage.
- Keep human review proportionate to the risk of the change.
- Give Copilot concise, maintained repository context rather than task-specific clutter.
