## Project Rule: Answer From The Knowledge Graph Only (NO GUESSING)

This project has a prebuilt knowledge graph at `graphify-out/graph.json` (837 nodes · 1409 edges · 87 communities) covering every code, doc and planning file.

Every answer to a question about this codebase MUST come from the graph — not from guesswork, and not from manual file browsing:

1. **Query the graph first.** For any codebase question, run graphify before anything else: `graphify query "<question>"`, `graphify path "<A>" "<B>"`, `graphify explain "<concept>"`, or `graphify section "<heading>"`. Base the answer on its output.
2. **No guessing.** Never invent files, symbols, functions, or relationships that the graph does not contain. If the graph has no answer, say "the graph does not cover this" instead of speculating.
3. **No file browsing.** Do not open or search source files to answer a codebase question. Answers under a Markdown heading come from `graphify section`. Read a raw file only to quote an exact line the graph already located — never to search or explore.
4. **Grep/Glob are a last resort, not the first step.** The graph replaces codebase search. Use text search only when the graph genuinely lacks the answer, and state that you are doing so.
5. **Cite the graph.** Name the node(s) and `source_location` behind every claim.
6. **Keep the graph fresh.** After code changes, run `graphify update .` (AST-only, no API cost) so the graph stays the source of truth.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- Dirty graphify-out/ files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip graphify if the task is about stale or incorrect graph output, or the user explicitly says not to use it.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
