// Rendert die Meta-Creatives (3 Varianten x 2 Stellen x 4 Formate) als PNG in exakter Pixelgröße.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const DIR = __dirname;
const OUT = path.join(DIR, 'out');
fs.mkdirSync(OUT, { recursive: true });

const FORMATS = {
  feed: { key: 'feed', w: 1080, h: 1350, arcX: 1.02, arcY: -0.02, arcStep: 150, minPhoto: 380,
    vars: { '--w': '1080px', '--h': '1350px', '--pad': '64px', '--h1': '104px', '--sub': '33px', '--eyebrow': '22px', '--check': '26px', '--cta': '36px', '--logoH': '82px' } },
  story: { key: 'story', w: 1080, h: 1920, arcX: 1.02, arcY: 0.12, arcStep: 170, minPhoto: 470, micro: true,
    vars: { '--w': '1080px', '--h': '1920px', '--pad': '64px', '--h1': '112px', '--sub': '36px', '--eyebrow': '23px', '--check': '28px', '--cta': '38px', '--logoH': '90px' } },
  square: { key: 'square', w: 1080, h: 1080, arcX: 1.02, arcY: -0.02, arcStep: 130, minPhoto: 300,
    vars: { '--w': '1080px', '--h': '1080px', '--pad': '54px', '--h1': '90px', '--sub': '29px', '--eyebrow': '19px', '--check': '23px', '--cta': '31px', '--logoH': '64px' } },
  landscape: { key: 'landscape', w: 1200, h: 628, two: true, hideSubAt: 50, arcX: 0.0, arcY: 1.05, arcStep: 110, loc: false,
    vars: { '--w': '1200px', '--h': '628px', '--pad': '42px', '--h1': '60px', '--sub': '21px', '--eyebrow': '14px', '--check': '17px', '--cta': '23px', '--logoH': '50px', '--rw': '440px', '--gap': '40px' } },
};

