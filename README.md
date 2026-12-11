# CB Kollinger Metallbau – Karriereseite

Recruiting-Landingpage der **CB Kollinger Metallbau GmbH**, Hawangen (87749).
Ausgeschriebene Stelle: **Betriebsschlosser (m/w/d)** – und ausschließlich diese.
Keine weiteren Positionen, keine Initiativbewerbung, keine Verlinkung auf andere
Vakanzen (auch der Footer verlinkt bewusst nur auf `kollinger.de`, nicht auf die
Karriereseite der Website mit den übrigen Stellen).

Aufbau 1:1 wie die Referenz `saviold.github.io/alwa-gmbh/`:
Topbar → Hero → Trust-Band → Stelle → Benefits → Ablauf → Mid-CTA →
Bewerbungsformular → FAQ → Footer, dazu der Sticky-CTA auf dem Handy.

## Inhalt

- `index.html` – die komplette Seite (self-contained, kein Build-Schritt)
- `bilder/kollinger-logo.png` – Original-Logo, unverändert von kollinger.de übernommen
- `bilder/` – hier das Bildmaterial ablegen (siehe `bilder/HIER-BILDER-ABLEGEN.txt`)
- `favicon.ico` – Favicon von kollinger.de
- `.nojekyll` – GitHub Pages liefert die Dateien 1:1 aus

## Live schalten (GitHub Pages)

1. Repo → **Settings → Pages** → Source: **Deploy from a branch**, Branch: `main` / `/ (root)`
2. Nach ein paar Minuten erreichbar unter
   `https://saviold.github.io/CB-Kollinger-Metallbau-GmbH/`

## CI

Farben und Schriften stecken **ausschließlich** im `:root`-Block oben in
`index.html`.

```css
--brand-900:#002b53;  /* Navy, aus dem Original-Logo ausgelesen    */
--accent:#219bd8;     /* Blau, aus dem Original-Logo ausgelesen    */
--brand:#00407e;      /* Navy der Website (Primär-Buttons)          */
--steel:#5b6f84;      /* Blaugrau                                   */
--bg-soft:#f2f5f8;    /* helles Blaugrau für Flächen               */
--f-display / --f-body: "Source Sans 3", "Segoe UI", Frutiger, …
```

- Blau-graues Design: Navy und Logo-Blau als Markenfarben, Flächen und
  Sekundärtext in Blaugrau.
- Schrift: kollinger.de setzt keine Webfont, sondern den Systemstack
  `Segoe UI, Frutiger, …`. Damit die Seite auf allen Geräten gleich aussieht,
  ist **Source Sans 3** vorangestellt (humanistische Grotesk im Stil von
  Frutiger); der Website-Stack bleibt als Fallback dahinter.
- Das Logo ist dunkel auf transparent. Auf dunklen Flächen (Hero, Footer)
  sitzt es deshalb unverändert auf einer weißen Plakette – nicht eingefärbt,
  nicht nachgebaut. Auf dem Handy entfällt die Hero-Plakette, weil das Logo
  schon in der Topbar steht und der Bewerben-Button so ohne Scrollen sichtbar
  bleibt.

## Inhalte – Quellen

- Aufgaben, Muss-/Soll-Kriterien, Rahmenbedingungen: Recruiting-Briefing
  vom 08.12.2026 (Kandidatenprofil Betriebsschlosser)
- Benefits: offizielle Stellenanzeige Betriebsschlosser auf kollinger.de
  (Attraktive Vergütung, unbefristet, Weihnachts- und Urlaubsgeld, JobRad,
  betriebliche Altersvorsorge, CB-Gruppe) + Briefing (30 Tage Urlaub,
  39,5 Std./Woche)
- Firmendaten, Adresse, Telefon, `personal@kollinger.de`, Impressum,
  Datenschutz: kollinger.de

## Vorfilterung (Screening)

Fünf Fragen, **eine pro Schritt**, danach die Kontaktdaten (6 Schritte).
Eine Stellenauswahl gibt es nicht, weil es nur die eine Stelle gibt.

| # | Frage | Kategorie | Erfüllt bei |
|---|-------|-----------|-------------|
| 1 | Ausbildung | **Pflicht** | Abgeschlossene technische Ausbildung **und** mind. 3 Jahre Berufserfahrung |
| 2 | Erfahrung in der Instandhaltung | **Pflicht** | Fehler selbstständig finden und beheben |
| 3 | Gebäude & Haustechnik | **Pflicht** | Bereitschaft, auch Gebäude und Haustechnik zu betreuen |
| 4 | Deutschkenntnisse | **Pflicht** | Muttersprache oder verhandlungssicher (C1–C2) |
| 5 | Hydraulik, Pneumatik, Elektrotechnik | optional | Kenntnisse in mindestens einem Bereich |

