# 3D-Ansicht Kläranlage Schwierbach

Erreichbar unter `…/Klaeranlage_PLS/3d/` (Link von der Startseite und aus dem Leitstand). Auftraggeber/innen der Missionen und der Empfänger der Meldung kommen aus `../daten/betrieb.js`. Läuft ohne Build-Schritt direkt
von GitHub Pages. three.js liegt lokal in `vendor/`; die Seite braucht kein CDN und funktioniert offline,
wenn der Ordner `docs/` z. B. von einem Schulrechner ausgeliefert wird.

## Ansichten

- **Luftbild** (Standard): Orbit-Kamera, Rundgang, Beschriftungen, Fließwege, Innenansicht RS-Pumpwerk.
- **Begehung** (Button „🚶 Begehen“ oder „Hier begehen“ im Infofenster): Ich-Perspektive auf Augenhöhe.
  Desktop: W A S D gehen, Maus ziehen = umsehen, Shift = schneller, E oder Klick = Instrument ansehen,
  Tab = Leitwarte. Tablet/Handy: links unten ziehen = gehen, rechts ziehen = umsehen, Instrument antippen.

## Simulation und Missionen

Faulung/Gas und Belüftung laufen als eigene, vereinfachte Prozessmodelle im Zeitraffer; die Gebläseleistung
geht in den Eigenbedarf der Energiebilanz ein. Vor-Ort-Instrumente zeigen live die Modellwerte, einige sind
bedienbar. Die Leitwarte (Reiter Faulung/Gas und Belüftung) zeigt bewusst nur Sammelmeldungen; die
O₂-Regler QIC 301/311 lassen sich dort bedienen (AUTO/HAND, Sollwert, Kp, Tn, Hand-Stellwert).
Vor Ort lassen sich u. a. bedienen: Betriebsart und Hand-Frequenz beider Gebläse am FU (AUTO/RESERVE/HAND/AUS),
Regelklappen FV 301/311 (FERN/ORT, Handstellung), O₂-Sonden (ziehen, reinigen, Luftkalibrierung mit Luftdruck-Eingabe,
Handmessung) sowie Prüfungen an Gebläsen. Auch Fehlbedienungen wirken sich im Modell aus (z. B. Parallelbetrieb,
Klappe auf ORT, Sonde im AUTO-Betrieb gezogen, Kalibrierung mit falschem Luftdruck) und erscheinen im Missionsbericht.
O₂-Sättigung: c_s(T) nach Elmore/Hayes (DIN EN ISO 5814) bei 1013 hPa, skaliert mit dem Luftdruck (PI 001 in der Leitwarte).

**Abwasserpumpwerk Talstraße** (Außenpumpwerk an der Zufahrtsstraße, Station „PW Talstraße“, Leitwarten-Reiter
„PW Talstraße“): zwei trocken aufgestellte KSB Sewatec E 100-317 (ø 286 mm, 1450 1/min, 15 kW) mit Kennlinie und
Wirkungsgrad aus dem PLS, Anlagenkennlinie der Druckleitung, NPSH-Prüfung (Kavitation), Niveausteuerung (Ein 1,60 m /
Aus 0,80 m, Reserve ab 2,30 m, Notüberlauf ab 2,80 m), Tandem-Gleitringdichtung mit Vorlagebehälter, fettgeschmierte
Wälzlager. Vor Ort: Saug-/Druckmanometer, Saug- und Druckschieber, Entleerung, Vorlagebehälter (nachziehen,
nachfüllen), Vor-Ort-Schaltkasten (Wahlschalter HAND/0/AUTO, Reparaturschalter mit Schloss, Einschaltversuch,
Quittieren), Pumpensteuerung mit Störungsspeicher und Pegeleinstellung, Blick in den Pumpensumpf sowie Messungen
an der Pumpe (Abhören, Lagertemperatur, Schwingschnelle nach DIN ISO 10816-3, Sichtprüfung). Fehlbedienungen wirken
sich aus: Trockenlauf (TSA löst aus, Dichtung gefährdet), Lauf gegen geschlossenen Druckschieber, Entleeren bei offenen
Schiebern (Wassermelder), Reparaturschalter unter Last, Notüberlauf.