const V = {
  'betriebsschlosser-v1': {
    eyebrow: 'Wir suchen · Betriebsschlosser (m/w/d)',
    h1: 'Deine Werkstatt.', hl: 'Dein Plan.',
    sub: 'Du planst Wartung und Reparaturen <b>selbst</b> – und hältst bei uns Maschinen, Anlagen und Gebäude am Laufen.',
    img: 'slider-karriere-2-biegezentrum_2x.jpg', pos: { def: '80% 50%', landscape: '82% 50%' },
    chip: ['Offene Stelle', 'Betriebsschlosser · Vollzeit'], chipPos: { def: 'tl' },
    card: ['wrench', 'Eigene Werkstatt.', 'Kein Rufdienst, kein Wochenende.'], cardPos: { def: 'bl' },
    checks: ['Unbefristet', '30 Tage Urlaub', 'Weihnachts- & Urlaubsgeld'],
  },
  'betriebsschlosser-v2': {
    eyebrow: 'Betriebsschlosser (m/w/d) · Hawangen',
    h1: 'Rufbereitschaft am Wochenende?', hl: 'Gibt’s bei uns nicht.',
    sub: 'Normale Arbeitszeiten, <b>kein Wochenenddienst</b> – bei uns ist Feierabend auch Feierabend.',
    img: 'slider-karriere-10-schweissen_2x.jpg', pos: { def: '74% 45%' },
    chip: ['Dein Wochenende', 'Samstag & Sonntag frei'], chipPos: { def: 'tl' },
    card: ['bell', 'Keine Rufbereitschaft.', 'Normale Arbeitszeiten.'], cardPos: { def: 'bl' },
    checks: ['Unbefristet', '30 Tage Urlaub', 'Altersvorsorge'],
  },
  'betriebsschlosser-v3': {
    eyebrow: 'Betriebsschlosser (m/w/d) · Hawangen',
    h1: 'Seit 54 Jahren verlässlich.', hl: 'Arbeit ist immer da.',
    sub: 'Nur <b>einmal Kurzarbeit</b> in 54 Jahren – während Corona. Darauf kannst du bauen.',
    img: 'slider-unternehmen-5-montage_2x.jpg', pos: { def: '50% 50%' },
    chip: ['Krisenfest', 'Nur 1× Kurzarbeit – in Corona'], chipPos: { def: 'tl' },
    card: ['shield', 'Unbefristeter Vertrag.', 'Plus Weihnachts- & Urlaubsgeld.'], cardPos: { def: 'br' },
    checks: ['30 Tage Urlaub', 'JobRad', 'Kantine mit Frühstück'],
  },
  'industrielackierer-v1': {
    eyebrow: 'Wir suchen · Industrielackierer / Pulverbeschichter (m/w/d)',
    h1: 'Pulverbeschichten.', hl: 'Ohne Nachtschicht.',
    sub: 'Früh- und Spätschicht mit <b>festen Zeiten</b> – so bleibt dein Leben planbar.',
    img: 'slider-karriere-7-pulverbeschichtung_2x.jpg', pos: { def: '30% 40%', landscape: '21% 50%' },
    chip: ['Deine Schicht', 'Früh oder Spät · feste Zeiten'], chipPos: { def: 'tr', landscape: 'blu' },
    card: ['phone', 'Wir melden uns persönlich.', 'Kurzes Telefonat statt Papierkram.'], cardPos: { def: 'br' },
    checks: ['Unbefristet', '30 Tage Urlaub', 'JobRad'],
  },
  'industrielackierer-v2': {
    eyebrow: 'Industrielackierer / Pulverbeschichter (m/w/d)',
    h1: 'Kein Einzelkämpfer-Job.', hl: 'Ein echtes Team.',
    sub: 'An der Beschichtungsanlage arbeitet ihr <b>zu siebt</b> Hand in Hand – in einem Betrieb, der zu seinen Leuten steht.',
    img: 'slider-karriere-1-team_2x.jpg', pos: { def: '50% 62%' },
    chip: ['Dein Team', 'ca. 7 Leute an der Anlage'], chipPos: { def: 'tl' },
    card: ['chat', 'Ehrlich & direkt.', 'Kurze Wege, klare Ansagen.'], cardPos: { def: 'br' },
    checks: ['Unbefristet', '30 Tage Urlaub', 'Kantine mit Frühstück'],
  },
  'industrielackierer-v3': {
    eyebrow: 'Industrielackierer / Pulverbeschichter (m/w/d)',
    h1: 'Frühstück im Werk.', hl: 'Sicherheit inklusive.',
    sub: 'Kantine mit Frühstück, JobRad, 30 Tage Urlaub – bei einem Betrieb, der <b>seit 54 Jahren</b> verlässlich ist.',
    img: 'slider-home-5-luftbild_2x.jpg', pos: { def: '50% 55%' },
    chip: ['Krisenfest', 'Nur 1× Kurzarbeit in 54 Jahren'], chipPos: { def: 'tl' },
    card: ['phone', 'Wir melden uns persönlich.', 'Kurzes Telefonat statt Papierkram.'], cardPos: { def: 'br' },
    checks: ['Unbefristet', 'Früh- & Spätschicht', 'Feste Zeiten'],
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
      await page.goto('file://' + path.join(DIR, 'template.html'));
      await page.evaluate(([c, F]) => { c.format = F; window.build(c); }, [v, F]);
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; }))));
      const r = await page.evaluate(F => window.fit(F), F);
      const file = path.join(OUT, `${id}-${fk}-${F.w}x${F.h}.png`);
      await page.screenshot({ path: file });
      report.push(`${id} ${fk}: h1=${r.h1}px photo=${r.photo}px${r.overflow ? ' OVERFLOW' : ''}`);
    }
    await page.close();
  }
  await browser.close();
  console.log(report.join('\n'));
})();
