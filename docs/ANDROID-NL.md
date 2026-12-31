# Installatie op Android

## Vereist: repository moet publiek bereikbaar zijn

LNReader haalt repositorymanifest en JavaScript zonder GitHub-login op. De huidige repository is bewust privé. **Daarom werkt toevoegen via URL nog niet**, ook niet met een private GitHub-URL. De plugin kan wel lokaal worden geback-upt, maar een private GitHub-manifest kan niet als bron worden geïnstalleerd. Dit wordt pas mogelijk na een afzonderlijk gekozen publieke hostingroute of nadat de repository expliciet openbaar wordt gemaakt.

## Teststatus

Er is geen Android-apparaat of emulator gebruikt om installatie of UI te testen. Onderstaande stappen beschrijven de verwachte repository-installatieroute, niet een geverifieerde installatie.

## Zodra een publiek toegankelijke repository beschikbaar is

1. Kopieer de HTTPS-URL van die repository (de root moet `plugins.min.json` leveren).
2. Open LNReader → **Instellingen → Repositories**.
3. Voeg de URL toe en vernieuw de bronnen.
4. Open **Plugins**, zoek **Witch Cultists** en installeer.
5. Open de bron, tik op Re:Zero en voeg het boek toe aan je bibliotheek.
6. Open een hoofdstuk met netwerk; gebruik de downloadoptie van LNReader om het hoofdstuk offline beschikbaar te maken.
7. Vernieuw de pluginrepository later om gepubliceerde versies op te halen.

Offline lezen betreft door LNReader gedownloade hoofdstukken. De plugin zelf kan geen nieuw hoofdstuk ophalen zonder netwerk.

## Lokale controle

De pluginbestanden en ZIP-back-up staan in deze projectmap. Sideload-/APK-installatie is niet vereist zodra LNReader een publiek bereikbaar manifest kan ophalen.