**Logik**

- **Pflichtfrage nicht erfüllt** → Bewerbung endet sofort. Freundlicher
  Abschlusshinweis, keine weiteren Schritte, **nichts wird an den Kompass
  gesendet**. Es werden bewusst keine anderen Stellen angeboten.
- **Optionale Frage nicht erfüllt** → Bewerber kommt normal weiter, die
  Antwort wird übertragen und im Feld `nicht_erfuellt` markiert.

Konfiguration im `<script>` am Seitenende:

```js
var QUESTIONS = [
  { field:"ausbildung", label:"Ausbildung + 3 Jahre Erfahrung", pflicht:true },
  …
];
```

Eine Frage auf optional stellen: `pflicht:false`. Welche Antwort als
„erfüllt“ gilt, steht direkt am Radio-Input als `data-ok="1"`.

Im Browser geprüft – jede einzelne Antwortoption:

| Frage | A | B | C | D |
|-------|---|---|---|---|
| Ausbildung | weiter | K.-o. | K.-o. | – |
| Instandhaltung | weiter | K.-o. | K.-o. | – |
| Gebäude & Haustechnik | weiter | K.-o. | – | – |
| Deutsch | weiter | weiter | K.-o. | K.-o. |
| Hydraulik/Pneumatik/Elektrik | weiter | weiter | weiter + markiert | – |

**Nur berufsbezogene Kriterien (AGG):** keine Fragen zu Alter, Herkunft,
Gesundheit, Religion oder Familienstand. Deutsch C1 ist im Briefing
tätigkeitsbezogen begründet (Telefonate mit Herstellern, technische
Unterlagen, Dokumentation).

**Kein Lebenslauf-Upload, keine Dateianhänge** – bewusst nicht vorgesehen.

## Mobile Laufruhe

Beim Schrittwechsel passiert ausschließlich ein Klassenwechsel. Es gibt
**kein** `window.scrollTo`, **kein** `scrollIntoView`, **kein** `focus()`,
keinen Reload und keinen Hash-Sprung. Der Formularcontainer hat eine feste
Mindesthöhe (`--form-min` 530 px Desktop / `--form-min-mobile` 430 px), die
auch in der Mobile-Query gesetzt bleibt – alle Schritte inklusive
Bestätigung und K.-o.-Hinweis sind exakt gleich hoch, der Weiter-Button
steht immer an derselben Stelle.

Nachgemessen im Browser (Chromium, Touch-Emulation, Taps per Koordinate –
also ohne dass das Testwerkzeug selbst scrollt), von Frage 1 bis zur
Bestätigung inkl. Zurück/Weiter:

| Viewport | scrollY | Karten-Position | Formularhöhe | Weiter-Button | Karte + Topbar |
|----------|---------|-----------------|--------------|---------------|----------------|
| 320 × 568 (iPhone SE 1) | konstant | konstant | 430 px | fix | 554 px ≤ 568 |
| 360 × 640 (Android) | konstant | konstant | 430 px | fix | 553 px |
| 375 × 667 (iPhone SE 3) | konstant | konstant | 430 px | fix | 553 px |
| 390 × 664 (iPhone 13) | konstant | konstant | 430 px | fix | 554 px |
| 412 × 839 (Pixel 7) | konstant | konstant | 430 px | fix | 553 px |
| 1440 × 900 (Desktop) | konstant | konstant | 530 px | fix | 664 px |

Jeder Schritt passt damit auch auf dem kleinsten iPhone vollständig ins Bild.
Auf dem Handy stehen im Kontakt-Schritt die Feldbezeichnungen als
Platzhalter im Feld (für Screenreader bleiben die Labels erhalten) – das
spart rund 80 px.

## Ländle Kompass

Bewerbungen gehen in den Ländle Kompass (Anrufliste):

```
https://recruiting.laendle-digital.com/api/eingang/ek_w11NSmCO25hZ8tN6xYDAWunA61UtJK2F
```

Gesendet wird **nur** bei vollständiger, qualifizierter Bewerbung.
K.-o.-Abbrüche verlassen die Seite nie.

