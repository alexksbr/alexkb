---
title: "Article title"
description: "A development-only article used to preview the writing layout before the first real piece is published."
publishDate: 2026-08-27
tags:
  - ai-engineering
  - coding-agents
draft: true
---

This draft exists only to exercise the article template. Drafts are visible locally and excluded from production builds.

## Start with the engineering problem

Open with the concrete system, constraint, failure, or experiment that motivated the piece. Show enough evidence that another engineer can evaluate the claim.

## Make the mechanism visible

Explain what actually happens in the system rather than stopping at an architectural label.

```ts
type AgentRun = {
  objective: string;
  evidence: unknown[];
  outcome: "completed" | "blocked" | "failed";
};
```

> The useful part of an engineering article is the reasoning a reader can inspect and reuse.

## End with what changed

Close with the decision, tradeoff, or operating practice that followed from the work.
