# CB Kollinger Metallbau – Karriereseite

Recruiting-Landingpage der **CB Kollinger Metallbau GmbH**, Hawangen (87749).
Ausgeschrieben sind genau **zwei Stellen** – und ausschließlich diese:

- **Betriebsschlosser (m/w/d)**
- **Industrielackierer / Pulverbeschichter (m/w/d)**

Keine weiteren Positionen, keine Initiativbewerbung, kein „Sonstiges“, keine
Verlinkung auf andere Vakanzen (auch der Footer verlinkt bewusst nur auf
`kollinger.de`, nicht auf die Karriereseite der Website mit den übrigen
Stellen).

Aufbau 1:1 wie die Referenz `saviold.github.io/alwa-gmbh/`:
Topbar → Hero → Trust-Band → Stellen → Benefits → Ablauf → Mid-CTA →
Bewerbungsformular → FAQ → Footer, dazu der Sticky-CTA auf dem Handy.

## Inhalt

- `index.html` – die komplette Seite (self-contained, kein Build-Schritt)
- `bilder/kollinger-logo.png` – Original-Logo, unverändert von kollinger.de übernommen
- `bilder/` – Fotos für Hero, Stellen-Karten und Benefit-Bereich (alle von kollinger.de, siehe „Bildmaterial“)
- `favicon.ico` – Favicon von kollinger.de
- `creatives/` – Meta-Ads-Creatives, Facebook-Profil- und Titelbild (siehe unten)
- `.nojekyll` – GitHub Pages liefert die Dateien 1:1 aus

## Live

`https://saviold.github.io/CB-Kollinger-Metallbau-GmbH/` (GitHub Pages, Branch `main`)

**Deeplinks für die Anzeigen** – Hero wird auf die Stelle getextet, die
Stellenauswahl im Formular entfällt (ein Schritt weniger):

```
https://saviold.github.io/CB-Kollinger-Metallbau-GmbH/?stelle=betriebsschlosser
https://saviold.github.io/CB-Kollinger-Metallbau-GmbH/?stelle=industrielackierer
```

UTM-Parameter können einfach angehängt werden (`&utm_source=…`). Als
Kurzformen gehen auch `?stelle=schlosser` bzw. `?stelle=lackierer` oder
`?stelle=pulverbeschichter`. Ohne Parameter fragt das Formular zuerst,
für welche der beiden Stellen man sich bewirbt. Der Button „Jetzt als …
bewerben“ in einer Stellenkarte setzt die Stelle ebenfalls fest.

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

- **Betriebsschlosser:** Recruiting-Briefing vom 08.12.2026 (Aufgaben,
  Muss-/Soll-Kriterien, Rahmenbedingungen) und offizielle Stellenanzeige auf
  kollinger.de (Benefits: attraktive Vergütung, Weihnachts- und Urlaubsgeld,
  JobRad, betriebliche Altersvorsorge, CB-Gruppe).
- **Industrielackierer / Pulverbeschichter:** Recruiting-Briefing vom
  08.12.2026 und offizielle Stellenanzeige auf kollinger.de (Benefits:
  unbefristet, 30 Tage Urlaub, JobRad, Kantine mit wechselnden Gerichten
  inkl. Frühstücksangebot, flache Hierarchien, hohe Eigenverantwortung).
- **Onboarding-Gespräch mit dem Kunden (11.12.2026):**
  - Betriebsschlosser: Einzelperson mit eigener Werkstatt, plant alles
    selbstständig ein, kein fester Tagesablauf, Austausch mit
    Abteilungsleitern, Einkauf und Servicetechnikern, normale Arbeitszeiten,
    keine Rufbereitschaft, kein Wochenenddienst.
  - Industrielackierer: Zweischichtbetrieb mit festen Arbeitszeiten,
    verkettete Anlage, rund 7 Mitarbeitende am Band, das Band gibt das Tempo
    vor.
  - Firma: seit 54 Jahren, nur einmal Kurzarbeit (Corona), immer Arbeit,
    ehrliche und direkte Kommunikation, steht zu den Mitarbeitenden,
    „klein, aber fein“.
  Umgesetzt als „Dein Alltag“-Box in jeder Stellenkarte, im Trust-Band,
  im Benefit-Bereich, in den FAQ und in den Hero-Texten der Deeplinks.