**Abwasserpumpwerk Industriegebiet Ost** (APW-02, östlich des Schwierbachs im Gewerbegebiet, Station „PW Ind.-Ost“,
Leitwarten-Reiter „PW Ind.-Ost“): Situation der LS „Bernoulli-Gleichung / Anlagenkennlinie“. P-001 wurde vor zwei Tagen
gegen eine neue Pumpe mit Frequenzumrichter getauscht (Auslegung 80 m³/h bei 22 m für die alte Leitung DN 150, wie im Arbeitsblatt),
gleichzeitig wurde die Druckleitung DL-02 (400 m) mit PE-HD da 140 × 8,3 (d_i 123,4 mm) gelinert. P-002 ist die alte
Pumpe (Festdrehzahl). Pumpenkennlinien wie im Arbeitsblatt, Rohrreibung nach Colebrook (Bestand k = 0,05 mm wie KSB-Diagramm, PE-HD k = 0,01 mm), zusätzlich
Einzelverluste – P-001 alte Leitung ≈ 76, neue Leitung ≈ 60 m³/h (AB ≈ 63), P-002 alte Leitung ≈ 90, neue Leitung ≈ 70, parallel ≈ 75 m³/h; Parallelbetrieb über die gemeinsame Druckleitung,
H_geo = 20,20 m − Pegel. Vor Ort: Manometer saug-/druckseitig (Δz 0,50 m, Stutzen DN 125/DN 100), Druckmessumformer in der
Pumpensteuerung, FI-101, FU-Bedienteil (Sollwertquelle FERN/ORT, Handsollwert 25–50 Hz), „Messwerte notieren“,
Spitzenlast-Zuschaltung von P-002 (nach dem Umbau gesperrt), Anlagendokumentation als Aushang.

**Werkstatt** (Stufe 2): Ist P-001 sicher freigeschaltet (Reparaturschalter 0 mit Schloss, beide Schieber zu,
entleert), lässt sich an der Pumpe die Einschubeinheit ausbauen (Rückziehbauweise, das Spiralgehäuse bleibt in der
Rohrleitung). Die Werkstatt zeigt die Pumpe als Explosionsdarstellung (eigener Renderer, Zerlegen per Regler,
Kamerafahrt zum gewählten Teil). 14 Bauteile mit KSB-Teilenummer, Funktion, Befund und Schadensbild passend zur
gezogenen Ursache (Faserzopf, Stein und ausgebrochene Schaufel, Riefen an der Verschleißwand, Brandrisse an der
Gleitringdichtung, gequollener O-Ring, Pittings am Lager, abgeriebener Elastomerkranz, eingerissene Gehäusedichtung).
Messungen: Spaltmaß, Rundlauf, Lagerspiel, Isolationsmessung. Instandsetzung durch Reinigen oder Neuteil (mit Preis).
Danach Einbau und Wiederinbetriebnahme vor Ort; nach einem Dichtungstausch ist der Vorlagebehälter leer und muss vor
dem Anlauf befüllt werden. Wird die Ursache nicht beseitigt, tritt das Symptom im Probelauf wieder auf.

Über „🎯 Missionen“ startet eine vorbereitete Betriebssituation: Auftrag (Briefing) → Start an der Leitwarte bzw. vor Ort →
Kontrollgang → „Beenden“ öffnet den **Missionsbericht**: erfüllte Prüfschritte mit Begründung, Energiekennzahl,
Beobachtungen zum Vorgehen (z. B. „Sonde im AUTO-Betrieb gezogen“), Prozesswerte Start/Ende, Leitwarten-Diagramme
mit nummerierten Handlungen (inkl. „tatsächlicher“ Werte, die die Leitwarte nicht zeigt), Zeitstrahl und Meldungen.
„⬇ Bericht als PDF“ speichert ihn als A4-PDF (optional mit Name und Musterlösung); erzeugt wird das PDF im
Browser mit jsPDF (`vendor/jspdf.umd.min.js`, wird erst beim ersten Speichern geladen).

