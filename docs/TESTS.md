# Test results and limitations

## Environment and references

- LNReader Android release: `v2.1.5` (GitHub latest release, published December 6, 2026).
- Plugin development repository: `LNReader/lnreader-plugins`, package `3.0.0`, HEAD `002115272d0da766b2e03c27bd2392e3f742d80c` (branch `master`, checked December 31, 2026).
- Node.js: `v24.24.0`; TypeScript via local npm dependency `^5.7.2`.
- Existing plugin: `plugins/english/wct.ts`, ID `witchculttranslations`, merged via PR #2115 on April 14, 2026. It uses `witchculttranslation.com` and covers Arc 5 onward; there is no ID conflict with this plugin. Witch Cultists is not in the current `BLACKLIST.json`.

## Checks performed

| Check | Result |
| --- | --- |
| `npm run build` | Passed; TypeScript output created at `dist/plugins/english/witchCultists.js`. |
| `npm run typecheck` | Passed against the bundled interface declarations. |
| `npm test` | Synthetic checks cover main-series isolation, separate EX/IF and Blu-ray indexes, chapter IDs/order, search terms, chapter markup, and URL validation. |
| Live site metadata | HTTP 200 for `/arcs` and a chapter; expected index heading; 10 arcs; 797 unique main-series links. |
| Live extras (2026-12-31) | The compiled plugin fetched all 8 extra-story chapter pages: six `/arc/ex/...` and two `/arc/blu-ray/...`. All 8 returned markup with more than 0 `<p>` elements and no `<nav>`. Only counts/markup checks were recorded, not story text; this does not validate the 341 entries on `/side-stories`. |
| Official `npm run check:plugin -- plugins/english/witchCultists.ts` | **PASS**: `popularNovels` returned 3 books, `searchNovels` returned 3 results, `parseNovel` returned 797 main-series chapters, and `parseChapter` returned 5371 characters for the prologue response. |
| Official `scripts/typecheck-plugins.js -- plugins/english/witchCultists.ts` | Passed (exit code 0). |
| Live arc counts | Arcs 1–10: `29, 50, 88, 138, 84, 90, 117, 77, 67, 57` (797 total); all 797 canonical paths are unique. |
| Live samples | First, middle, and last/representative chapters from Arcs 1, 2, 5, and 10; the prologue, an interlude, and the latest visible Arc 10 Chapter 50 were fetched. All returned responses contained markup and no `<nav>`; some chapters included illustration `<img>` markup. |
| `plugins.min.json` | Valid JSON with one English plugin entry, a unique ID, and a compiled-JS URL. |

The live sample test reports only URLs, markup lengths, and simple navigation/image markers. Chapter text is not stored in the repository, tests, or this report.

## Not tested and limitations

- No LNReader app or Android emulator was available: installation, actual UI rendering, downloads, airplane-mode/offline reading, reading progress, in-app illustration rendering, and updates have not been tested.
- The source repository is public. The LNReader-compatible publication branch `plugins/v1.1.1` contains `.dist/plugins.min.json` and `.js/src/plugins/english/witchCultists.js`; the raw URLs must be checked for HTTP 200 after the publication workflow. Actual installation in LNReader on Android remains untested.
- No load/rate-limit testing was performed; no network protections were bypassed. The plugin makes one index request for the full list and one request per opened chapter.
- The six EX/IF and two Blu-ray chapter pages were fetched live and checked for markup, paragraphs, and absence of `<nav>`; this is not content validation. The broader collection of 341 links claimed by `/side-stories` remains excluded because its individual `/library/side-content-compilation/<id>` route has not been sufficiently validated.
- No Android/LNReader app installation was tested; only plugin output and source-page behavior were verified.
- Site scraping depends on Witch Cultists HTML markup. If it changes, the plugin reports an error rather than silently returning an empty series.
- LNReader does not label every text variant separately in the arc index. The plugin follows the standard index links; separate translation/AI labels are not available in the index markup used.
