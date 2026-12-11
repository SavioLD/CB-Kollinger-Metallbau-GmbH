// Rendert die Meta-Creatives im Fachkräftekompass-Design: 3 Varianten x 2 Stellen x 4 Formate, PNG in exakter Pixelgröße.
// Kein Firmenname, kein Firmenlogo – nur Fotos aus dem Betrieb (Teamfoto ohne Schriftzüge auf den Polos).
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const DIR = __dirname;
const OUT = path.join(DIR, 'out-fk');
fs.mkdirSync(OUT, { recursive: true });

const FORMATS = {
  feed: { key: 'feed', w: 1080, h: 1350, minPhoto: 380, bahnOut: 70,
    vars: { '--w': '1080px', '--h': '1350px', '--pad': '64px', '--h1': '92px', '--sub': '30px', '--eyebrow': '20px', '--check': '24px', '--cta': '32px', '--logoH': '40px', '--u': '1' } },
  story: { key: 'story', w: 1080, h: 1920, minPhoto: 470, micro: true, bahnOut: 90,
    vars: { '--w': '1080px', '--h': '1920px', '--pad': '64px', '--h1': '100px', '--sub': '33px', '--eyebrow': '21px', '--check': '26px', '--cta': '34px', '--logoH': '44px', '--u': '1' } },
  square: { key: 'square', w: 1080, h: 1080, minPhoto: 290, bahnOut: 60,
    vars: { '--w': '1080px', '--h': '1080px', '--pad': '54px', '--h1': '80px', '--sub': '26px', '--eyebrow': '17px', '--check': '21px', '--cta': '28px', '--logoH': '34px', '--u': '.85' } },
  landscape: { key: 'landscape', w: 1200, h: 628, two: true, hideSubAt: 46, bahnOut: 50,
    vars: { '--w': '1200px', '--h': '628px', '--pad': '40px', '--h1': '60px', '--sub': '20px', '--eyebrow': '13px', '--check': '16px', '--cta': '21px', '--logoH': '26px', '--rw': '450px', '--gap': '44px', '--u': '.6' } },
};

