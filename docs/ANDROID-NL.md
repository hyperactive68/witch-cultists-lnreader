# Installatie op Android

## Manifest-URL

De openbare source-repo staat op https://github.com/hyperactive68/witch-cultists-lnreader. Voeg in LNReader deze versiegebonden manifest-URL toe:

`https://raw.githubusercontent.com/hyperactive68/witch-cultists-lnreader/plugins/v1.1.1/.dist/plugins.min.json`

De manifest- en pluginbestanden zijn zonder login bereikbaar. De publicatiebranch wordt door GitHub Actions bijgewerkt na een push naar `main`.

## Stappen

1. Open LNReader → **Instellingen → Repositories**.
2. Voeg de manifest-URL hierboven toe en vernieuw de bronnen.
3. Open **Plugins**, zoek **Witch Cultists** en installeer de plugin.
4. Open de bron, kies Re:Zero en voeg het boek toe aan je bibliotheek.
5. Open een hoofdstuk terwijl je online bent en gebruik de downloadoptie om het offline op te slaan.
6. Vernieuw later de pluginrepository om updates op te halen.

Offline lezen werkt voor hoofdstukken die LNReader heeft gedownload. Zonder netwerk kan de plugin geen nieuwe hoofdstukken ophalen. APK-sideloading is niet nodig.

## Teststatus

Installatie, de app-weergave, downloaden en offline lezen zijn niet op een Android-toestel of emulator getest.
