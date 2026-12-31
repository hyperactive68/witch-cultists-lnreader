# Installatie op Android

## Publicatiestatus

De repository is gepubliceerd als privé op https://github.com/hyperactive68/witch-cultists-lnreader. De permanente repository-URL is bruikbaar voor bevoegde GitHub-gebruikers, maar LNReader kan de private manifest- en JS-bestanden niet anoniem ophalen (de raw-manifest geeft 404 zonder autorisatie). Er is dus nog geen werkende installatie-URL. Om via LNReader te installeren is later een publiek bereikbare manifest-URL nodig; de repo openbaar maken of een andere publieke hosting gebruiken is niet gedaan.

## Installatie (voorwaardelijk)

LNReader haalt repositorymanifest en JavaScript op via een bereikbare URL. De stappen hieronder gelden uitsluitend zodra publieke publicatie is goedgekeurd, voltooid en de uiteindelijke URL is gecontroleerd.

## Teststatus

Er is geen Android-apparaat of emulator gebruikt om installatie of UI te testen. Onderstaande stappen beschrijven de verwachte repository-installatieroute, niet een geverifieerde installatie.

## Voorwaardelijke installatie zodra publiek bereikbaar

1. Kopieer de HTTPS-URL van die repository (de root moet `plugins.min.json` leveren).
2. Open LNReader → **Instellingen → Repositories**.
3. Voeg de URL toe en vernieuw de bronnen.
4. Open **Plugins**, zoek **Witch Cultists** en installeer.
5. Open de bron, tik op Re:Zero en voeg het boek toe aan je bibliotheek.
6. Open een hoofdstuk met netwerk; gebruik de downloadoptie van LNReader om het hoofdstuk offline beschikbaar te maken.
7. Vernieuw de pluginrepository later om gepubliceerde versies op te halen.

Offline lezen betreft door LNReader gedownloade hoofdstukken. De plugin zelf kan geen nieuw hoofdstuk ophalen zonder netwerk.

## Lokale controle

De pluginbestanden en ZIP-back-up staan in deze projectmap. De huidige private repo-URL kan niet als bron in LNReader worden gebruikt zonder publieke bereikbaarheid. Sideload-/APK-installatie is niet vereist zodra LNReader een publiek bereikbaar manifest kan ophalen.
