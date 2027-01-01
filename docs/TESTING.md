# Tests

An independent recursive oracle builds expected path tokens, type and labels across 726 combinations, every generated path and invalid paths. Additional cases cover root primitives, depth boundary 12/13, node cap256/257, invalid syntax, numeric overflow, source cap. Eight actual Chromium journeys verify disclosure visibility, pointer receipt, malformed and cap feedback, local requests, archive navigation readiness and strict page overflow. 

## Actual acceptance evidence — 2027-01-01 UTC

Verified source commit: `90ff0dd8e0130849e53d4010848a96d6748af4cb`.

| Gate | Result |
| --- | --- |
| [Pages workflow](https://github.com/brajesh31-dev/nested-specimen-json-viewer/actions/runs/53175292351) | Passed; verify job 164666416494, deploy job 164666558071 |
| Node model suites | Two passed, zero failures |
| Browser journeys | Eight passed, four viewport widths × two motion preferences |
| [CodeQL](https://github.com/brajesh31-dev/nested-specimen-json-viewer/actions/runs/53175292320) | JavaScript/TypeScript and Actions scans succeeded and uploaded |
| Further independent oracle | 38,416 generated nested JSON trees / 481,768 assertions of exact typed tree, depth and lookup |

The additional oracle created nested data from independent sets of scalar values and key strings (including empty keys, Unicode, escaped slash and tilde). It constructed expected parent/path/type/label/depth records separately and verified each generated pointer and nonexistent lookup. This is bounded validation, not proof for arbitrary inputs.

## Live deployed interaction

The published viewer was opened in a real browser. Cabinet initially showed eight nodes/depth two. Expanding the plate object visibly exposed the count pointer; querying it produced number 3. Selecting Paths changed the draft but preserved Cabinet until Apply; Paths then showed nine nodes/depth three. The escaped pointer returned null; the empty-key object property returned string “zero”; a leading-zero array index returned Pointer not found. Applying the malformed sample removed the tree and announced Invalid JSON text. Undo restored Paths, Reset restored Cabinet. No root horizontal overflow or site-origin application console error occurred during that journey.

Observed GitHub alert lists at the time: zero open vulnerability, malware, code-scanning and secret-scanning alerts. One main branch, zero open pull requests and zero open issues. Alert counts are observations rather than a guarantee of security.

## Reproduction

Use `npm test` for the deterministic model suites. Install the pinned development-only browser tool as described in the README and run `npm run test:browser` with `CHROMIUM_PATH` pointing to an available Chromium executable. The harness exercises native disclosure state, exact path lookup, invalid and bounded-out sources, draft/apply/undo/reset, archived sample links, and responsive navigation on local fixture pages; external requests are blocked. The archive transition waits for the expected URL, exact receipt and attached node before asserting the content.