- Firmendaten, Adresse, Telefon, `personal@kollinger.de`, Impressum,
  Datenschutz: kollinger.de

Im Benefit-Bereich stehen nur Punkte, die für **beide** Stellen belegt sind
bzw. für den ganzen Standort gelten (unbefristet, 30 Tage Urlaub, JobRad,
Kantine) bzw. aus dem Onboarding stammen (krisenfest, ehrlich und direkt,
klein, aber fein). Weihnachts-/Urlaubsgeld und
Altersvorsorge stehen nur in der Anzeige für Betriebsschlosser und deshalb
nur als Tags in dieser Stellenkarte (siehe „Noch zu prüfen“).

## Vorfilterung (Screening)

Ablauf: **Stellenauswahl** (entfällt bei Deeplink/Kartenklick) → **fünf
Fragen der gewählten Stelle**, eine pro Schritt → Kontaktdaten. Also 7
Schritte, mit Deeplink 6. Jede Stelle hat ihren eigenen Fragensatz.

### Betriebsschlosser (m/w/d)

| # | Frage | Kategorie | Erfüllt bei |
|---|-------|-----------|-------------|
| 1 | Ausbildung | **Pflicht** | Abgeschlossene technische Ausbildung **und** mind. 3 Jahre Berufserfahrung |
| 2 | Erfahrung in der Instandhaltung | **Pflicht** | Fehler selbstständig finden und beheben |
| 3 | Gebäude & Haustechnik | **Pflicht** | Bereitschaft, auch Gebäude und Haustechnik zu betreuen |
| 4 | Deutschkenntnisse | **Pflicht** | Muttersprache oder verhandlungssicher (C1–C2) |
| 5 | Hydraulik, Pneumatik, Elektrotechnik | optional | Kenntnisse in mindestens einem Bereich |

### Industrielackierer / Pulverbeschichter (m/w/d)

| # | Frage | Kategorie | Erfüllt bei |
|---|-------|-----------|-------------|
| 1 | Ausbildung | **Pflicht** | Ausbildung als Lackierer bzw. in der Beschichtungstechnik **und** mind. 2 Jahre Berufserfahrung |
| 2 | Erfahrung in der Beschichtung | **Pflicht** | Industriell an Metallbauteilen inkl. eigener Qualitätsprüfung – **oder** Lackiererfahrung aus Handwerk/Fahrzeug (im Wert als „Übertragbarkeit prüfen“ markiert) |
| 3 | Früh- und Spätschicht | **Pflicht** | Dauerhaft beide Schichten, Arbeitsplatz zu beiden Zeiten zuverlässig erreichbar |
| 4 | Deutschkenntnisse | **Pflicht** | Mindestens B2 (Muttersprache, C1–C2 oder B2) |
| 5 | Pulverbeschichtung | optional | Erfahrung von Hand oder an Automatikanlagen |

Zu Frage 2: Das Briefing sagt ausdrücklich, dass handwerkliche
Lackiererfahrung nicht automatisch ausscheidet, sondern auf Übertragbarkeit
geprüft wird. Deshalb kommt Antwort B weiter; der übertragene Wert lautet
„Lackiererfahrung vor allem im Handwerk oder an Fahrzeugen (Übertragbarkeit
auf industrielle Metallbeschichtung prüfen)“, damit das im Kompass sofort
auffällt.

### Logik

- **Pflichtfrage nicht erfüllt** → Bewerbung endet sofort. Freundlicher
  Abschlusshinweis, keine weiteren Schritte, **nichts wird an den Kompass
  gesendet**. Es wird bewusst **nicht** die andere Stelle angeboten.
- **Optionale Frage nicht erfüllt** → Bewerber kommt normal weiter, die
  Antwort wird übertragen und im Feld `nicht_erfuellt` markiert.

Konfiguration im `<script>` am Seitenende (`JOBS`):

