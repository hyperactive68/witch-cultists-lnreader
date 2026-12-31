# Testresultaten en grenzen

## Omgeving en referenties

- LNReader Android release: `v2.1.5` (GitHub latest release, gepubliceerd 6 december 2026).
- Pluginontwikkelrepository: `LNReader/lnreader-plugins`, package `3.0.0`, HEAD `002115272d0da766b2e03c27bd2392e3f742d80c` (branch `master`, opgehaald op 31 december 2026).
- Node.js: `v24.24.0`; TypeScript via lokale npm dependency `^5.7.2`.
- Oude plugin: `plugins/english/wct.ts`, ID `witchculttranslations`, gemerged via PR #2115 op 14 april 2026. Die gebruikt `witchculttranslation.com` en alleen Arc 5+; geen ID-conflict met deze plugin. Witch Cultists komt niet voor in de huidige `BLACKLIST.json`.

## Uitgevoerd

| Controle | Resultaat |
| --- | --- |
| `npm run build` | Geslaagd; TypeScript output aangemaakt in `dist/plugins/english/witchCultists.js`. |
| `npm run typecheck` | Geslaagd tegen de meegeleverde interfaceverklaringen. |
| `npm test` | Synthetische checks voor hoofdserie-isolatie, afzonderlijke EX/IF- en Blu-ray-indexen, hoofdstuk-ID's/volgorde, zoektermen, chapter markup en URL-validatie. |
| Live site metadata | HTTP 200 voor `/arcs` en een hoofdstuk; juiste indexheading; 10 arcs; 797 unieke hoofdserie-links. |
| Live extras (2026-12-31) | De compiled plugin haalde alle 8 extra-story chapter pages op: zes `/arc/ex/...` en twee `/arc/blu-ray/...`. Alle 8 retourneerden markup met meer dan 0 `<p>`-elementen en zonder `<nav>`. Alleen aantallen/markupchecks zijn vastgelegd, geen verhaaltekst; dit valideert niet de 341 vermeldingen op `/side-stories`. |
| Officiële `npm run check:plugin -- plugins/english/witchCultists.ts` | **PASS**: `popularNovels` 3 boeken, `searchNovels` 3 resultaten, `parseNovel` 797 hoofdseriehoofdstukken, `parseChapter` 5371 tekens voor de proloogrespons. |
| Officiële `scripts/typecheck-plugins.js -- plugins/english/witchCultists.ts` | Geslaagd (exitcode 0). |
| Live arc-aantallen | Arc 1–10: `29, 50, 88, 138, 84, 90, 117, 77, 67, 57` (som 797); alle 797 canonieke paden uniek. |
| Live steekproeven | Eerste, midden- en laatste/representatieve hoofdstukken uit Arc 1, 2, 5 en 10; proloog, interlude en nieuwste zichtbare Arc 10 Chapter 50 opgehaald. Alle teruggegeven responses bevatten markup, geen `<nav>`; enkele hoofdstukken bevatten illustratie-`<img>`-markup. |
| `plugins.min.json` | Geldige JSON met één English-plugin-entry, unieke ID en compiled-JS URL. |

De live steekproeftest rapporteert uitsluitend URL, markup-lengte en eenvoudige nav-/image-markers; hoofdstukteksten zijn niet vastgelegd in de repository, tests of dit rapport.

## Niet getest / beperkingen

- Geen LNReader-app/Android-emulator beschikbaar: installatie, echte UI-weergave, downloaden, vliegtuigmodus/offline lezen, leesvoortgang, illustratie-weergave in-app en updates zijn niet getest.
- De repository is gepubliceerd als privé op https://github.com/hyperactive68/witch-cultists-lnreader. GitHub-API bevestigt `PRIVATE`; de anonieme raw-manifestcheck retourneert HTTP 404. Er is dus geen werkende installatie-URL zolang de repo privé blijft. Publicatie naar openbare hosting of het openbaar maken van de repo vereist een aparte privacykeuze.
- Geen load-/rate-limit test; geen netwerkbescherming omzeild. De plugin maakt één indexrequest voor de volledige lijst en één request per geopend hoofdstuk.
- De zes EX/IF- en twee Blu-ray-hoofdstukpagina's zijn live opgehaald en gecontroleerd op markup, paragrafen en afwezigheid van `<nav>`; dit is geen inhoudelijke validatie. De bredere collectie van 341 links die `/side-stories` claimt blijft uitgesloten omdat hun individuele `/library/side-content-compilation/<id>`-route onvoldoende gevalideerd is.
- Geen Android/LNReader-app-installatie is getest; alleen plugin-output en bronpaginaverificatie.
- Site-scraping blijft afhankelijk van HTML-markup van Witch Cultists. Bij wijziging geeft de plugin een foutmelding in plaats van bewust een lege serie terug te geven.
- LNReader heeft niet iedere tekstvariant als apart label in de arc-index. De plugin volgt de standaardlinks van de index; aparte vertaal-/AI-labels zijn niet beschikbaar in de gebruikte indexmarkup.