| Mission | Inhalt (für Lehrkräfte) |
|---------|-------------------------|
| Freies Üben | Normalbetrieb |
| BHKW steht | HA 611 nach Wartung geschlossen → BHKW-Störung „Gasdruck min“, Speicher läuft voll, Fackel zündet |
| Faulturm kühlt aus | Motorschutz Heizwasserpumpe P11.1 ausgelöst → Faulturm kühlt aus, CH4 sinkt, BHKW schaltet ab |
| Stromfresser Gebläsestation | Belag auf O₂-Sonde QI 301 → Sonde zeigt zu wenig, Regler bläst zu viel Luft ein; fachgerecht: HAND, Sonde ziehen, reinigen, kalibrieren, AUTO |
| Pumpwerk: 4 Störungskarten + Zufallskarte | LS „Störung beim Betrieb einer Kreiselradpumpe“, angepasst an die Sewatec. Ursache je Start zufällig: **K1** Fördermenge zu gering (Faserzopf, Spaltverschleiß, Druck- oder Saugschieber gedrosselt), **K2** Vorlage der GLRD steigt/trüb (Gleitflächen, O-Ring, Trockenlauf laut Störungsspeicher), **K3** laute Geräusche (Lufteinzug durch verstellten Ausschaltpegel, Lagerschaden, Fremdkörper/Unwucht, Kupplung), **K4** Leckage nach außen (atmosphärenseitige GLRD, Verschraubung Vorlage, Gehäusedichtung). Vor Ort behebbar: Schieber, Ausschaltpegel, Verschraubung; sonst Reserve P-002 in Betrieb und P-001 fachgerecht außer Betrieb nehmen. Falle (≈ 35 %): Druckschieber der Reservepumpe nach Wartung geschlossen. Diagnose wird in der Meldung ausgewählt. Zeitraffer ×5 |
| Pumpe: Störung bis Wiederinbetriebnahme | Zufallskarte, komplette Kette: Diagnose → Außerbetriebnahme → Werkstatt → Wiederinbetriebnahme mit Probelauf |
| Pumpe instand setzen (Werkstatt) | Einschubeinheit liegt bereits in der Werkstatt (nur Ursachen an der Pumpe): Befund, Instandsetzung, Kosten, Einbau, Wiederinbetriebnahme |
| Pegelmessung PW Talstraße unplausibel | Messkette LI-001: hydrostatische Sonde 0–5 mWS, 4–20 mA, Einbau 0,10 m über Sohle → Klemmenkasten am Sumpf (Prüfbuchse) → Trennverstärker → Steuerung; Bezug OK Lukenrahmen 3,95 m. Ursache je Start zufällig: Leitungsunterbrechung, Feuchtigkeit im Klemmenkasten, Kapillare der Sonde, Sonde verrutscht/verschlammt, Messbereich falsch parametriert, Trennverstärker defekt, Hochwasserschwimmer verhakt. **Mindestpensum** unabhängig von der Ursache (Abstich, Schleifenstrom, Trennverstärker Ein/Aus, alle Schwimmer, Messprotokoll vor und nach der Instandsetzung, Arbeiten nur im Schwimmer-Notbetrieb) – Glückstreffer ohne Messungen erreichen etwa 6 von 17 Punkten. Messprotokoll als nicht-modales Feld (Taste M, bleibt beim Gehen offen) mit zwei Blättern „vor“/„nach der Instandsetzung“, ablegen und wieder bearbeiten; Sollstrom wird aus der Kennlinie des Messumformers abgelesen, jede Messstelle i. O./n. i. O. bewertet. Eintragungen werden gegen die eigenen Messungen der jeweiligen Phase geprüft (`js/messprotokoll.js`) |
| PW Industriegebiet Ost: Förderstrom zu gering | LS Bernoulli/Anlagenkennlinie: Betriebspunkt P-001 ≈ 60 m³/h statt 80 (steilere Anlagenkennlinie nach Relining). Vermutungen prüfen: an der Pumpe (Abhören, Schwingung, Temperatur, Drehrichtung, Entlüften), Gegenprobe mit P-002 allein (≈ 70 statt früher ≈ 90 m³/h), Kontrolle FI-101 über die Pegeländerung (A = 50 m², Pumpen aus / eine Pumpe an). Messreihe mit FU (50 … 40 Hz) → Punkte auf der Anlagenkennlinie. Sofortmaßnahme Spitzenlast/Parallelbetrieb; Bericht mit Tabelle der notierten Messwerte (Uhrzeit sekundengenau). Zeitraffer ×5 |