```js
var JOBS = {
  betriebsschlosser: {
    title: "Betriebsschlosser (m/w/d)",
    webhook: "https://recruiting.laendle-digital.com/api/eingang/ek_w11N…",
    questions: [
      { field:"ausbildung", label:"Ausbildung + 3 Jahre Erfahrung", pflicht:true },
      …
    ]
  },
  industrielackierer: { … }
};
```

Eine Frage auf optional stellen: `pflicht:false`. Welche Antwort als
„erfüllt“ gilt, steht direkt am Radio-Input als `data-ok="1"`. Die
Frage-Schritte im HTML tragen `data-job="betriebsschlosser"` bzw.
`data-job="industrielackierer"`.

Im Browser geprüft – jede einzelne Antwortoption (Kompass dabei abgefangen,
es wurde nichts gesendet):

| Betriebsschlosser | A | B | C | D |
|-------------------|---|---|---|---|
| Ausbildung | weiter | K.-o. | K.-o. | – |
| Instandhaltung | weiter | K.-o. | K.-o. | – |
| Gebäude & Haustechnik | weiter | K.-o. | – | – |
| Deutsch | weiter | weiter | K.-o. | K.-o. |
| Hydraulik/Pneumatik/Elektrik | weiter | weiter | weiter + markiert | – |

| Industrielackierer / Pulverbeschichter | A | B | C | D |
|----------------------------------------|---|---|---|---|
| Ausbildung | weiter | K.-o. | K.-o. | – |
| Beschichtung | weiter | weiter (markiert im Wert) | K.-o. | – |
| Früh-/Spätschicht | weiter | K.-o. | K.-o. | – |
| Deutsch | weiter | weiter | weiter | K.-o. |
| Pulverbeschichtung | weiter | weiter | weiter + markiert | – |

**Nur berufsbezogene Kriterien (AGG):** keine Fragen zu Alter, Herkunft,
Gesundheit, Religion oder Familienstand. Die im Briefing genannte
„tätigkeitsbezogene körperliche Eignung“ wird bewusst **nicht** abgefragt
(Gesundheitsfrage); die Stellenkarte beschreibt nur sachlich, dass die
Arbeit an Förderband und Kabine körperlich ist. Die Deutsch-Niveaus (C1 bzw.
B2) sind im Briefing tätigkeitsbezogen begründet.

**Kein Lebenslauf-Upload, keine Dateianhänge** – bewusst nicht vorgesehen.

## Mobile Laufruhe

Beim Schrittwechsel passiert ausschließlich ein Klassenwechsel. Es gibt
**kein** `window.scrollTo`, **kein** `scrollIntoView`, **kein** `focus()`,
keinen Reload und keinen Hash-Sprung. Der Formularcontainer hat eine feste
Mindesthöhe (`--form-min` 530 px Desktop / `--form-min-mobile` 430 px), die
auch in der Mobile-Query gesetzt bleibt – alle Schritte beider Stellen
inklusive Stellenauswahl, Bestätigung und K.-o.-Hinweis sind exakt gleich
hoch, der Weiter-Button steht immer an derselben Stelle.

Natürliche Höhe des höchsten Schritts (ohne Mindesthöhe gemessen): mobil
max. 424 px (≤ 430), Desktop 529 px (≤ 530).

Nachgemessen im Browser (Chromium, Touch-Emulation, Taps per Koordinate –
also ohne dass das Testwerkzeug selbst scrollt). Geprüft wurden beide
Stellen über die Stellenauswahl, beide per Deeplink, der Weg über den
Kartenbutton, ein Stellenwechsel mittendrin sowie Zurück/Weiter bis zur
Bestätigung:

| Viewport | scrollY | Karten-Position | Formularhöhe | Weiter-Button | Karte + Topbar |
|----------|---------|-----------------|--------------|---------------|----------------|
| 320 × 568 (iPhone SE 1) | konstant | konstant | 430 px | fix | passt |
| 360 × 640 (Android) | konstant | konstant | 430 px | fix | passt |
| 375 × 667 (iPhone SE 3) | konstant | konstant | 430 px | fix | passt |
| 390 × 664 (iPhone 13) | konstant | konstant | 430 px | fix | passt |
| 412 × 839 (Pixel 7) | konstant | konstant | 430 px | fix | passt |
| 1440 × 900 (Desktop) | konstant | konstant | 530 px | fix | passt |

