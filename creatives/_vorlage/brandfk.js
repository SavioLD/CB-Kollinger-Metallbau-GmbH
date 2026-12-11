// Facebook-Profilbild (1080x1080) und Titelbild (1640x856), plus Prüfbilder mit Rund-Zuschnitt und Safe-Zone.
const { chromium } = require('playwright');
const path = require('path');
const DIR = __dirname, OUT = path.join(DIR, 'out-fk');
(async () => {
  const b = await chromium.launch();
  async function shot(w, h, fn, arg, file) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await p.goto('file://' + path.join(DIR, 'brandfk.html'));
    await p.evaluate(([fn, arg]) => window[fn](arg), [fn, arg]);
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; }))));
    await p.screenshot({ path: path.join(OUT, file) });
    await p.close();
  }
  await shot(1080, 1080, 'profile', null, 'facebook-profilbild-1080x1080.png');
  await shot(1640, 856, 'cover', false, 'facebook-titelbild-1640x856.png');
  await shot(1640, 856, 'cover', true, 'check-titelbild-safezone.png');
  await b.close();
  console.log('ok');
})();
