# Witch Cultists for LNReader

A standalone TypeScript plugin for the English Re:Zero web novel hosted by Witch Cultists. The plugin fetches chapter indexes and metadata, then retrieves current Witch Cultists HTML when a chapter is opened. Chapter text is not stored in this repository.

## Installation

The source repository is public on GitHub: https://github.com/hyperactive68/witch-cultists-lnreader. Use the LNReader-compatible manifest URL `https://raw.githubusercontent.com/hyperactive68/witch-cultists-lnreader/plugins/v1.1.0/.dist/plugins.min.json` under **Settings → Repositories**. Android installation has not been tested on a device or emulator.

## Development and distribution

The source implements the LNReader plugin interface (`Plugin.PluginBase`) and uses the `@libs/fetch` runtime and `NovelStatus`. GitHub Actions publishes a versioned branch after pushes to `main`, with `.dist/plugins.min.json` and the plugin bundle under `.js/src/plugins/english/`. See `docs/TESTS.md` for checks and limitations.

## Scope and limitations

- The main series uses only `/arcs` and displays the full main index (797 chapters at the last confirmed live check) in the published reading order.
- The six EX/IF stories from `/arc/ex` and two Blu-ray extras from `/arc/blu-ray` appear as two separate books. Each book reads only its own index links and preserves the canonical URL path as the chapter ID.
- `parseChapter` accepts only same-origin chapter paths under `/arc/arc-<number>/`, `/arc/ex/`, or `/arc/blu-ray/`.
- The 341 stories listed on `/side-stories` are excluded because the individual `/library/side-content-compilation/<id>` route has not been sufficiently validated. These stories are not claimed to be available.
- Availability depends on Witch Cultists and LNReader network access. The plugin does not bypass scraping rate limits or access challenges and does not use a local backend.
- GitHub Actions publishes the manifest and plugin bundle using LNReader's `plugins/v<version>/.dist` and `plugins/v<version>/.js/src/plugins/english/` layout.