Jeder Schritt passt damit auch auf dem kleinsten iPhone vollständig ins Bild.
Auf dem Handy stehen im Kontakt-Schritt die Feldbezeichnungen als
Platzhalter im Feld (für Screenreader bleiben die Labels erhalten).

## Ländle Kompass

Jede Stelle hat im Kompass ihre eigene Kachel und damit ihren eigenen Eingang:

| Stelle | Eingang |
|--------|---------|
| Betriebsschlosser (m/w/d) | `https://recruiting.laendle-digital.com/api/eingang/ek_w11NSmCO25hZ8tN6xYDAWunA61UtJK2F` |
| Industrielackierer / Pulverbeschichter (m/w/d) | `https://recruiting.laendle-digital.com/api/eingang/ek_WsJUNo8f8tWHbELKoeYncCsq1v8kfGae` |

Gesendet wird **nur** bei vollständiger, qualifizierter Bewerbung – genau
**ein** Request an den Eingang der gewählten Stelle. K.-o.-Abbrüche
verlassen die Seite nie.

**Feldnamen vorab geprüft** (an beiden Eingängen, über die
Validierungsmeldungen, ohne Eintrag): Der Kompass erkennt `vorname`,
`nachname`, `telefon` und `email` als Standardfelder. Er akzeptiert
zusätzlich Aliase wie `name`, `firstName`, `phone` oder `telefonnummer` –
deshalb gehen ausschließlich die vier Einzelfelder raus, **kein**
kombiniertes `name`/`fullname`/`vollstaendiger_name`. So kann der Name
nicht doppelt erscheinen. Die Stelle ergibt sich aus dem Eingang und wird
**nicht** zusätzlich als Feld geschickt. Alles Weitere landet als Zusatzfeld.

Payload Betriebsschlosser – jedes Feld genau einmal:

