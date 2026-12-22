# Changelog

## 0.6.9

- Resolve both package-root and document-relative FixedPage references in XPS and DWFx. A package-root reference is no longer prefixed with the FixedDocument folder a second time.
- Allow hosts to supply native viewer labels without replacing the page picker or disabling its navigation and fit controls.

- Skip extended binary WHIP objects by their size minus the 2-byte opcode: the size counts the opcode, the payload and the closing `}` (WHIP! specification). Skipping the full size landed 2 bytes into the next instruction, and the parser stopped there with an unknown single-byte opcode.
- Decode the single-byte opcodes found in AutoCAD-plotted DWF 6 sheets that stopped the parser: contour sets `0x0b`/`k` (one even-odd filled path, holes included), Gouraud polylines `0x11`/`q` (segments in their vertex colours), automatic object nodes `0x0e`, and symbol records — macro draw / polymarker `0x8d`/`m`/`M`, macro index `G` and macro scale `S`/`s`. Symbol placements are not drawn; `W2D_MACRO_NOT_DRAWN` reports the visible ones, as a warning when something visible is lost: the stream defines symbols (`(Macro ...)`, `(Glyph ...)`), or, before revision 6.01, a marker is placed with a marker size above 0 (size 0 is a single pixel).
- Do not spread a sheet's primitives into one `push()` call: on Node 20 a sheet of about a million primitives overflowed the call stack and fell back to its thumbnail.
- Resolve absolute XPS part names (`ImageSource`, `FontUri`) from the package root, falling back to the page folder: raster images such as scanned sheets were not found.
- `flatGouraud` render option: fill Gouraud triangles with the average vertex colour instead of rasterising them, for contexts without a document to create a raster canvas in (vector exports); paths may carry `fillRule: 'evenodd'`.
- On 13 real plotted drawings (8 DWF, 5 DWFx), 7 DWF streams stopped early before (between 0% and 48% read, one at 99.8%); all now parse to their end with no unsupported-opcode diagnostics. Regression tests: `scripts/w2d-real-plots.test.mjs`, built from synthetic byte sequences only.

## 0.6.8 (candidate, not published)

- Decode binary WHIP/W2D Gouraud polytriangle opcodes `0x07` (16-bit relative vertices) and `0x67` (32-bit relative vertices), including extended point counts and per-vertex RGBA colors.
- Preserve Gouraud gradients in WebGL and Canvas rendering, including alpha, monochrome and adaptive contrast policies. Pages with gradients use Canvas when the flat-fill WASM backend is requested. Canvas uses pixel-center/top-left coverage to avoid alpha seams and rejects excessive raster work before painting.
- Reject truncated Gouraud point sets before emitting geometry and retain the relative-point origin across hidden geometry.
- Reproduced `flyfish-dev/cad-viewer#2` with the original AutoCAD 2021 attachment: the complete W2D stream now parses 82,063 primitives and 84,628 opcodes with no unsupported-opcode diagnostics; the previous parser stopped after 905 primitives at byte 18,429.
- Add eleven Gouraud parser, rendering, bounded-work and color-policy regression tests to the publish gate. The original attachment remains external; the committed regression uses only the minimal byte sequence published in the issue.

## 0.6.7 (candidate, not published)

- Add optional adaptive contrast for native W2D and XPS vector/text colors on dark or light backgrounds.
- Invalidate render caches when the background or contrast policy changes; keep source bytes, alpha, geometry and image resources unchanged.
- Keep preserve mode as the default and give explicit monochrome colors priority over contrast adjustment.

## 0.6.6 - 2026-09-05

- Added non-destructive fixed-color rendering for DWF, DWFx and XPS vector content.
- Preserved source data, geometry, line weights, opacity and raster image colors while switching the render policy.
- Cleared renderer caches when the color policy changes so Canvas, WebGL and WASM paths stay consistent.

## 0.6.5 - 2026-08-24

