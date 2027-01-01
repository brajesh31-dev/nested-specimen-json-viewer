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

Independent recursive oracle checks 726 combinations of primitive/container pairs and escaped keys, every generated pointer and invalid lookups plus explicit bounds. Eight hosted Chromium journeys cover real disclosure, type display, native keyboard and touch, draft/apply/undo/reset, malformed/depth/node states, navigation readiness, routes and local GET-only requests. The actual hosted [Pages run 53175292351](https://github.com/brajesh31-dev/nested-specimen-json-viewer/actions/runs/53175292351) passed two model suites and eight browser journeys at source commit `90ff0dd8e0130849e53d4010848a96d6748af4cb`. The [CodeQL run](https://github.com/brajesh31-dev/nested-specimen-json-viewer/actions/runs/53175292320) successfully analyzed JavaScript/TypeScript and Actions. See the [complete testing evidence](docs/TESTING.md).

## Scope

No uploads, persistent state, export, analytics, external submission, real records or active markup interpretation. All fictional specimens and vector artwork are original. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).

## Live viewer

[Open the interactive viewer](https://brajesh31-dev.github.io/nested-specimen-json-viewer/bench.html) or browse the [fictional specimen archive](https://brajesh31-dev.github.io/nested-specimen-json-viewer/work.html).

1. Cabinet begins with eight nodes and maximum depth two. Open the plate object and inspect the count. The pointer `/plate/count` produces the receipt `number · 3`.
2. Select Paths. The current applied tree stays intact until you press Apply draft. The new tree has nine nodes and maximum depth three.
3. Look up `/a~1b/~0edge` to find a null value with slash and tilde in its original key names. The literal `//0` refers to the object property named 0 beneath the object whose key is the empty string. It resolves to string `"zero"`.
4. Try `/tiles/01`: there is no matching path, because array indexes are represented without artificial leading zeroes. An empty pointer identifies the root, while `/` identifies an empty-name property if present.
5. Apply the Malformed specimen. The viewer clears the tree and announces invalid JSON. Undo returns to Paths, and Reset restores Cabinet.

## Design decisions and limits

The tree is a bounded decoded view, not a JSON editor with mutation operations. It uses native disclosure structures so keyboard users can expand and collapse actual containers. Decoded scalar values are represented by their type and JSON-serialized label. Object property order follows JavaScript's enumeration of decoded values; it is not a guarantee of source-text ordering. The source input is JavaScript text, not a streaming JSON-file parser, and cannot preserve duplicate key occurrences or arbitrary numeric precision.

The viewer does not execute expressions, traverse arbitrary properties from input paths, upload text, or render markup as HTML. It generates literal paths while traversing the already-decoded tree and compares them exactly on lookup. RFC 8259 and RFC 6901 are conceptual references; this bounded educational viewer does not claim standards certification. Only fictional, non-sensitive source text is intended.

## Repository map

| Path | Purpose |
| --- | --- |
| `site/model.mjs` | Pure bounded JSON decoder, type and path enumeration, pointer lookup |
| `site/app.mjs` | Native disclosure rendering and reversible applied state |
| `site/bench.html` | Labeled source form, path field, status receipt and tree |
| `site/work.html` | Illustrated specimen archive and initialization links |
| `tests/model.test.mjs` | Independent oracle and boundary fixtures |
| `tests/browser.cjs` | Eight browser journeys, real interaction and navigation verification |

[Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md) · [Accessibility](docs/ACCESSIBILITY.md)
