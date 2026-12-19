# Restarbeiten

*Der Rest ist Formsache.*

Offline-App für Restarbeiten (SHK): Kunde, Adresse, Vorgangsnummer, Beschreibung, Status, Datum und Fotos erfassen, als Liste filtern und als PDF exportieren.

Alle Einträge und Fotos bleiben nur auf dem Gerät (IndexedDB). Dieses Repository enthält nur den App-Code.

## Auf dem iPhone installieren

1. Die GitHub-Pages-Adresse in **Safari** öffnen.
2. **Teilen** → **Zum Home-Bildschirm** → **Hinzufügen**.
3. Die App einmal mit Internet öffnen. Danach läuft sie komplett offline.

## Neue Version veröffentlichen

`VERSION` in `sw.js` und `index.html` erhöhen und pushen. Die App zeigt dann „Neue Version verfügbar“.

jsPDF (MIT) und Tesseract.js (Apache 2.0, Texterkennung offline) liegen unter `lib/`.