**Feldnamen vorab geprüft:** Der Eingang erkennt `vorname`, `nachname`,
`telefon` und `email` als Standardfelder (über seine Validierungsmeldungen
ermittelt). Er akzeptiert zusätzlich Aliase wie `name`, `firstName`,
`phone` oder `telefonnummer` – deshalb gehen ausschließlich die vier
Einzelfelder raus, **kein** kombiniertes `name`/`fullname`/
`vollstaendiger_name`. So kann der Name nicht doppelt erscheinen. Alles
Weitere landet als Zusatzfeld.

Payload – jedes Feld genau einmal:

```json
{
  "vorname": "Max",
  "nachname": "Mustermann",
  "telefon": "0151 23456789",
  "email": "max.mustermann@beispiel.de",
  "stelle": "Betriebsschlosser (m/w/d)",
  "ausbildung": "Abgeschlossene technische Ausbildung und mindestens 3 Jahre Berufserfahrung",
  "instandhaltung": "Viel Erfahrung – Fehler finde und behebe ich selbstständig",
  "gebaeude_haustechnik": "Ja, die Betreuung von Gebäuden und Haustechnik gehört für mich dazu",
  "deutschkenntnisse": "Verhandlungssicher (C1-C2)",
  "hydraulik_pneumatik_elektrik": "Nein, bisher keine Kenntnisse",
  "nicht_erfuellt": "Hydraulik/Pneumatik/Elektrotechnik (optional, nicht erfüllt)",
  "datum": "11.12.2026",
  "datenschutz": "Ja (Einwilligung mit Absenden, Art. 6 Abs. 1 lit. a DSGVO)",
  "quelle": "Karriereseite CB Kollinger",
  "seite": "https://…"
}
```

`nicht_erfuellt` ist `"–"`, wenn alle Antworten passen. `seite` enthält
die vollständige URL inkl. UTM-/fbclid-Parametern aus der Anzeige.

**Fehlerbehandlung:** CORS ist am Eingang offen (`*`). Lehnt der Kompass
eine Eingabe ab (HTTP 400, z. B. ungültige Telefonnummer), zeigt das
Formular seine Meldung an und der Bewerber kann korrigieren. Nur bei einem
Netzwerk-/CORS-Fehler wird einmal als einfacher Request nachgesendet
(`no-cors`, `text/plain` – der Eingang liest den JSON-Body auch so).

**Testeintrag (11.12.2026):** Eine Bewerbung über die echte Seite
abgeschickt – Name „Test“ / „Karriereseite – bitte löschen“, Telefon
`0151 00000000`, E-Mail `test@example.com`. Der Kompass hat beim ersten
Versuch angenommen (kein Nachsenden, Erfolgsansicht). **Bitte in der
Anrufliste löschen.**

## Bildmaterial

- `bilder/kollinger-logo.png` – Original-Logo (378 × 189 px, von kollinger.de)
- `bilder/hero.jpg` – wird **automatisch** als Hero-Foto geladen, sobald die
  Datei im Repo liegt. Bis dahin zeigt der Hero den CI-Verlauf mit
  technischem Raster.

## Noch zu prüfen

- **Mindestens 3 Jahre Berufserfahrung** ist laut Briefing ein *Vorschlag
  zur abschließenden Abstimmung*. Aktuell K.-o.; soll es lockerer werden,
  bei Frage 1 Option B `data-ok="1"` ergänzen.
- **Führerschein Klasse B** ist im Briefing „noch zu bestätigen“ und wird
  deshalb **nicht** abgefragt. Nach Bestätigung kann er als sechste Frage
  dazukommen (dann Frage 5 und 6 prüfen – max. 5 Fragen sind Vorgabe;
  ggf. die optionale Frage 5 dafür tauschen).
- **Suchradius, Gehaltsrahmen, Eintrittstermin, Arbeitszeitmodell** sind
  laut Briefing noch offen – daher keine Anfahrts- oder Gehaltsfrage und
  keine Angaben dazu auf der Seite.
- **Analytics:** Das Snippet am Seitenende (`analytics.laendle-digital.com`,
  `data-website-id="cb_kollinger_metallbau"`) folgt der Referenzseite – die
  ID muss im Analytics angelegt sein.
- **E-Mail-Benachrichtigung** (Web3Forms wie bei ALWA) ist nicht eingebaut,
  weil für CB Kollinger kein Access Key vorliegt. Bei Bedarf Key liefern.
