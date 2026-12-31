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
| `npm test` | Geslaagd: metadata, zoektermen, arc-identiteit/volgorde en markup-filtering met synthetische HTML-fixtures, inclusief retitled chapter en nieuw Arc 3 om refresh/stabiele URL-identiteit te simuleren. |
| Live site metadata | HTTP 200 voor `/arcs` en een hoofdstuk; juiste indexheading; 10 arcs; arc-/hoofdstuklinks gevonden. |
| `npm run check:plugin -- plugins/english/witchCultists.ts` in de actuele officiële LNReader-pluginrepo | **PASS**: `popularNovels` 1 boek, zoeken 1 resultaat, `parseNovel` 797 hoofdstukken en `parseChapter` 5371 tekens voor de eerste proloogrespons. |
| Officiële `scripts/typecheck-plugins.js -- plugins/english/witchCultists.ts` | Geslaagd (exitcode 0). |
| Live arc-aantallen | Arc 1–10: `29, 50, 88, 138, 84, 90, 117, 77, 67, 57` (som 797); alle 797 canonieke paden uniek. |
| Live steekproeven | Eerste, midden- en laatste/representatieve hoofdstukken uit Arc 1, 2, 5 en 10; proloog, interlude en nieuwste zichtbare Arc 10 Chapter 50 opgehaald. Alle teruggegeven responses bevatten markup, geen `<nav>`; enkele hoofdstukken bevatten illustratie-`<img>`-markup. |
| `plugins.min.json` | Geldige JSON met één English-plugin-entry, unieke ID en compiled-JS URL. |

De live steekproeftest rapporteert uitsluitend URL, markup-lengte en eenvoudige nav-/image-markers; hoofdstukteksten zijn niet vastgelegd in de repository, tests of dit rapport.

## Niet getest / beperkingen

- Geen LNReader-app/Android-emulator beschikbaar: installatie, echte UI-weergave, downloaden, vliegtuigmodus/offline lezen, leesvoortgang, illustratie-weergave in-app en updates zijn niet getest.
- GitHub-repository wordt bewust privé gemaakt. LNReader kan een GitHub-private manifest en raw JS niet anoniem lezen; dus de app-installatie-URL is niet bruikbaar zolang de repository privé blijft. Publiceren naar openbare hosting of de repo openbaar maken zou een aparte privacykeuze vereisen.
- Geen load-/rate-limit test; geen netwerkbescherming omzeild. De plugin maakt één indexrequest voor de volledige lijst en één request per geopend hoofdstuk.
- Side Stories/IF/EX als aparte boeken zijn niet geïmplementeerd; alleen hoofdindexitems die onder arcs op `/arcs` staan zijn in de ene hoofdserie opgenomen.
- Site-scraping blijft afhankelijk van HTML-markup van Witch Cultists. Bij wijziging geeft de plugin een foutmelding in plaats van bewust een lege serie terug te geven.
- LNReader heeft niet iedere tekstvariant als apart label in de arc-index. De plugin volgt de standaardlinks van de index; aparte vertaal-/AI-labels zijn niet beschikbaar in de gebruikte indexmarkup.
