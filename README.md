# Kläranlage Schwierbach – virtueller Betrieb

Betriebsportal für den Unterricht (Umwelttechnolog*innen für Abwasserbewirtschaftung), veröffentlicht über
GitHub Pages aus dem Ordner `docs/`: https://mein-hsbk.github.io/Klaeranlage_PLS/

| Pfad | Inhalt | Technik |
|------|--------|---------|
| `docs/index.html` | Startseite: 3D-Teaser, Kacheln, Schwarzes Brett, Werkzeuge | statisches HTML |
| `docs/betrieb/` | Unser Betrieb: Steckbrief, Organigramm, Mitarbeiterverzeichnis, wer beauftragt welche Mission, externe Partner | statisches HTML |
| `docs/anlage/` | Verfahren, Fließschema (mit Umschalter NH₄-Regelung), Armaturenverzeichnis mit Wartungsauftrag, Bauwerksdatenblätter | statisches HTML |
| `docs/dokumente/` | Energie (Preisblätter, Stromkennzeichnung, BHKW, Jahresbericht 2025), Labor (Analysenmethoden) | statisches HTML |
| `docs/3d/` | 3D-Modell mit Begehung, Leitwarte und Missionen (siehe `docs/3d/README.md`) | three.js, ohne Build |
| `docs/leitstand/` | Prozessleitsystem / Prozesssimulation | marimo-Export von `klaeranlage_pls.py` |
| `docs/daten/betrieb.js` | Gemeinsame Betriebsdaten: Personal, Abteilungen, Auftraggeber der Missionen, Schwarzes Brett | JavaScript-Datei |
| `docs/portal.css`, `docs/pls.css` | Gestaltung der statischen Seiten (Portal bzw. Dokumente im PLS-Stil) | CSS |

## Personal und Schwarzes Brett ändern

Alles steht in `docs/daten/betrieb.js`. Startseite, „Unser Betrieb“ und das 3D-Modell lesen diese Datei:
Ein geänderter Name erscheint überall, auch im Briefing der Missionen und in der Meldung am Missionsende.
Neue Aushänge oben in `brett` eintragen. Alle Personen und Firmen sind frei erfunden.

## Leitstand neu exportieren

Nach Änderungen an `klaeranlage_pls.py` den Export **in den Unterordner** schreiben:

```
marimo export html-wasm klaeranlage_pls.py -o docs/leitstand --mode run -f
```

Die Datei `docs/.nojekyll` muss erhalten bleiben (marimo-Assets beginnen teils mit `_`).

## Was im Leitstand bleibt und was statisch ist

Im Leitstand (marimo) steht nur, was die Simulation braucht oder was sich durch Umbauten ändert
(Prozesswerte, Regelung, Labormessungen, Energie-Zähler und Lastgang, Pumpen mit Betriebspunkt und Typenschild, Modifikationen).
Fließschema, Armaturen, Bauwerksdatenblätter, Verträge, Jahresbericht und Analysenmethoden sind statische Seiten
unter `docs/anlage/` und `docs/dokumente/` und werden dort direkt bearbeitet.
