# Witch Cultists voor LNReader

Standalone TypeScript-plugin voor de Engelse Re:Zero-webnovel op Witch Cultists. De plugin haalt uitsluitend de hoofdstukindex/metadata en, wanneer een hoofdstuk wordt geopend, de actuele HTML van Witch Cultists op. Er worden geen hoofdstukteksten in deze repository opgeslagen.

## Installatie

De repository is gepubliceerd op GitHub als privé: https://github.com/hyperactive68/witch-cultists-lnreader. De broncode en bestanden zijn daar beschikbaar voor geautoriseerde GitHub-gebruikers. LNReader kan een private GitHub-repository niet anoniem ophalen; de manifest-URL is daarom niet bruikbaar in LNReader zolang de repository privé blijft. De repository-URL is permanent, maar dit is nog geen werkende installatie-URL.

Om de plugin in LNReader te installeren is later een publiek bereikbare manifest-URL nodig. Dat vereist een aparte keuze om de repository openbaar te maken of een andere publieke hostingroute te gebruiken; dat is nu niet gedaan. De Android-stappen hieronder zijn dus voorwaardelijk en niet op een toestel gevalideerd.

## Ontwikkeling en distributie

De bron volgt de LNReader-plugininterface (`Plugin.PluginBase`) en gebruikt de runtime `@libs/fetch` en `NovelStatus`. Zie `docs/TESTS.md` voor lokale checks, ZIP-back-up en CI/releasegedrag. De JavaScript-build in `dist/` is voor LNReader; `plugins.min.json` verwijst naar dat buildbestand. Android-installatie is niet getest op een apparaat of emulator.

## Scope en beperkingen

- De hoofdserie gebruikt uitsluitend `/arcs` en toont de volledige hoofdindex (797 hoofdstukken bij de laatst bevestigde live-controle), in de gepubliceerde leesvolgorde.
- De zes EX/IF-verhalen uit `/arc/ex` en twee Blu-ray-extra's uit `/arc/blu-ray` verschijnen als twee aparte boeken. Elk boek leest alleen zijn eigen indexlinks en bewaart de canonieke URL-path als hoofdstuk-ID.
- `parseChapter` accepteert alleen same-origin hoofdstukpaden onder `/arc/arc-<nummer>/`, `/arc/ex/` of `/arc/blu-ray/`.
- De genoemde 341 verhalen op `/side-stories` zijn uitgesloten: de individuele `/library/side-content-compilation/<id>`-route is niet voldoende gevalideerd. Er wordt niet beweerd dat deze verhalen beschikbaar zijn.
- Beschikbaarheid hangt af van Witch Cultists en LNReader netwerktoegang. Geen scraping rate-limit omzeiling, challenge bypass of lokale backend.
- De GitHub-repository is privé en permanent bereikbaar voor bevoegde leden; anonieme LNReader-installatie via de manifest-URL is daardoor niet mogelijk zolang de repo privé blijft.