Lösungshinweise und Erwartungshorizonte stehen bewusst nicht auf der Seite und nicht im Code, sondern in einem separaten Dokument für Lehrkräfte. Der Missionsbericht nennt bei zufälligen Ursachen nur das gezogene Szenario.
Neue Missionen: Eintrag in `MISSIONEN` mit Szenario-Codes (`faul`, `bel`, `pw`), Startstation, Auftrag und Prüfschritten.
Im Prüfungsmodus sind Beschriftungen, Schnellwahl und Erklärtexte ausgeblendet.

## Dateien

| Datei | Inhalt |
|-------|--------|
| `index.html` | Gesamte Anlage (Geometrie, Rundgang, Infotexte, Fließwege, RS-Innenansicht), Oberfläche, Hauptschleife |
| `js/faulung-modell.js` | Prozessmodell Faulung/Gas, Szenarien S0–S2 (reine Rechenlogik) |
| `js/belueftung-modell.js` | Prozessmodell Belüftung: 2 Straßen, PI-Regler, Drehkolbengebläse, Sondenzustand, Szenarien B0/B1 |
| `js/pumpwerk-modell.js` | Prozessmodell Pumpwerk Talstraße: Kennlinien, Betriebspunkt, NPSH, Niveausteuerung, Störungskarten und -ursachen, Bedienhandlungen |
| `js/pumpwerk-szene.js` | 3D des Pumpwerks mit Pumpenaggregaten, Armaturen, Instrumenten, Schaltkästen, Steuerung |
| `js/pwost-modell.js` | Prozessmodell PW Industriegebiet Ost: Kennlinien, Colebrook, Parallelbetrieb, FU, Messwerte |
| `js/pwost-szene.js` | 3D des PW Industriegebiet Ost mit Instrumenten, FU, Steuerung, Anlagendokumentation, Gewerbehallen |
| `js/werkstatt.js` | Werkstatt: Explosionsdarstellung der Einschubeinheit, Befund, Messungen, Instandsetzung, Einbau |
| `js/anlage-sim.js` | gemeinsamer Zustand, Zeitraffer, Kopplung der Modelle, Protokoll |
| `js/instrumente.js` | Zeichenfunktionen und Registry der Vor-Ort-Instrumente |
| `js/faulung-szene.js` | 3D der Faulung inkl. Instrumente und Animationen |
| `js/belueftung-szene.js` | 3D der Gebläsestation, Luftverteilung, Sondenausleger; Blasenbild je Straße |
| `js/anlage-ui.js` | Leitwarte mit Reglerbedienung, Detailansicht, Protokoll, Meldung |
| `js/missionen.js` | Missionen: Auftrag, Start, Prüfschritte, Diagramm- und Wertedefinitionen für den Bericht |
| `js/bericht.js` | Missionsbericht: Datensammlung, Diagramme, Bildschirmansicht, PDF-Export |
| `js/begehung.js` | Ich-Perspektive: Steuerung, Kollision, Stationen, Instrument-Hinweis |
| `vendor/` | three.js r160 (MIT) mit OrbitControls, jsPDF 4.2.1 (MIT) |

