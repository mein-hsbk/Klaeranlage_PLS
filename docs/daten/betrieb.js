// Gemeinsame Betriebsdaten des virtuellen Betriebs „Kläranlage Schwierbach“.
// Wird von der Startseite, der Seite „Unser Betrieb“ und dem 3D-Modell gelesen.
// Bewusst eine JavaScript-Datei (kein JSON): So funktioniert sie auch, wenn die Seiten
// direkt von der Festplatte oder aus IServ geöffnet werden.
//
// Namen ändern: nur hier. Alle Seiten und die Missionen übernehmen die Änderung.
// Alle Personen und Firmen sind frei erfunden.

window.BETRIEB = {
  betreiber: {
    name: 'Abwasserbetrieb der Stadt Schwierbach',
    kurz: 'Abwasserbetrieb Schwierbach',
    form: 'Eigenbetrieb der Stadt Schwierbach',
    aufsicht: 'Stadtrat / Werkausschuss',
    aufgaben: 'Betrieb der Kläranlage Schwierbach, des städtischen Kanalnetzes, der Regenbecken und von drei Außenpumpwerken',
  },

  anlage: {
    name: 'Kläranlage Schwierbach',
    ausbau: '50.000 EW (Größenklasse 4)',
    zulauf: 'Q_TW 12.000 m³/d · Q_max 30.000 m³/d',
    verfahren: 'Rechen, Sandfang, Vorklärung, Ausgleichsbecken, Belebung mit Nitrifikation/Denitrifikation, Simultanfällung, Nachklärung, Faulung mit BHKW',
    vorfluter: 'Schwierbach',
    ueberwachungswerte: 'CSB 75 · BSB₅ 15 · NH₄-N 10 · N_ges 18 · P_ges 1,0 · AFS 15 (mg/L)',
    aussenstationen: [
      'APW-01 Pumpwerk Bahnhofstraße mit Sammelbecken',
      'Abwasserpumpwerk Talstraße',
      'APW-02 Pumpwerk Industriegebiet Ost',
    ],
  },

  // Abteilungen in der Reihenfolge des Organigramms
  abteilungen: [
    { id: 'klaerwerk', name: 'Klärwerk', farbe: '#2e86de' },
    { id: 'labor', name: 'Labor', farbe: '#8e44ad' },
    { id: 'technik', name: 'Technische Dienste', farbe: '#e67e22' },
    { id: 'kanal', name: 'Kanal & Pumpwerke', farbe: '#16a085' },
  ],

  personen: [
    {
      id: 'kaya', name: 'Miriam Kaya', titel: 'Dipl.-Ing.', funktion: 'Betriebsleiterin', ebene: 'leitung',
      kuerzel: 'KAY', durchwahl: '100',
      aufgaben: ['Leitung des Abwasserbetriebs', 'Gewässerschutzbeauftragte', 'Behördenkontakt, Erlaubnisbescheid', 'Wirtschaftsplan, Investitionen, Umbauten'],
      notiz: 'Möchte Entscheidungen begründet und mit Zahlen sehen. Schreibt kurze, sachliche E-Mails.',
    },
    {
      id: 'lindemann', name: 'Petra Lindemann', funktion: 'Verwaltung', ebene: 'stab',
      kuerzel: 'LIN', durchwahl: '101',
      aufgaben: ['Einkauf und Bestellungen', 'Rechnungen, Gebühren', 'Personal, Ausbildungsverträge'],
      notiz: 'Braucht für jede Bestellung Artikelnummer, Menge und Kostenstelle.',
    },
    {
      id: 'wiechert', name: 'Thomas Wiechert', funktion: 'Abwassermeister, Leitung Klärwerk', abteilung: 'klaerwerk',
      kuerzel: 'WIE', durchwahl: '110', ausbilder: true,
      aufgaben: ['Schichtplan und Schichtbuch', 'Arbeitsaufträge im Klärwerk', 'Ausbilder der Auszubildenden'],
      notiz: 'Erwartet nach jedem Einsatz eine Meldung: Befund, Ursache, Maßnahme.',
    },
    {
      id: 'demir', name: 'Aylin Demir', funktion: 'Umwelttechnologin für Abwasserbewirtschaftung', abteilung: 'klaerwerk',
      kuerzel: 'DEM', durchwahl: '111',
      aufgaben: ['Leitwarte', 'Faulung, Gasstrecke und BHKW', 'Energiebeauftragte'],
      notiz: 'Behält den Energieverbrauch im Blick und fragt gern nach der Kennzahl.',
    },
    {
      id: 'becker', name: 'Jonas Becker', funktion: 'Umwelttechnologe für Abwasserbewirtschaftung', abteilung: 'klaerwerk',
      kuerzel: 'BEC', durchwahl: '112',
      aufgaben: ['Belebung und Nachklärung', 'Kontrollgänge', 'Sicherheitsbeauftragter'],
      notiz: 'Ansprechpartner für Unterweisungen und persönliche Schutzausrüstung.',
    },
    {
      id: 'wolff', name: 'Elena Wolff', funktion: 'Chemotechnikerin, Laborleitung', abteilung: 'labor',
      kuerzel: 'WOL', durchwahl: '120',
      aufgaben: ['Selbstüberwachung', 'Betriebstagebuch', 'Probenahme und Analytik'],
      notiz: 'Achtet auf saubere Probenahme und vollständige Protokolle.',
    },
    {
      id: 'brandt', name: 'Jan Brandt', funktion: 'Werkstattmeister (Industriemechanik)', abteilung: 'technik',
      kuerzel: 'BRA', durchwahl: '140',
      aufgaben: ['Instandhaltung und Werkstatt', 'Ersatzteile und Lager', 'Koordination von Fremdfirmen'],
      notiz: 'Direkt und praktisch. Will wissen, was kaputt ist und was es kostet.',
    },
    {
      id: 'nowak', name: 'Lukas Nowak', funktion: 'Industriemechaniker', abteilung: 'technik',
      kuerzel: 'NOW', durchwahl: '141',
      aufgaben: ['Pumpen und Armaturen', 'Gebläse', 'Wartung nach Plan'],
      notiz: 'Kennt jede Pumpe der Anlage von innen.',
    },
    {
      id: 'rossi', name: 'Marco Rossi', funktion: 'Elektroniker für Betriebstechnik', abteilung: 'technik',
      kuerzel: 'ROS', durchwahl: '130',
      aufgaben: ['Mess-, Steuer- und Regeltechnik', 'Leittechnik und Fernwirktechnik', 'Verantwortliche Elektrofachkraft'],
      notiz: 'Fragt immer zuerst nach dem Messwert und der Messkette.',
    },
    {
      id: 'vogt', name: 'Katharina Vogt', funktion: 'Netzmeisterin', abteilung: 'kanal',
      kuerzel: 'VOG', durchwahl: '150',
      aufgaben: ['Kanalnetz und Regenbecken', 'Außenpumpwerke', 'Bauwerksprüfungen'],
      notiz: 'Plant langfristig: Starkregen, Kapazität, Sanierung.',
    },
    {
      id: 'yilmaz', name: 'Mehmet Yılmaz', funktion: 'Umwelttechnologe für Abwasserbewirtschaftung', abteilung: 'kanal',
      kuerzel: 'YIL', durchwahl: '151',
      aufgaben: ['Pumpwerke Talstraße, Bahnhofstraße, Industriegebiet Ost', 'Rufbereitschaft', 'Personalrat'],
      notiz: 'Meldet Auffälligkeiten aus dem Netz meist als Erster.',
    },
  ],

  auszubildende: {
    name: 'Auszubildende',
    funktion: 'Umwelttechnolog*innen für Abwasserbewirtschaftung, 1. bis 3. Ausbildungsjahr',
    text: 'Das seid ihr. Ihr durchlauft alle Abteilungen und bekommt eure Aufträge von den Personen, die dort zuständig sind.',
    durchwahl: '160',
  },

  extern: [
    { name: 'Untere Wasserbehörde des Kreises', rolle: 'Überwachung, Erlaubnisbescheid' },
    { name: 'Stadtwerke Schwierbach GmbH', rolle: 'Stromlieferung' },
    { name: 'Pumpenservice Rhein-Ruhr', rolle: 'Pumpentausch, Service, Inbetriebnahme' },
    { name: 'Ingenieurbüro für Bauwerke und Planung', rolle: 'Bauwerksuntersuchung, Planung von Umbauten' },
    { name: 'Akkreditiertes Fremdlabor', rolle: 'Vergleichsmessungen, behördliche Proben' },
    { name: 'Klärschlammverwerter', rolle: 'Abfuhr und Verwertung des entwässerten Schlamms' },
    { name: 'Sicherheitstechnischer Dienst', rolle: 'Fachkraft für Arbeitssicherheit, Betriebsmedizin' },
  ],

  // Wer erteilt welche Mission im 3D-Modell (Schlüssel = Missions-ID aus 3d/js/missionen.js)
  auftraggeber: {
    frei: 'wiechert',
    bhf: 'vogt',
    pw_K1: 'wiechert', pw_K2: 'wiechert', pw_K3: 'wiechert', pw_K4: 'wiechert', pw_zufall: 'wiechert',
    pw_werkstatt: 'brandt', pw_komplett: 'brandt',
    ost_bernoulli: 'kaya',
    bhkw: 'demir', heizung: 'demir', geblaese: 'demir',
    pegel: 'rossi',
  },

  // Wer meldet Auffälligkeiten in den Auftragstexten (statt „ein Kollege“)
  melder: { pumpwerk: 'yilmaz' },

  // Schwarzes Brett auf der Startseite: neueste Meldung zuerst
  brett: [
    { datum: '09.12.', von: 'kaya', titel: 'Abnahme PW Industriegebiet Ost', text: 'Nach Pumpentausch und Relining der Druckleitung DL-02 fördert P-001 weniger als ausgelegt. Bitte Messreihe aufnehmen, Ergebnis an mich.' },
    { datum: '05.12.', von: 'vogt', titel: 'Starkregenvorsorge', text: 'Sammelbecken Bahnhofstraße wird auf seine Speicherkapazität geprüft. Termin mit dem Ingenieurbüro folgt.' },
    { datum: '01.12.', von: 'becker', titel: 'Unterweisung Gaswarngeräte', text: 'Jährliche Unterweisung für alle, die in Schächten und am Faulturm arbeiten. Teilnahme bitte im Unterweisungsnachweis bestätigen.' },
  ],
};

// Hilfsfunktion: Person über ihre ID finden
window.BETRIEB.person = (id) => window.BETRIEB.personen.find((p) => p.id === id) || null;