```json
{
  "vorname": "Max",
  "nachname": "Mustermann",
  "telefon": "0151 23456789",
  "email": "max.mustermann@beispiel.de",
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

Payload Industrielackierer / Pulverbeschichter:

```json
{
  "vorname": "Max",
  "nachname": "Mustermann",
  "telefon": "0151 23456789",
  "email": "max.mustermann@beispiel.de",
  "ausbildung": "Abgeschlossene Ausbildung als Lackierer bzw. in der Beschichtungstechnik und mindestens 2 Jahre Berufserfahrung",
  "beschichtung_metall": "Ja, industrielle Beschichtung von Metallbauteilen inkl. eigener Qualitätsprüfung",
  "schichtbereitschaft": "Ja, dauerhaft Früh- und Spätschicht – Arbeitsplatz zu beiden Schichtzeiten zuverlässig erreichbar",
  "deutschkenntnisse": "Gut (B2)",
  "pulverbeschichtung": "Nein, bisher keine Erfahrung mit Pulverbeschichtung",
  "nicht_erfuellt": "Erfahrung Pulverbeschichtung (optional, nicht erfüllt)",
  "datum": "11.12.2026",
  "datenschutz": "Ja (Einwilligung mit Absenden, Art. 6 Abs. 1 lit. a DSGVO)",
  "quelle": "Karriereseite CB Kollinger",
  "seite": "https://…"
}
```

`nicht_erfuellt` ist `"–"`, wenn alle Antworten passen. `seite` enthält
die vollständige URL inkl. `?stelle=`, UTM- und fbclid-Parametern aus der
Anzeige.

**Fehlerbehandlung:** CORS ist an beiden Eingängen offen (`*`). Lehnt der
Kompass eine Eingabe ab (HTTP 400, z. B. ungültige Telefonnummer), zeigt
das Formular seine Meldung an und der Bewerber kann korrigieren. Bei einem
Netzwerkfehler erscheint ein Hinweis mit `personal@kollinger.de`. Es wird
**nicht** automatisch nachgesendet – ging der Request durch und nur die
Antwort verloren, gäbe es sonst einen doppelten Lead.

**Testeinträge (11.12.2026)** – beide über die echte Seite abgeschickt,
Name „Test“ / „Karriereseite – bitte löschen“, E-Mail `test@example.com`.
**Bitte im Kompass löschen.**

- Betriebsschlosser: Telefon `0151 00000000`, ca. 08:19 Uhr, an `ek_w11N…`
- Industrielackierer / Pulverbeschichter: Telefon `0151 00000001`, ca.
  11:51 Uhr, an `ek_WsJU…`

Beide Male genau ein Request, vom Kompass angenommen (Erfolgsansicht, kein
Nachsenden). Vorname, Nachname, Telefon und E-Mail gingen je genau einmal
in ihrem eigenen Feld raus, kein `name`/`fullname`.

## Bildmaterial

Alle Fotos stammen von kollinger.de, wurden nur verkleinert/beschnitten und
für schnelles Laden komprimiert.

| Datei | Wo auf der Seite | Motiv |
|---|---|---|
| `kollinger-logo.png` | Topbar, Hero-Plakette, Footer | Original-Logo (378 × 189 px), unverändert |
| `hero-allgemein.jpg` | Hero ohne Deeplink | Team vor der Halle |
| `hero-betriebsschlosser.jpg` | Hero bei `?stelle=betriebsschlosser` | Biegezentrum |
| `hero-industrielackierer.jpg` | Hero bei `?stelle=industrielackierer` | Pulverbeschichtung (horizontal gespiegelt, damit der Mitarbeiter rechts neben dem Text steht) |
| `stelle-betriebsschlosser.jpg` | Kopfbild der Stellen-Karte Betriebsschlosser | Schweißen in der Werkstatt |
| `stelle-industrielackierer.jpg` | Kopfbild der Stellen-Karte Industrielackierer | Pulverbeschichtung |
| `standort-luftbild.jpg` | Benefit-Bereich „Warum CB Kollinger“ | Luftbild Standort Hawangen |
| `standort-halle.jpg` | Benefit-Bereich „Warum CB Kollinger“ | Blick in die Halle |

Das Hero-Foto wechselt wie bei der ALWA-Referenz mit dem Deeplink
(`HERO_IMG` im Skript am Seitenende). Lädt ein Foto nicht, bleibt der
CI-Verlauf stehen. Links liegt ein dunkler Verlauf über dem Foto, damit der
Text lesbar bleibt; auf dem Handy wird das Foto vollflächig abgedunkelt.
`hero-allgemein.jpg` ist zugleich das Vorschaubild beim Teilen (`og:image`).

**Foto tauschen:** neue Datei unter demselben Namen in `bilder/` ablegen
(Querformat, Motiv rechts). Bildausschnitt bei Bedarf über `pos` in
`HERO_IMG` bzw. `object-position` an den `<img>`-Tags anpassen.

## Meta-Creatives

**Absender ist der Fachkräftekompass, nicht die Firma.** Auf den Creatives,
dem Profil- und dem Titelbild steht weder „CB Kollinger“ noch das
Firmenlogo noch „Hawangen“. Ortsangabe nur „Raum Memmingen“. Die Fotos
stammen aus dem Betrieb (kollinger.de); auf dem Teamfoto sind die
„KOLLINGER“-Schriftzüge auf den Polos entfernt
(`_vorlage/img/team-ohne-schriftzug.jpg`). Luftbild und Gebäudeansichten
sind bewusst nicht verwendet.

Design 1:1 vom Fachkräftekompass (`der-fachkraefte-kompass.com`):
Nacht-Blau `#0F1B2D`, Hellblau `#7FA2F0`, Blau `#2B59C3`, Schrift Plus
Jakarta Sans, Pill-Badge, Kreisbahnen, Foto-Karte mit Rahmenversatz,
Chip „Neuer Treffer“, weiße Info-Karte, hellblauer Button. Wortlogo und
Bildzeichen unverändert von der Kompass-Seite (weiße Fassung wie im
dunklen Kopf der Seite).

Je Stelle **3 Varianten × 4 Formate** (PNG, exakte Pixelmaße):