Neue Instrumente entstehen in den `*-szene.js`-Dateien mit `makeInst(id, { name, tag, pos, rotY, size, draw, info, actions })`.
Kollision: Alle sichtbaren Meshes zwischen 0,3 m und 1,6 m Höhe wirken als Hindernis (Bounding Box);
dünne Teile wie Rohrleitungen werden mit `userData.noCol = true` ausgenommen.

## Pumpwerk Bahnhofstraße – Sammelbecken (`js/bahnhof.js`)

Außenstation APW-01 an der Bahnhofstraße (westlich des PW Talstraße, Begehungspunkt „PW Bahnhofstraße“):
unterirdisches Sammelbecken 8,00 × 5,00 m, nutzbare Tiefe 5,00 m (wie Bauwerksdatenblatt im PLS), Pumpensumpf mit
zwei Tauchmotorpumpen, Zulauf Druckrohr DN 300 mit Prallplatte, Notüberlauf DN 400, Schieberschacht, Schaltschrank,
Lüftung mit Aktivkohlefilter, Grundwassermessstelle, Lageplan im Bestandsordner.

- Deckel öffnen und mit Handlampe hineinsehen (Kamera unter der Öffnung, umsehen per Ziehen).
- Maße nachprüfen: Innenmaße (Laser), Loten (Schlammauflage ≈ 0,36 m), Wasserstand, Zulauf-/Überlaufhöhe, Wand-/Deckenstärke,
  Pumpensumpf, Grundwasserstand, Betonzustand (Abklopfen, Rückprallhammer).
- Zulauf/Ablauf prüfen: Zulauf begutachten, Füllversuch (Pumpen 120 s sperren) und Pumpversuch P1, Armaturen und Druck im Schieberschacht.
- Becken leerpumpen (Sohle, Ablagerungen und Pumpen sichtbar), kleine Arbeiten selbst (Zöpfe, Treibgut, Stopfbuchse),
  Aufträge an Fremdfirmen (Saugspülfahrzeug, Steigleiter, Aktivkohle, Bauwerksuntersuchung, Vermessung).
- „Kapazität bewerten“: eigene Werte und Empfehlung (reicht/Reinigung/Aufstockung/Anbau/Neubau) ins Protokoll – keine automatische Lösung.

## Missionsübersicht

Missionen sind nach Lernfeldern (Umwelttechnologe/-in für Abwasserbewirtschaftung) gruppiert und nummeriert
(`LERNFELDER`, `ZUORDNUNG` in `js/missionen.js`): 0 Freies Üben · LF 4: 4.1 Sammelbecken Bahnhofstraße prüfen ·
LF 6: 6.1–6.4 Störungskarten PW Talstraße, 6.5 Zufallskarte, 6.6 Werkstatt, 6.7 Störung bis Wiederinbetriebnahme,
6.8 PW Industriegebiet Ost: Förderstrom zu gering (Bernoulli/Anlagenkennlinie) ·
LF 12: 12.1 BHKW steht, 12.2 Faulturm kühlt aus · LF 15: 15.1 Stromfresser Gebläsestation, 15.2 Pegelmessung PW Talstraße unplausibel.

## Weihnachtsspiel „Weihnachtschaos in Schwierbach“ (`weihnachten/`)

Abgeschlossener Spielmodus für eine Unterrichtsstunde (ca. 45 Minuten) kurz vor den Ferien. Erreichbar über den roten
Knopf „🎄 Weihnachtsspiel“ in der 3D-Ansicht oder direkt unter `…/3d/weihnachten/`. Keine Wirkung auf Simulation,
Missionen oder Berichte. Läuft wie die 3D-Ansicht ohne Build und ohne Internet (three.js aus `../vendor/`).

