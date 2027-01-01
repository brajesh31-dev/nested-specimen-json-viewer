# Nested Specimen JSON Viewer

An original fictional visual collection and working local JSON inspection desk. Open nested branches, inspect type receipts and use a literal JSON Pointer to identify a decoded node.

![Original nested cabinet illustration](site/art/cover.svg)

## Interaction

Edit the source or choose a fictional specimen; Apply commits it, Undo restores the prior applied source (20 revisions maximum), Reset returns Cabinet. Native disclosure elements expand and collapse each actual decoded container. The root begins open. A pointer button copies its path into the local lookup control, and Find or Enter displays the corresponding typed receipt. Empty pointer identifies root.

| Input | Result |
| --- | --- |
| /plate/count | number · 3 |
| /a~1b/~0edge | null in Paths |
| //0 | string literal in an empty-name object |
| /tiles/01 | no matching canonical array index |
| Invalid JSON | no tree, explicit error |

## Architecture

```mermaid
flowchart LR
 A[Draft] --> B[Apply]
 B --> C[JSON.parse]
 C --> D[Bounded traversal]
 D --> E[Native details tree]
 D --> F[Literal generated path index]
 C --> G[Invalid input receipt]
```

Source cap 4096 UTF-16 code units; depth 12 (root 0), maximum 256 nodes. Reject nonfinite decoded numbers and malformed/bounded-out sources without partial tree. Primitive values use JSON.stringify for displayed labels; number precision follows JavaScript; duplicate keys follow JSON.parse. No header or schema inference, no expression evaluator. Path lookup compares generated strings, not object property traversal or mutation. RFC 8259 and RFC 6901 provide technical concepts only.

## Verify

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent recursive oracle checks 726 combinations of primitive/container pairs and escaped keys, every generated pointer and invalid lookups plus explicit bounds. Eight hosted Chromium journeys cover real disclosure, type display, native keyboard and touch, draft/apply/undo/reset, malformed/depth/node states, navigation readiness, routes and local GET-only requests. Hosted pending.

## Scope

No uploads, persistent state, export, analytics, external submission, real records or active markup interpretation. All fictional specimens and vector artwork are original. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
