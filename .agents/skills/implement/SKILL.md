---
name: implement
description: "Implement a piece of work based on a spec or set of tickets."
disable-model-invocation: true
---

Follow the [implementation workflow](../../../docs/agents/implementation.md). Start only after the owner separately requests implementation with the GitHub issue number. Read the issue, state its title and create a branch from `main`.

Call the Skill tool with "tdd" where possible, at pre-agreed seams.

Run typechecking regularly, single test files regularly, and the full test suite once at the end.

Commit the changes with the issue number before running `code-review`. Follow the workflow through review, fixes and one PR for the ticket. Hand it to the owner for merging.