| Format | Datei-Endung | Maße |
|---|---|---|
| Meta Feed 4:5 | `-feed-4x5-1080x1350.png` | 1080 × 1350 |
| Story / Reels 9:16 | `-story-9x16-1080x1920.png` | 1080 × 1920 (oben 260 px, unten 280 px frei für die Meta-Oberfläche) |
| Post 1:1 | `-post-1x1-1080x1080.png` | 1080 × 1080 |
| Querformat 1,91:1 | `-quer-1.91x1-1200x628.png` | 1200 × 628 |

| Variante | Betriebsschlosser | Industrielackierer / Pulverbeschichter |
|---|---|---|
| v1 | „Deine Werkstatt. Dein Plan.“ – Selbstständigkeit | „Pulverbeschichten. Ohne Nachtschicht.“ – feste Früh-/Spätschicht |
| v2 | „Rufbereitschaft am Wochenende? Hier nicht.“ – Freizeit | „Kein Einzelkämpfer-Job. Ein echtes Team.“ – Team an der Anlage |
| v3 | „Seit 54 Jahren verlässlich. Arbeit ist immer da.“ – Sicherheit | „Nur 1× Kurzarbeit in 54 Jahren.“ – Sicherheit |

Benefits je Stelle nur aus Anzeige bzw. Onboarding: Weihnachts-/Urlaubsgeld
und Altersvorsorge nur beim Betriebsschlosser. Die Kantine ist bewusst
**nicht** auf den Creatives und nicht in den Anzeigentexten.

Facebook (Seite des Fachkräftekompass):

- `creatives/facebook/facebook-profilbild-1080x1080.png` – Kompass-Bildzeichen
  zentriert, mit Rand, für den runden Zuschnitt
- `creatives/facebook/facebook-titelbild-1640x856.png` – Claim der
  Kompass-Seite, Inhalt komplett in der Safe-Zone 1092 × 616 (mittig),
  unten rechts frei

Übersichten: `creatives/uebersicht-betriebsschlosser.jpg`,
`creatives/uebersicht-industrielackierer.jpg`.

**Neu rendern:** `creatives/_vorlage/` enthält Vorlage, Fotos, Logos und
Schrift. `node genfk.js` (Creatives) bzw. `node brandfk.js` (Facebook) mit
Playwright; Texte stehen in `genfk.js`. Die Ausgabe landet in
`_vorlage/out-fk/` und muss danach wie oben benannt einsortiert werden.

## Noch zu prüfen

- **Mindest-Berufserfahrung** (3 Jahre Betriebsschlosser, 2 Jahre
  Industrielackierer) ist laut Briefing jeweils ein *Vorschlag zur
  abschließenden Abstimmung*. Aktuell K.-o.; soll es lockerer werden, bei
  Frage 1 der Stelle Option B `data-ok="1"` ergänzen.
- **Benefits je Stelle:** Weihnachts-/Urlaubsgeld und betriebliche
  Altersvorsorge stehen nur in der Anzeige Betriebsschlosser, die Kantine nur
  in der Anzeige Industrielackierer. Gelten sie für beide Stellen, können sie
  in den gemeinsamen Benefit-Bereich wandern. Die „Gleitzeit mit
  Kernarbeitszeit“ aus der Lackierer-Anzeige ist weggelassen – laut
  Briefing und Onboarding gilt Zweischichtbetrieb mit festen Arbeitszeiten.
- **Führerschein Klasse B** ist in beiden Briefings „noch zu bestätigen“ und
  wird deshalb **nicht** abgefragt.
- **Suchradius, Gehaltsrahmen, Eintrittstermin** sind laut Briefing noch
  offen – daher keine Anfahrts- oder Gehaltsfrage und keine Angaben dazu auf
  der Seite.
- **Analytics:** Das Snippet am Seitenende (`analytics.laendle-digital.com`,
  `data-website-id="cb_kollinger_metallbau"`) folgt der Referenzseite – die
  ID muss im Analytics angelegt sein.
- **E-Mail-Benachrichtigung** (Web3Forms wie bei ALWA) ist nicht eingebaut,
  weil für CB Kollinger kein Access Key vorliegt. Bei Bedarf Key liefern.