const BS = 'Betriebsschlosser (m/w/d) · Raum Memmingen';
const IL = 'Industrielackierer / Pulverbeschichter (m/w/d)';
const V = {
  'betriebsschlosser-v1': {
    eyebrow: BS,
    h1: 'Deine Werkstatt.', hl: 'Dein Plan.',
    sub: 'Eigene Werkstatt, kein starrer Tagesablauf – du planst die Instandhaltung <b>selbst</b>.',
    img: 'slider-karriere-2-biegezentrum_2x.jpg', pos: { def: '80% 50%', landscape: '82% 50%' },
    chip: ['Neuer Treffer', 'Betriebsschlosser · unbefristet'], chipPos: { def: 'tr' },
    card: ['bell', 'Keine Rufbereitschaft.', 'Kein Wochenenddienst.'], cardPos: { def: 'bl' },
    checks: ['Unbefristet', '30 Tage Urlaub', 'Weihnachts- & Urlaubsgeld'],
  },
  'betriebsschlosser-v2': {
    eyebrow: BS,
    h1: 'Rufbereitschaft am Wochenende?', hl: 'Hier nicht.',
    sub: 'Normale Arbeitszeiten, <b>kein Wochenenddienst</b> – Feierabend ist Feierabend.',
    img: 'slider-karriere-10-schweissen_2x.jpg', pos: { def: '74% 45%' },
    chip: ['Neuer Treffer', 'Betriebsschlosser · Vollzeit'], chipPos: { def: 'tr' },
    card: ['clock', 'Wochenende frei.', 'Samstag & Sonntag gehören dir.'], cardPos: { def: 'bl' },
    checks: ['Unbefristet', '30 Tage Urlaub', 'Altersvorsorge'],
  },
  'betriebsschlosser-v3': {
    eyebrow: BS,
    h1: 'Seit 54 Jahren verlässlich.', hl: 'Arbeit ist immer da.',
    sub: 'Nur <b>einmal Kurzarbeit</b> in 54 Jahren – während Corona. Darauf kannst du bauen.',
    img: 'slider-unternehmen-5-montage_2x.jpg', pos: { def: '50% 50%' },
    chip: ['Neuer Treffer', 'Betriebsschlosser · unbefristet'], chipPos: { def: 'tr' },
    card: ['shield', 'Unbefristeter Vertrag.', 'Plus Weihnachts- & Urlaubsgeld.'], cardPos: { def: 'bl' },
    checks: ['30 Tage Urlaub', 'JobRad', 'Altersvorsorge'],
  },
  'industrielackierer-v1': {
    eyebrow: IL,
    h1: 'Pulverbeschichten.', hl: 'Ohne Nachtschicht.',
    sub: 'Früh- und Spätschicht mit <b>festen Zeiten</b> – so bleibt dein Leben planbar.',
    img: 'slider-karriere-7-pulverbeschichtung_2x.jpg', pos: { def: '30% 40%', landscape: '21% 50%' },
    chip: ['Neuer Treffer', 'Pulverbeschichter · Früh/Spät'], chipPos: { def: 'tr', landscape: 'blu' },
    card: ['phone', 'Wir melden uns persönlich.', 'Kurzes Telefonat statt Papierkram.'], cardPos: { def: 'bl', landscape: 'br' },
    checks: ['Unbefristet', '30 Tage Urlaub', 'JobRad'],
  },
  'industrielackierer-v2': {
    eyebrow: IL,
    h1: 'Kein <span style="white-space:nowrap">Einzelkämpfer-Job.</span>', hl: 'Ein echtes Team.',
    sub: 'An der Beschichtungsanlage arbeitet ihr <b>zu siebt</b> Hand in Hand – in einem Betrieb, der zu seinen Leuten steht.',
    img: 'team-ohne-schriftzug.jpg', pos: { def: '50% 62%' },
    chip: ['Neuer Treffer', 'Lackierer · Raum Memmingen'], chipPos: { def: 'tr' },
    card: ['chat', 'Ehrlich & direkt.', 'Kurze Wege, klare Ansagen.'], cardPos: { def: 'bl' },
    checks: ['Unbefristet', '30 Tage Urlaub', 'JobRad'],
  },
  'industrielackierer-v3': {
    eyebrow: IL,
    h1: 'Nur 1× Kurzarbeit', hl: 'in 54 Jahren.',
    sub: 'Selbst in Krisen stabil: <b>unbefristeter Vertrag</b>, feste Schichtzeiten, 30 Tage Urlaub.',
    img: 'slider-karriere-5-qualitaetskontrolle_2x.jpg', pos: { def: '62% 50%', landscape: '37% 50%' },
    chip: ['Neuer Treffer', 'Pulverbeschichter · unbefristet'], chipPos: { def: 'tr' },
    card: ['shield', 'Direkt beim Betrieb.', 'Kein Job auf Zeit.'], cardPos: { def: 'bl' },
    checks: ['Früh- & Spätschicht', '30 Tage Urlaub', 'JobRad'],
  },
};

(async () => {
  const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
  const fmts = process.env.FMT ? process.env.FMT.split(',') : Object.keys(FORMATS);
  const browser = await chromium.launch();
  const report = [];
  for (const fk of fmts) {
    const F = FORMATS[fk];
    const page = await browser.newPage({ viewport: { width: F.w, height: F.h }, deviceScaleFactor: 1 });
    for (const [id, v] of Object.entries(V)) {
      if (only && !only.some(o => id.includes(o))) continue;
      await page.goto('file://' + path.join(DIR, 'fk.html'));
      await page.evaluate(([c, F]) => { c.format = F; window.build(c); }, [v, F]);
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; }))));
      const r = await page.evaluate(F => window.fit(F), F);
      const file = path.join(OUT, `${id}-${fk}-${F.w}x${F.h}.png`);
      await page.screenshot({ path: file });
      report.push(`${id} ${fk}: h1=${r.h1}px photo=${r.photo}px${r.overflow ? ' OVERFLOW' : ''}${r.offcanvas ? ' OFFCANVAS' : ''}`);
    }
    await page.close();
  }
  await browser.close();
  console.log(report.join('\n'));
})();
