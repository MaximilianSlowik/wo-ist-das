# Wo ist das?

Foto-Ratequiz für Spieleabende. Die Spielleitung läuft auf dem großen Bildschirm, alle anderen stimmen per QR-Code am Handy ab. Ein Konto braucht niemand.

- **Spielleitung:** https://maximilianslowik.github.io/wo-ist-das/
- **Handyseite:** https://wo-ist-das-quiz.web.app

Achtung: Die Lösungen stehen in diesem Repository.

## Aufbau

| Ordner oder Datei | Inhalt |
|---|---|
| `spielleitung/` | Bildschirm mit Fotos, Countdown, Auflösung und Rangliste |
| `spielleitung/fragen.js` | Die vier festen Spiele |
| `spielleitung/sammlung.js` | Sammlung für das Zufallsspiel |
| `handy/` | Abstimmseite, liegt auf Firebase Hosting |
| `database.rules.json` | Zugriffsregeln der Firebase Realtime Database |

Änderungen an der Spielleitung sind nach dem Hochladen zu GitHub nach kurzer Zeit online. Änderungen an `handy/` oder den Regeln müssen zusätzlich mit `npx firebase-tools deploy --project wo-ist-das-quiz` zu Firebase.

## Bildnachweise

Die Fotos stammen von Wikimedia Commons. Urheber und Lizenz stehen im Spiel bei jeder Auflösung und für die festen Spiele in `spielleitung/fragen.js`. Die Fakten im Zufallsspiel sind gekürzte Auszüge aus der deutschsprachigen Wikipedia (CC BY-SA 4.0).
