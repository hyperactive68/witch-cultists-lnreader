# Witch Cultists voor LNReader

Standalone TypeScript-plugin voor de Engelse Re:Zero-webnovel op Witch Cultists. De plugin haalt uitsluitend de hoofdstukindex/metadata en, wanneer een hoofdstuk wordt geopend, de actuele HTML van Witch Cultists op. Er worden geen hoofdstukteksten in deze repository opgeslagen.

## Installatie

De repository is openbaar gepubliceerd op GitHub: https://github.com/hyperactive68/witch-cultists-lnreader. De manifest- en pluginbestanden zijn zonder inloggen bereikbaar. Voeg de repository-URL toe via **Instellingen → Repositories**. De installatie is niet op een Android-toestel of emulator getest.

## Ontwikkeling en distributie

De bron volgt de LNReader-plugininterface (`Plugin.PluginBase`) en gebruikt de runtime `@libs/fetch` en `NovelStatus`. Zie `docs/TESTS.md` voor lokale checks, ZIP-back-up en CI/releasegedrag. De JavaScript-build in `dist/` is voor LNReader; `plugins.min.json` verwijst naar dat buildbestand. Android-installatie is niet getest op een apparaat of emulator.

## Scope en beperkingen

- De hoofdserie gebruikt uitsluitend `/arcs` en toont de volledige hoofdindex (797 hoofdstukken bij de laatst bevestigde live-controle), in de gepubliceerde leesvolgorde.
- De zes EX/IF-verhalen uit `/arc/ex` en twee Blu-ray-extra's uit `/arc/blu-ray` verschijnen als twee aparte boeken. Elk boek leest alleen zijn eigen indexlinks en bewaart de canonieke URL-path als hoofdstuk-ID.
- `parseChapter` accepteert alleen same-origin hoofdstukpaden onder `/arc/arc-<nummer>/`, `/arc/ex/` of `/arc/blu-ray/`.
- De genoemde 341 verhalen op `/side-stories` zijn uitgesloten: de individuele `/library/side-content-compilation/<id>`-route is niet voldoende gevalideerd. Er wordt niet beweerd dat deze verhalen beschikbaar zijn.
- Beschikbaarheid hangt af van Witch Cultists en LNReader netwerktoegang. Geen scraping rate-limit omzeiling, challenge bypass of lokale backend.
- De GitHub-repository is openbaar; de anonieme raw-URL's voor `plugins.min.json` en de pluginbuild zijn gecontroleerd (HTTP 200).