| Spiel | Dauer | Inhalt |
|-------|-------|--------|
| 🎁 Geschenke am Rechen | 75 s | Rechengreifer fischt Geschenke und Feuchttücher aus dem Zulaufgerinne, Kohle meiden, Kombo ×2/×3, Jupps Gummistiefel als Bonus |
| 🍷 Glühweinwelle im Pumpwerk | 90 s | Pegel im PW Talstraße per FU (P-001) und Zuschaltung P-002 im Sollbereich 1,20–2,00 m halten; angekündigte Zulaufwellen, Notüberlauf ab 2,80 m, Trockenlauf unter 0,30 m |
| 🐦 Möwenalarm an der Nachklärung | 60 s | Möwen mit Schneebällen von den Lebkuchen fernhalten, Bonus für Trefferquote und gerettete Lebkuchen, Schlitten nicht treffen |
| 🗼 Geschenketurm am Faulturm | max. 90 s | Stapelspiel, Überstand fällt ab, Bonus für genaue Treffer und für mehr als 20 m (Faulturmhöhe) |

Jedes Spiel darf beliebig oft gespielt werden; es zählt der Bestwert je Spiel, die Summe ergibt die Gesamtpunktzahl.
Der Spielstand liegt im Browser (`localStorage`), Name und Klasse werden beim ersten Start abgefragt.

**Bestenliste ohne Server:** Am Ende speichern die Schülerinnen und Schüler über „⬇ Ergebnis speichern“ eine Datei
`Weihnachtsspiel_<Klasse>_<Name>.json` und legen sie im Klassenordner (IServ) ab. Klappt der Download nicht, gibt es
„Code kopieren“ als Ausweg. Die Lehrerseite `weihnachten/auswertung.html` liest beliebig viele Dateien per Drag-and-drop
oder Dateiauswahl ein (funktioniert auch per Doppelklick direkt von der Festplatte), zeigt die Bestenliste mit Klassenfilter,
die Auszeichnungen und startet eine **Siegerehrung** im Vollbild (Klick/Leertaste = nächste Folie, Trommelwirbel vor jedem Namen).
CSV-Export für die Notenliste ist dabei. Mehrere Dateien derselben Person: Es zählt die mit den meisten Punkten.

Auszeichnungen: Platz 1–3 (Goldener Rechen, Silberner Schieber, Bronzene Pumpe), je Spiel der Bestwert (Goldener Greifer,
Pegelflüsterer/in, Möwenschreck, Turmbaumeister/in), Fleißigste Klärwerkself (meiste Runden) und fünf Abzeichen aus dem Spiel
(Jupps Stiefel, Kein Tropfen daneben, Schneeball-Scharfschütze/in, Millimeterarbeit, Höher als der Faulturm).

Jede Datei trägt eine Prüfsumme (`ergebnis.js`). Von Hand veränderte Dateien oder unmögliche Punktzahlen markiert die
Lehrerseite mit ⚠ und wertet sie erst nach Freigabe. Das erschwert Schummeln, verhindert es aber nicht: Wer den Quelltext
liest oder den Browserspeicher bearbeitet, kann Punkte fälschen.

Vorschlag für den Ablauf: 5 min Einführung (Link verteilen, Namen eintragen), ca. 30 min spielen, Ergebnis speichern und
in den Klassenordner legen, 10 min Siegerehrung am Beamer.

| Datei | Inhalt |
|-------|--------|
| `weihnachten/index.html` | Spielseite: Anmeldung, Übersicht, Rahmen (Countdown, Punkte, Rundenende), Ton (standardmäßig aus) |
| `weihnachten/minispiele.js` | Die vier Minispiele und die Kulisse der Übersicht |
| `weihnachten/ergebnis.js` | Spiele, Abzeichen, Ergebnisdatei mit Prüfsumme, Prüfung (klassisches Skript, auch für die Lehrerseite) |
| `weihnachten/auswertung.html` | Lehrerseite: Einlesen, Bestenliste, Auszeichnungen, Siegerehrung, CSV |