- Added a linear-time parser for pre-DWF-6 readable WHIP!/W2D streams such as AutoCAD R14 DWF V00.34 files.
- Added palette/background handling and core `C`, `L`, `P`, `T`, `M`, `F/f`, and `V/v` opcode support, including multiline counted point sets and correct triangle-strip triangulation.
- Added a public synthetic legacy ASCII regression fixture while keeping customer drawings out of the repository.
- Fixed strict TypeScript builds for path-command bounds calculation so both CI and the Cloudflare Pages demo build remain green.

## 0.6.4 - 2026-06-12

- Restored colorful W3D/HSF 3D rendering for eModel files whose ContentDefinition instance count does not match decoded shell geometry, avoiding incorrect ordinal material binding that could wash Robot Arm into gray.
- Added production regression coverage for 3D mesh color diversity alongside the existing Robot Arm geometry, strict XML, XPS, W2D, and package checks.
- Cleaned up the demo header by moving advanced rendering controls into Settings, replacing the native file input with a compact Open file action, and removing the duplicate top-level Fit button.
- Added visible load progress for sample downloads and local file reads, including an overlay, top status bar, disabled controls while loading, and inline load failures.
- Improved responsive demo layout so the default Blocks and Tables page remains clean on desktop and avoids horizontal overflow on narrow mobile viewports.

## 0.6.3 - 2026-06-12

- Updated public positioning to describe DWF Viewer as the world's first open-source pure frontend DWF/DWFx preview component.
- Made the demo UI English by default and added a Chinese language switch.
- Fixed strict browser XML parsing of legacy Autodesk eModel metadata that contains invalid `xmlns:schemaLocation` declarations.
- Added production regression coverage for strict browser `DOMParser` behavior while keeping the Autodesk Floor Plans A03 and Robot Arm validations.
- Merged the latest 0.6.3 code while preserving the local Cloudflare Pages deployment flow, AGPL/NOTICE packaging, and dual npm publish helper.

## 0.6.1

- Changed the public demo default sample to `Blocks and Tables · Binary W2D DWF` for a faster and clearer first load.
- Kept Autodesk Floor Plans as an optional XPS WebGL validation sample instead of loading the large DWFx file by default.
- Updated demo asset versioning to `dist-v0.6.1`.

## 0.6.0

- Added WebGL-accelerated XPS/DWFx 2D vector rendering through `WebGlXpsBackend`.
- Added XPS ODTTF embedded font deobfuscation/loading for CAD-like text appearance.
- Tuned demo defaults for dense CAD overview linework and lower DPR memory pressure.
- Added curated Autodesk floor-plan DWFx demo entry with default A03 sheet.
- Coalesced viewer render requests to avoid zoom/pan render pile-ups.
- Kept Cloudflare demo assets versioned under `dist-v0.6.0` to prevent stale browser module caches.

## 0.5.1

- Added CAD adaptive line-weight rendering for XPS FixedPage, W2D Canvas/WASM, and W2D WebGL paths.
- Added overview text LOD culling to avoid dense annotation blobs at fit-to-page while preserving text when zoomed in.
- Added embedded XPS TrueType font loading for Glyphs when browsers support the FontFace API.
- Added demo line-weight mode selector: CAD adaptive, hairline, physical.
- Versioned demo dist assets under `dist-v0.5.1` to prevent stale browser module caches.

## 0.5.0

- Prepared the repository for public npm release and Cloudflare Pages demo deployment.
- Published normalized packages as `dwf-viewer` and `@flyfish-dev/dwf-viewer`.
- Adopted `AGPL-3.0-only` with `NOTICE` for strict open-source distribution.
- Added curated, de-duplicated demo example manifest.
- Removed production-success info diagnostics from W3D/eModel pages so the Robot Arm demo renders with zero page diagnostics.
- Added static demo build pipeline, package validation scripts, CI, and publish helpers.
