---
id: A-018
date: 2027-01-01
author: Moha
tool: Codex
mode: agentic
area: code
task: Fix clipped Bookings and Profile labels at 200% without repeating the device audit.
prompt_or_link: See prompt summary below
verification: TODO (Moha)
decision: TODO (Moha)
related_pr:
---

# A-018 — large text tab labels

## Prompt

Fix clipped Bookings and Profile labels at 200% without repeating the device audit.

## Output summary

Increased tab height with font scale and safe-area inset. At enlarged sizes, retained mixed case and removed tracking. Single-line labels can shrink to fit their tab. Added TabLabel regression tests.

## AI verification

Two new Jest cases passed for Bookings and Profile. They check text configuration, not native rendering. The new layout has not been visually verified at 200%.

## Evaluation

TODO (Moha)

## Alternatives considered without AI

TODO (Moha)
