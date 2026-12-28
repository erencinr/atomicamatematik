/* Ana sayfa: "Farkımız ne?" ve "Süreç nasıl ilerler?"; Atölye Açın sayfası: "Atölye nasıl açılır?"; Öğretmen eğitimleri: yapay zekâ tanıtımı çizgi filmleri.
   Her film ciz(t, z) ile çizilir: t filmin saniyesi, z hiç durmayan saat (göz kırpma, yıldız, salınım). Görsel dosyası yok, hepsi kod. */
(() => {
  let c, YK = 1, DAR = false, GEN = 1600;
  const T = Math.PI * 2, K = '#23134f';
  const sin = Math.sin, cos = Math.cos, ara = (a, b, k) => a + (b - a) * k;
  const d = (t, a, s) => Math.min(1, Math.max(0, (t - a) / s));
  const yum = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const P = (t, a, s) => yum(d(t, a, s)), C = (t, a, s) => 1 - Math.pow(1 - d(t, a, s), 3);
  const B = (t, a, s = .55) => { const x = d(t, a, s); return x === 0 ? 0 : x === 1 ? 1 : 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2); };
  const sekti = x => { const n = 7.5625, e = 2.75; return x < 1 / e ? n * x * x : x < 2 / e ? n * (x -= 1.5 / e) * x + .75 : x < 2.5 / e ? n * (x -= 2.25 / e) * x + .9375 : n * (x -= 2.625 / e) * x + .984375; };
  const rast = i => { const x = sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

  /* ---- Boya ve kalem ---- */
  const lg = (x0, y0, x1, y1, ...r) => { const g = c.createLinearGradient(x0, y0, x1, y1); r.forEach((v, i) => g.addColorStop(i / (r.length - 1), v)); return g; };
  const rg = (x, y, r0, r1, ...r) => { const g = c.createRadialGradient(x, y, r0, x, y, r1); r.forEach((v, i) => g.addColorStop(i / (r.length - 1), v)); return g; };
  const yol = f => { c.beginPath(); f(); };
  const dol = (r, f) => { if (f) yol(f); c.fillStyle = r; c.fill(); };
  const cek = (r, w, f) => { if (f) yol(f); c.strokeStyle = r; c.lineWidth = w; c.stroke(); };
  const kut = (x, y, w, h, r) => c.roundRect(x, y, w, h, r);
  const dai = (x, y, r) => c.arc(x, y, r, 0, T);
  const kos = n => { c.moveTo(n[0], n[1]); for (let i = 2; i < n.length; i += 2) c.lineTo(n[i], n[i + 1]); };
  const icinde = (x, y, s, a, f, sy = s) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (s !== 1 || sy !== 1) c.scale(s, sy); f(); c.restore(); };
  const soluk = (a, f) => { if (a <= .003) return; c.save(); c.globalAlpha *= Math.min(1, a); f(); c.restore(); };
  const kirp = (y, f) => { c.save(); yol(y); c.clip(); f(); c.restore(); };
  const parla = (x, y, r, renk, a = 1) => { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha *= a; c.fillStyle = rg(x, y, 0, r, `rgba(${renk},.75)`, `rgba(${renk},.28)`, `rgba(${renk},.08)`, `rgba(${renk},0)`); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); };
  const golge = (x, y, rx, ry, a = .35) => icinde(x, y, 1, 0, () => { c.scale(rx, ry); c.fillStyle = rg(0, 0, 0, 1, `rgba(20,8,60,${a})`, `rgba(20,8,60,${a * .55})`, 'rgba(20,8,60,0)'); c.fillRect(-1, -1, 2, 2); });
  const yazi = (s, x, y, b, r, k = 700, h = 'center') => { c.font = `${k} ${b}px Rubik,sans-serif`; c.textAlign = h; c.textBaseline = 'middle'; c.fillStyle = r; c.fillText(s, x, y + b * .06); };
  const kesir = (p, q, x, y, b, r) => { yazi(p, x, y - b * .58, b, r); yazi(q, x, y + b * .6, b, r); cek(r, b * .1, () => { c.moveTo(x - b * .36, y); c.lineTo(x + b * .36, y); }); };
  const hap = (s, x, y, k, tur = 'beyaz', b = 34) => {
    if (k <= 0) return; b *= YK; c.font = `700 ${b}px Rubik,sans-serif`; const w = c.measureText(s).width + b * 1.5, h = b * 1.95;
    icinde(x, y, k, 0, () => {
      c.save(); c.shadowColor = 'rgba(20,8,60,.4)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
      dol({ beyaz: '#fff', amber: lg(0, -h / 2, 0, h / 2, '#ffb938', '#f58a07'), mercan: lg(0, -h / 2, 0, h / 2, '#ff7d8c', '#e2435a'), yesil: lg(0, -h / 2, 0, h / 2, '#35c79a', '#0f9472') }[tur], () => kut(-w / 2, -h / 2, w, h, h / 2)); c.restore();
      yazi(s, 0, 0, b, tur === 'beyaz' ? '#4a2391' : '#fff');
    });
  };
  const yildiz = (x, y, r, renk, a = 0, ic = .46, n = 5) => icinde(x, y, 1, a, () => dol(renk, () => { for (let i = 0; i < n * 2; i++) { const q = i % 2 ? r * ic : r, u = i * Math.PI / n - Math.PI / 2; c.lineTo(cos(u) * q, sin(u) * q); } c.closePath(); }));
  const isilti = (x, y, r, renk) => yildiz(x, y, r, renk, 0, .22, 4);
  const tik = (x, y, r, k) => k > 0 && icinde(x, y, k, 0, () => { dol(lg(0, -r, 0, r, '#3dd3a4', '#0f9472'), () => dai(0, 0, r)); c.lineCap = c.lineJoin = 'round'; cek('#fff', r * .24, () => kos([-r * .42, r * .04, -r * .1, r * .36, r * .44, -r * .32])); });
  const top = (x, y, r, a, b) => { dol(rg(x - r * .3, y - r * .35, r * .1, r * 1.25, a, b), () => dai(x, y, r)); dol('rgba(255,255,255,.5)', () => c.ellipse(x - r * .32, y - r * .46, r * .3, r * .17, -.5, 0, T)); };
  const dilimli = (x, y, r, n, dolu, renk, bos = '#e6def8') => { for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * T / n; dol(i < dolu ? renk : bos, () => { c.moveTo(x, y); c.arc(x, y, r, a, a + T / n); c.closePath(); }); } cek('#fff', r * .07, () => { for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * T / n; c.moveTo(x, y); c.lineTo(x + cos(a) * r, y + sin(a) * r); } }); cek('#fff', r * .09, () => dai(x, y, r)); };
  /* Parlak blok: üstten ışık, altta koyu kenar */
  const RENK = { mercan: ['#ff8b98', '#ec5066', '#b92e4a'], amber: ['#ffcb5c', '#ffa51f', '#c96a00'], yesil: ['#45d3a8', '#16a583', '#0a705c'], mavi: ['#63cbff', '#1c97ea', '#0f5fb4'], mor: ['#a884f0', '#7446cf', '#4a2391'], gri: ['#f7f3ff', '#ddd3f3', '#b2a2d8'] };
  const blok = (x, y, w, h, r, a = 1) => soluk(a, () => { const [u, o, k] = RENK[r], q = Math.min(14, h * .22), ka = Math.min(9, h * .14); dol(k, () => kut(x, y + ka, w, h - ka, q)); dol(lg(0, y, 0, y + h, u, o), () => kut(x, y, w, h - ka, q)); dol('rgba(255,255,255,.35)', () => kut(x + q * .7, y + h * .09, w - q * 1.4, h * .1, h * .05)); });
  const konfeti = (t, x, y, n = 34, g = 1) => { if (t <= 0 || t > 3.4) return; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (rast(i) - .5) * 2.5, v = (380 + rast(i + 50) * 460) * g, px = x + cos(a) * v * t * (1 - t * .13), py = y + sin(a) * v * t + 430 * g * t * t; soluk(d(3.4 - t, 0, 1), () => icinde(px, py, 1, t * (3 + rast(i) * 7), () => dol(['#ffb938', '#ff7d8c', '#45d3a8', '#63cbff', '#fff', '#c4a5ff'][i % 6], () => i % 3 ? kut(-9 * g, -5 * g, 18 * g, 10 * g, 3) : dai(0, 0, 7 * g)))); } };

  /* ---- Mor zemin: yumuşak lekeler ve silik matematik ikonları ---- */
  const ikon = [
    () => { cek('#fff', 4, () => { kos([-34, 26, 34, 26, -34, -34]); c.closePath(); }); cek('#fff', 3, () => kos([-34, 14, -22, 14, -22, 26])); },
    () => { cek('#fff', 4, () => { c.arc(0, 18, 40, Math.PI, 0); c.closePath(); }); cek('#fff', 3, () => { for (let i = 1; i < 6; i++) { const a = Math.PI + i * Math.PI / 6; c.moveTo(cos(a) * 40, 18 + sin(a) * 40); c.lineTo(cos(a) * 30, 18 + sin(a) * 30); } }); },
    () => { cek('#fff', 4, () => { kos([0, -36, 32, -18, 32, 18, 0, 36, -32, 18, -32, -18]); c.closePath(); kos([-32, -18, 0, 0, 32, -18]); c.moveTo(0, 0); c.lineTo(0, 36); }); },
    () => { cek('#fff', 4, () => { dai(0, 0, 32); kos([0, 0, 0, -32]); kos([-32, 0, 32, 0]); kos([0, 0, 0, 32]); }); },
    () => { cek('#fff', 4, () => { kos([0, -34, -24, 34]); kos([0, -34, 24, 34]); c.moveTo(-14, 8); c.quadraticCurveTo(0, 18, 14, 8); }); dol('#fff', () => dai(0, -36, 6)); },
    () => { cek('#fff', 5, () => { kos([-26, 0, 26, 0]); }); dol('#fff', () => { dai(0, -17, 5); }); dol('#fff', () => dai(0, 17, 5)); }
  ];
  const zemin = (w, h, z, r) => {
    const s = h / 900; dol(rg(w * .5, h * .5, 0, w * .66, r[0], r[1]), () => c.rect(0, 0, w, h));
    soluk(.5, () => {
      dol(r[2], () => { c.moveTo(-20, -20); c.lineTo(w * .3, -20); c.bezierCurveTo(w * (.31 + .01 * sin(z * .5)), h * .3, w * .16, h * .26, w * .13, h * .4); c.bezierCurveTo(w * .08, h * .52, w * .03, h * .46, -20, h * .48); });
      dol(r[2], () => { c.moveTo(w + 20, h * .36); c.bezierCurveTo(w * .86, h * .38, w * .8, h * .22, w * .84, -20); c.lineTo(w + 20, -20); });
      dol(r[3], () => { c.moveTo(w + 20, h * .46); c.bezierCurveTo(w * (.86 - .01 * sin(z * .4)), h * .5, w * .72, h * .72, w * .7, h + 20); c.lineTo(w + 20, h + 20); });
      dol(r[3], () => { c.moveTo(-20, h * .68); c.bezierCurveTo(w * .1, h * .64, w * .22, h * .78, w * .24, h + 20); c.lineTo(-20, h + 20); });
    });
    c.lineCap = c.lineJoin = 'round';
    [[.1, .2], [.9, .22], [.07, .72], [.92, .74], [.34, .93], [.72, .09]].forEach(([x, y], i) => soluk(.2, () => icinde(w * x, h * y + sin(z * .7 + i) * 8 * s, 1.25 * s, sin(z * .4 + i * 2) * .12, ikon[i])));
    [[.24, .1], [.8, .1], [.3, .8], [.62, .95], [.95, .5], [.04, .46]].forEach(([x, y], i) => soluk(.35 + .35 * sin(z * 1.6 + i * 1.9), () => isilti(w * x, h * y, 15 * s, i % 2 ? '#fff' : '#ffb938')));
  };
  const MOR = ['#8a4fc4', '#43206f', '#7d5bd0', '#c4577a'], LACI = ['#3b6fd6', '#1a2a78', '#5a8df0', '#7a4bc8'], TURKUAZ = ['#1d9c9c', '#0d4a68', '#38c0ae', '#2f6fd0'];

  /* ---- Manzara: gökyüzü, dağlar, yıldızlar ---- */
  const GECE = ['#1c1259', '#4a2aa0', '#9a56c0', '#f08fa8'], GUNBATIMI = ['#4c27a3', '#7a4fd6', '#d484cf', '#f7b08e'];
  const gok = (w, h, z, r, yil = 26) => { dol(lg(0, 0, 0, h, ...r), () => c.rect(0, 0, w, h)); for (let i = 0; i < yil; i++) soluk(.35 + .55 * Math.abs(sin(z * .9 + i * 1.7)), () => dol('#fff', () => dai(rast(i) * w, rast(i + 90) * h * .55, 1.4 + rast(i + 40) * 2))); };
  const dag = (x, y, w, h, a, b, kar = true) => {
    dol(a, () => { kos([x - w / 2, y, x, y - h, x + w / 2, y]); }); dol(b, () => kos([x, y - h, x + w / 2, y, x + w * .03, y, x - w * .035, y - h * .3, x + w * .05, y - h * .62]));
    if (!kar) return; const s = .3, q = w * s / 2; dol('#fff', () => kos([x, y - h, x - q, y - h * (1 - s), x - q * .55, y - h * .66, x - q * .15, y - h * .75, x + q * .25, y - h * .63, x + q * .6, y - h * .74, x + q, y - h * (1 - s)])); dol('#d8cdf0', () => kos([x, y - h, x + q * .25, y - h * .63, x + q * .6, y - h * .74, x + q, y - h * (1 - s)]));
  };
  const agac = (x, y, s, z = 0) => icinde(x, y, s, sin(z + x) * .012, () => { dol('#6b3a22', () => c.rect(-5, -14, 10, 18)); [['#0d6b5b', -10, 34], ['#138069', -34, 28], ['#1b967a', -56, 21]].forEach(([r, yy, g]) => dol(r, () => kos([-g, yy, 0, yy - 40, g, yy]))); });
  const gunes = (x, y, r, z) => { parla(x, y, r * 3.4, '255,190,80', .75); c.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i * T / 12 + z * .12, k = r * (i % 2 ? 1.55 : 1.72) + sin(z * 2 + i) * 2; cek(i % 2 ? '#ffd44d' : '#ff9d14', r * .15, () => { c.moveTo(x + cos(a) * r * 1.28, y + sin(a) * r * 1.28); c.lineTo(x + cos(a) * k, y + sin(a) * k); }); } dol(rg(x - r * .3, y - r * .35, r * .1, r * 1.3, '#ffef9c', '#ffcb3c', '#f58f10'), () => dai(x, y, r)); };

  /* ---- Kişi: köken boynun altı. Işık soldan; gölge sağda ---- */
  const kisi = (x, y, s, o) => icinde(x, y, s, 0, () => {
    const { ten = ['#ffd9bd', '#f0ac86'], sac = ['#5b2f1f', '#331710'], ust = RENK.amber, tip = 'uzun', bakx = 0, baky = 0, agiz = 'gul', egim = 0, z = 0, h = 210, faz = 0, sol, sag, kas = 0, bacak, kol = 84 } = o;
    const nefes = sin(z * 2 + faz) * 1.6, CZ = 4.2; c.lineCap = c.lineJoin = 'round';
    const uzuv = (n, w, r, r2) => { cek(K, w + CZ * 2, () => kos(n)); cek(r, w, () => kos(n)); c.save(); c.translate(w * .16, w * .13); c.globalAlpha *= .45; cek(r2, w * .5, () => kos(n)); c.restore(); };
    const kolCiz = (y0, h) => { if (!h) return; const sx = y0 * 62, sy = 40 + nefes; let dx = h[0] - sx, dy = h[1] - sy; const L = Math.min(Math.hypot(dx, dy), kol * 1.98), a = Math.atan2(dy, dx), q = Math.acos(Math.min(1, L / (2 * kol))) * (h[2] || y0) ; const ex = sx + cos(a + q) * kol, ey = sy + sin(a + q) * kol, hx = sx + cos(a) * L, hy = sy + sin(a) * L;
      dol(K, () => dai(hx, hy, 19 + CZ * .7)); uzuv([sx, sy, ex, ey, ara(ex, hx, .82), ara(ey, hy, .82)], 33, ust[1], ust[2]); dol(rg(hx - 5, hy - 6, 2, 24, ten[0], ten[1]), () => dai(hx, hy, 19)); };
    const onde = o.onde || 0;
    if (bacak) [-1, 1].forEach(q => { const f = bacak * q, hx = q * 27, fx = hx + f * 16, fy = h + 52 - Math.abs(f) * 20; uzuv([hx, h - 14, hx + f * 12, h + 20, fx, fy], 30, '#4a3aa8', '#2d2170'); dol(K, () => kut(fx - 23, fy - 6, 50, 28, 14)); dol('#fff', () => kut(fx - 19, fy - 2, 42, 20, 10)); });
    const Hy = -88 + nefes, sallan = sin(z * 2.3 + faz) * .06 - egim * .6;
    const sacDol = f => { cek(K, CZ * 2, f); dol(lg(-60, Hy - 80, 70, Hy + 60, ...sac), f); };
    /* arka saç */
    icinde(0, Hy + 50, 1, egim, () => { c.translate(0, -Hy - 50);
      if (tip === 'uzun') sacDol(() => { c.moveTo(-74, Hy - 14); c.bezierCurveTo(-96, Hy + 40, -84, Hy + 92, -70, Hy + 104); c.quadraticCurveTo(0, Hy + 122, 70, Hy + 104); c.bezierCurveTo(84, Hy + 92, 96, Hy + 40, 74, Hy - 14); c.closePath(); });
      if (tip === 'kuyruk') [-1, 1].forEach(q => icinde(q * 72, Hy - 14, 1, q * (-.16) + sallan, () => { sacDol2(sac, () => { c.moveTo(0, -10); c.bezierCurveTo(q * 46, -26, q * 58, 34, q * 26, 74); c.bezierCurveTo(q * 10, 62, q * -8, 34, 0, -10); }); dol(K, () => dai(q * 3, -6, 15)); dol(RENK.mercan[1], () => dai(q * 3, -6, 11)); }));
      if (tip === 'topuz') [-1, 1].forEach(q => { sacDol(() => dai(q * 52, Hy - 66 + sallan * 30, 27)); cek('rgba(255,255,255,.25)', 5, () => c.arc(q * 52, Hy - 66 + sallan * 30, 16, -2.6, -1.3)); });
    });
    const arka = o.arkaKol; if (arka !== undefined) kolCiz(arka, arka < 0 ? sol : sag);
    /* gövde */
    const g = () => { c.moveTo(-28, 2 + nefes); c.bezierCurveTo(-64, 6 + nefes, -78, 24 + nefes, -82, 62); c.lineTo(-84, h - 16); c.quadraticCurveTo(-84, h, -68, h); c.lineTo(68, h); c.quadraticCurveTo(84, h, 84, h - 16); c.lineTo(82, 62); c.bezierCurveTo(78, 24 + nefes, 64, 6 + nefes, 28, 2 + nefes); c.closePath(); };
    cek(K, CZ * 2, g); dol(lg(-80, 0, 90, h, ust[0], ust[1]), g); kirp(g, () => { dol(ust[2], () => { c.moveTo(40, 0); c.bezierCurveTo(20, 80, 60, h * .7, 34, h + 6); c.lineTo(110, h + 6); c.lineTo(110, 0); }); if (o.onluk) { dol(o.onluk, () => { c.moveTo(-24, 0); c.lineTo(0, 46); c.lineTo(24, 0); }); } });
    dol(K, () => kut(-24, -30 + nefes, 48, 46, 20)); dol(ten[1], () => kut(-20, -34 + nefes, 40, 46, 18));
    /* baş */
    icinde(0, Hy + 50, 1, egim, () => {
      c.translate(0, -Hy - 50); const bx = bakx * 15, by = baky * 10;
      [-1, 1].forEach(q => { const ex = q * 69 - bx * .5, f = () => c.ellipse(ex, Hy + 10, 13, 17, 0, 0, T); cek(K, CZ * 2, f); dol(ten[1], f); });
      const yuz = () => { c.moveTo(0, Hy - 72); c.bezierCurveTo(46, Hy - 72, 72, Hy - 42, 71, Hy + 2); c.bezierCurveTo(70, Hy + 46, 36, Hy + 72, 0, Hy + 72); c.bezierCurveTo(-36, Hy + 72, -70, Hy + 46, -71, Hy + 2); c.bezierCurveTo(-72, Hy - 42, -46, Hy - 72, 0, Hy - 72); };
      cek(K, CZ * 2, yuz); dol(ten[0], yuz);
      kirp(yuz, () => { dol(ten[1], () => { c.rect(-100, Hy - 100, 230, 200); c.ellipse(-16, Hy - 4, 78, 86, 0, 0, T, true); }); soluk(.45, () => [-1, 1].forEach(q => { const px = q * 40 + bx, py = Hy + 30 + by; c.fillStyle = rg(px, py, 0, 20, '#ff6f7f', 'rgba(255,111,127,0)'); c.fillRect(px - 20, py - 20, 40, 40); })); if (o.isik) { c.fillStyle = rg(...o.isik); c.fillRect(-100, Hy - 100, 200, 200); } });
      const kirpik = agiz === 'sevinc' || ((z * .27 + faz * .37) % 1) < .035;
      [-1, 1].forEach(q => { const ex = q * 27 + bx, ey = Hy + 8 + by; if (kirpik) cek(K, 5.5, () => c.arc(ex, ey + 5, 10, Math.PI * 1.1, Math.PI * 1.9)); else { dol(K, () => c.ellipse(ex, ey, 8.6, 11.5, 0, 0, T)); dol('#fff', () => dai(ex - 3 + bakx, ey - 4, 3.5)); dol('rgba(255,255,255,.7)', () => dai(ex + 3, ey + 5, 1.8)); } cek(sac[1], 5.5, () => { c.moveTo(ex - 12, ey - 21 - kas * 3 + (q > 0 ? -kas * 4 : kas * 4)); c.quadraticCurveTo(ex, ey - 27 - kas * 7, ex + 12, ey - 21 - kas * 3 - (q > 0 ? -kas * 4 : kas * 4)); }); });
      cek(ten[2] || '#cf8460', 4, () => { c.moveTo(bx * 1.25 - 4, Hy + 24 + by); c.quadraticCurveTo(bx * 1.25, Hy + 28 + by, bx * 1.25 + 5, Hy + 24 + by); });
      const mx = bx, my = Hy + 40 + by;
      if (agiz === 'gul') cek(K, 5, () => { c.moveTo(mx - 15, my); c.quadraticCurveTo(mx, my + 14, mx + 15, my); });
      else if (agiz === 'dusun') cek(K, 5, () => { c.moveTo(mx - 10, my + 7); c.quadraticCurveTo(mx, my + 1, mx + 11, my + 5); });
      else { const a = agiz === 'konus' ? 4 + 9 * Math.abs(sin(z * 7.3) * sin(z * 3.1 + 1)) : 19, f = () => { c.moveTo(mx - 17, my - 2); c.quadraticCurveTo(mx, my + 3, mx + 17, my - 2); c.quadraticCurveTo(mx + 14, my + a, mx, my + a + 2); c.quadraticCurveTo(mx - 14, my + a, mx - 17, my - 2); }; dol('#7c1f3c', f); kirp(f, () => dol('#ff7d8c', () => c.ellipse(mx, my + a + 3, 12, 8, 0, 0, T))); cek(K, 4, f); }
      /* ön saç */
      if (tip === 'kivircik') { const n = [[-66, -20, 21], [-60, -50, 24], [-36, -72, 26], [-4, -82, 28], [30, -76, 27], [57, -54, 24], [67, -22, 20], [-32, -46, 20], [0, -54, 21], [32, -48, 20]]; dol(K, () => n.forEach(([a, b, r]) => { c.moveTo(a + r + CZ, Hy + b); dai(a, Hy + b, r + CZ); })); n.forEach(([a, b, r]) => dol(rg(a - r * .3, Hy + b - r * .4, 2, r * 1.25, sac[0], sac[1]), () => dai(a, Hy + b, r))); }
      else { const p = tip === 'uzun' ? -24 : 14, f = () => { c.moveTo(-76, Hy + 8); c.bezierCurveTo(-86, Hy - 62, -44, Hy - 90, 2, Hy - 90); c.bezierCurveTo(50, Hy - 90, 86, Hy - 60, 76, Hy + 8); c.bezierCurveTo(68, Hy - 14, 62, Hy - 26, 50, Hy - 34); c.quadraticCurveTo(p + 22, Hy - 36, p, Hy - 52); c.quadraticCurveTo(p - 22, Hy - 26, -52, Hy - 24); c.bezierCurveTo(-64, Hy - 16, -70, Hy - 6, -76, Hy + 8); }; sacDol(f); kirp(f, () => cek('rgba(255,255,255,.22)', 10, () => c.arc(-4, Hy - 8, 66, -2.5, -1.35))); }
    });
    if (arka !== -1) kolCiz(-1, sol); if (arka !== 1) kolCiz(1, sag);
    if (onde) onde();
  });
  const sacDol2 = (sac, f) => { cek(K, 8.4, f); dol(lg(-30, -20, 30, 70, ...sac), f); };
  const ELA = { ten: ['#d99a6c', '#b87446', '#8f5230'], sac: ['#4a2a3a', '#26121f'], tip: 'kuyruk', ust: RENK.amber, faz: .4 };
  const HOCA = { ten: ['#ffd9bd', '#efab84'], sac: ['#8a4a2c', '#55281a'], tip: 'uzun', ust: RENK.mor, onluk: '#fff', faz: 1.7 };
  const CAN = { ten: ['#f6c49c', '#d9925f'], sac: ['#5e3a26', '#2c170f'], tip: 'kivircik', ust: RENK.yesil, faz: 2.6 };
  const DENIZ = { ten: ['#ffdcc4', '#f2ae8b'], sac: ['#d9752f', '#9c4418'], tip: 'topuz', ust: RENK.mavi, faz: 3.3 };

  const tablet = (x, y, w, h, ekran, ic) => { golge(x + w / 2, y + h + 8, w * .62, 26, .5); dol('#0c0f3d', () => kut(x - 14, y - 14, w + 28, h + 28, 26)); dol(lg(x, y, x + w, y + h, '#39409a', '#171b5c'), () => kut(x - 11, y - 11, w + 22, h + 20, 23)); kirp(() => kut(x, y, w, h, 14), () => { dol(ekran, () => c.rect(x, y, w, h)); icinde(x, y, 1, 0, ic); soluk(.1, () => dol('#fff', () => kos([x + w * .62, y, x + w * .8, y, x + w * .42, y + h, x + w * .24, y + h]))); }); };
  const kalem = (x, y, a, s = 1) => icinde(x, y, s, a, () => { cek(K, 7, () => { kos([0, 0, 13, -28, 13, -132, -13, -132, -13, -28]); c.closePath(); }); dol('#ffd9b0', () => kos([0, 0, 13, -28, -13, -28])); dol(K, () => kos([0, 0, 5, -11, -5, -11])); dol(lg(-13, 0, 13, 0, '#ffc64d', '#f08a0a'), () => c.rect(-13, -118, 26, 90)); dol('#ff7d8c', () => kut(-13, -134, 26, 18, 6)); });

  /* ================= SÜREÇ FİLMİ (1600 × 900) ================= */
  const bolum1 = (t, z) => {
    const yak = P(t, 1.7, 1.5) * (1 - 0), k = ara(1.02 + t * .008, DAR ? 2.3 : 2.45, yak), cx = ara(DAR ? 985 : 800, 812, yak), cy = ara(455, 566, yak);
    icinde(GEN / 2, 450, k, 0, () => {
      c.translate(-cx, -cy);
      dol(lg(0, 0, 0, 900, '#2a1868', '#54309c'), () => c.rect(-60, -60, 1720, 1020));
      /* pencere */
      c.save(); yol(() => kut(96, 84, 560, 470, 20)); c.fillStyle = '#7d5bd0'; c.fill(); c.clip();
      icinde(112, 100, 1, 0, () => kirp(() => kut(0, 0, 528, 438, 10), () => { gok(528, 438, z, GECE); parla(400, 96, 150, '255,240,200', .6); dol('#fff3cf', () => dai(400, 96, 36)); dol('#f3dca6', () => { dai(410, 104, 8); }); icinde(-yak * 20, 0, 1, 0, () => { dag(70, 400, 330, 150, '#8d5ccb', '#7a49bb', false); dag(300, 410, 360, 220, '#6a3db4', '#4e2893'); dag(490, 410, 280, 160, '#7447bd', '#58309f'); }); dol('#2c1766', () => { c.moveTo(-10, 390); c.quadraticCurveTo(140, 340, 290, 384); c.quadraticCurveTo(420, 410, 560, 364); c.lineTo(560, 460); c.lineTo(-10, 460); }); for (let i = 0; i < 20; i++) soluk(.5 + .5 * sin(z * 1.3 + i * 2), () => dol('#ffcf6b', () => c.rect(16 + i * 26, 396 + rast(i) * 28, 5, 6))); }));
      dol('#7d5bd0', () => c.rect(368, 90, 14, 460)); dol('#7d5bd0', () => c.rect(100, 306, 552, 12)); c.restore();
      dol('#9b7ce4', () => kut(76, 548, 600, 24, 8));
      /* raf */
      dol('#7a4fc4', () => kut(1130, 180, 380, 20, 8)); dol('rgba(20,8,60,.3)', () => c.rect(1140, 200, 360, 12));
      [['#ff7d8c', 34, 96], ['#ffb938', 28, 112], ['#45d3a8', 38, 90], ['#63cbff', 26, 106]].reduce((x, [r, w, h]) => { dol(lg(x, 0, x + w, 0, r, r), () => kut(x, 180 - h, w, h, 4)); dol('rgba(20,8,60,.22)', () => c.rect(x + w * .65, 180 - h, w * .35, h)); dol('rgba(255,255,255,.6)', () => c.rect(x + 5, 196 - h, w - 14, 6)); return x + w + 4; }, 1160);
      icinde(1420, 180, 1, 0, () => { dol('#d9563f', () => kos([-26, -44, 26, -44, 19, 0, -19, 0])); [-.7, -.2, .3, .75].forEach((a, i) => icinde(0, -42, 1, a + sin(z + i) * .03, () => dol(i % 2 ? '#1b967a' : '#2fb98f', () => c.ellipse(0, -30, 11, 34, 0, 0, T)))); });
      /* kız */
      const yaz = t < 1.9 ? sin(z * 9) * 5 : 0;
      kisi(1210, 545, 1.18, { ...ELA, z, bakx: -1, baky: .55, egim: -.09, agiz: 'gul', sol: [-160 + yaz, 92 + yaz * .5, -1], sag: [62, 196, -1], isik: [-90, -60, 0, 120, 'rgba(90,220,255,.5)', 'rgba(90,220,255,0)'], onde: () => kalem(-176 + yaz, 100 + yaz * .5, .62, .62) });
      /* masa */
      dol(lg(0, 706, 0, 900, '#d9853f', '#8a3f3a'), () => c.rect(-60, 706, 1720, 260)); dol('#f2a85c', () => c.rect(-60, 706, 1720, 12));
      golge(1210, 730, 210, 26, .45);
      /* lamba */
      golge(330, 742, 120, 20, .5); c.lineCap = 'round'; dol('#d98a10', () => kut(262, 716, 136, 24, 12)); cek('#d98a10', 16, () => kos([330, 716, 268, 520, 430, 376])); cek('#ffcb5c', 5, () => kos([326, 712, 264, 520, 426, 374])); dol('#ffcb5c', () => dai(268, 520, 15));
      c.save(); c.globalCompositeOperation = 'lighter'; soluk(.8 + .04 * sin(z * 5), () => dol(lg(470, 400, 640, 760, 'rgba(255,205,110,.55)', 'rgba(255,190,90,.02)'), () => kos([420, 424, 505, 372, 1010, 740, 330, 760]))); c.restore();
      icinde(446, 384, 1, -.55, () => { dol(lg(0, -50, 0, 40, '#ffcb5c', '#e8850b'), () => { c.moveTo(-26, -44); c.quadraticCurveTo(0, -58, 26, -44); c.lineTo(58, 26); c.lineTo(-58, 26); c.closePath(); }); dol('#fff6d6', () => c.ellipse(0, 27, 54, 12, 0, 0, T)); }); parla(462, 410, 150, '255,215,130', .8);
      /* tablet ve sınav */
      tablet(622, 440, 380, 252, lg(0, 440, 0, 700, '#fbf9ff', '#e7e0fa'), () => {
        const g = P(t, 4.7, .7);
        icinde(-380 * g, 0, 1, 0, () => {
          yazi('Boyalı kısım kaçta kaç?', 190, 30, 20, '#4a2391'); dilimli(108, 142, 72, 4, 2, lg(40, 70, 170, 210, '#a884f0', '#6f3fce'));
          [['1', '4'], ['1', '2'], ['1', '3']].forEach(([a, b], i) => { const s = i === 1 ? P(t, 3.55, .25) : 0; dol('rgba(74,35,145,.16)', () => kut(222, 62 + i * 60, 132, 52, 14)); dol(s ? lg(0, 0, 0, 250, '#35c79a', '#0f9472') : '#fff', () => kut(222, 58 + i * 60, 132, 52, 14)); kesir(a, b, 262, 84 + i * 60, 19, s > .5 ? '#fff' : '#4a2391'); if (i === 1) tik(324, 144, 15, B(t, 3.75)); });
          const kx = ara(420, 306, P(t, 2.9, .6)), ky = ara(250, 150, P(t, 2.9, .6)) + (t > 3.9 ? P(t, 3.9, .5) * 180 : 0); if (t > 2.9) kalem(kx, ky, .5, .8);
        });
        icinde(380 * (1 - g), 0, 1, 0, () => {
          yazi('Sınav sonucu', 190, 26, 18, '#4a2391'); dol('#d5c9f0', () => kut(30, 206, 320, 4, 2));
          [['Sayılar', 128, 'yesil'], ['Geometri', 104, 'mavi'], ['Kesirler', 42, 'mercan'], ['Veri', 116, 'mor']].forEach(([ad, h, r], i) => { const b = h * B(t, 5.1 + i * .13, .7), x = 42 + i * 78; if (i === 2) parla(x + 31, 190, 70, '255,90,110', .35 + .3 * sin(z * 5) * d(t, 6, .4)); if (b > 8) blok(x, 206 - b, 62, b, r); yazi(ad, x + 31, 226, 14.5, i === 2 ? '#d1344e' : '#4a2391'); });
        });
      });
      const u = 1 / k; [[708, 512, 'Güçlü yanları', 6.1, 'beyaz'], [893, 588, 'Zorlandığı kavram', 6.8, 'mercan']].forEach(([x, y, s, a, r]) => icinde(x, y, u * 1.05, 0, () => hap(s, DAR && r === 'mercan' ? -40 : 0, 0, B(t, a), r, 36)));
    });
  };
  const DUG = [[690, 640], [905, 505], [1130, 580], [1330, 330]];
  const planYol = () => { c.moveTo(690, 640); c.bezierCurveTo(760, 500, 820, 500, 905, 505); c.bezierCurveTo(1000, 510, 1020, 600, 1130, 580); c.bezierCurveTo(1240, 560, 1230, 400, 1330, 330); };
  const bolum2 = (t, z) => {
    const p = P(t, 1.4, 4.4), cx = DAR ? ara(520, 1010, P(t, 1.2, 1.4)) : 800;
    zemin(GEN, 900, z, MOR);
    const kc = DAR ? 1 : Math.min(1, GEN / 1410);
    icinde(GEN / 2, 900, kc, 0, () => { c.translate(-cx, -900);
      const gel = C(t, 0, .8);
      icinde((1 - gel) * 160, 0, 1, 0, () => {
        dol('rgba(20,8,60,.35)', () => kut(566, 134, 920, 690, 34)); dol('#171b5c', () => kut(556, 116, 920, 690, 34)); dol(lg(560, 130, 1470, 800, '#fdfbff', '#e3d9f8'), () => kut(574, 134, 884, 654, 22));
        dol(lg(0, 84, 0, 150, '#ffcb5c', '#f08a0a'), () => kut(906, 84, 220, 62, 20)); dol('#fff3cf', () => dai(1016, 112, 11));
        soluk(.16, () => { for (let i = 0; i < 22; i++) for (let j = 0; j < 15; j++) dol('#7446cf', () => dai(610 + i * 39, 180 + j * 41, 2.4)); });
        c.lineCap = 'round'; c.setLineDash([2, 26]); cek('#c7b6ec', 12, planYol); c.setLineDash([]);
        const L = 1010; if (p > 0) { c.setLineDash([L * p, 2000]); cek('#ffa51f', 15, planYol); c.setLineDash([]); }
      });
      const ad = ['Birim kesir', 'Denk kesirler', 'Kesirlerle toplama', ''], zam = [.75, 2.3, 3.6, 5.3];
      DUG.forEach(([x, y], i) => {
        const b = B(t, zam[i], .6); if (b <= 0) return; const r = i === 3 ? 78 : 62;
        const px = i ? x : ara(560, x, P(t, .15, .75)), py = i ? y : ara(300, y, sekti(d(t, .15, .95)));
        if (i === 3) parla(x, y, 200, '255,200,80', .8 * d(t, 5.4, .6));
        golge(px, y + r + 10, r, 14, .3);
        icinde(px, py, b, 0, () => { dol('#fff', () => dai(0, 0, r + 8)); const q = RENK[['mercan', 'mavi', 'yesil', 'amber'][i]]; dol(rg(-r * .3, -r * .4, 4, r * 1.5, q[0], q[1], q[2]), () => dai(0, 0, r));
          if (i === 0) dilimli(0, 0, 34, 4, 1, '#ffcb5c', 'rgba(255,255,255,.4)'); if (i === 1) { [[0, -24, 2, 1], [0, 6, 4, 2]].forEach(([, yy, n, m]) => { for (let j = 0; j < n; j++) dol(j < m ? '#ffcb5c' : 'rgba(255,255,255,.45)', () => kut(-38 + j * 76 / n, yy, 76 / n - 3, 22, 4)); }); } if (i === 2) { yazi('+', 0, -2, 86, '#fff'); } if (i === 3) yildiz(0, 0, 52, '#fff', sin(z * 1.4) * .12, .5); });
        if (ad[i]) hap(ad[i], x + (i ? 0 : 34), y + (i === 1 ? -104 : 108), B(t, zam[i] + .3), 'beyaz', 29);
      });
      const el = t < 1.2 ? 0 : p, i = Math.min(2, Math.floor(el * 3)), hy = [70, 6, -46][i];
      icinde(ara(-260, 0, C(t, .1, .9)), 0, 1, 0, () => { golge(330, 880, 300, 40, .4); kisi(320, 505, 1.62, { ...HOCA, z, bakx: t < 6 ? .9 : .2, baky: t < 6 ? -.1 : 0, egim: .04 * sin(z * 1.3), agiz: t < 6 ? 'konus' : 'gul', h: 260, sol: [-72, 204, 1], sag: [ara(150, 160, el), ara(96, -50, el) + sin(z * 3) * 4, 1] }); });
      hap('Çocuğunuza özel plan', 1016, 214, B(t, .9), 'amber', 38);
      konfeti(t - 5.6, 1330, 330, 22, .7);
    });
  };
  const masa = (y, a, b) => { dol(lg(0, y, 0, 900, a, b), () => c.rect(-80, y, 1800, 300)); dol('rgba(255,255,255,.3)', () => c.rect(-80, y, 1800, 9)); };
  const atolye = (t, z) => {
    dol(lg(0, 0, 0, 900, '#58cdbd', '#1a8f93'), () => c.rect(-80, 0, 1100, 900)); parla(420, 60, 520, '255,250,210', .45);
    dol('#0f6f77', () => kut(150, 96, 470, 250, 18)); dol(lg(0, 110, 0, 340, '#1e4f63', '#173a50'), () => kut(164, 110, 442, 222, 10)); c.lineCap = 'round';
    soluk(.9, () => { dilimli(270, 220, 60, 4, 2, '#ffcb5c', 'rgba(255,255,255,.18)'); yazi('=', 372, 220, 60, '#fff'); dilimli(478, 220, 60, 2, 1, '#ffcb5c', 'rgba(255,255,255,.18)'); });
    [['mercan', 0], ['amber', 1], ['mavi', 2]].forEach(([r, i]) => blok(690 + i * 62, 250 - i * 20, 52, 52 + i * 20, r)); dol('#0f6f77', () => kut(670, 302, 220, 14, 6));
    const k2 = P(t, 1.7, .8), bx = ara(500, 422, k2), by = ara(560, 588, sekti(d(t, 1.7, .9)));
    kisi(250, 520, 1.3, { ...HOCA, z, bakx: .8, baky: .5, agiz: 'gul', sol: [-70, 200, 1], sag: [104, 170, -1] });
    kisi(640, 560, 1.16, { ...ELA, z, bakx: -.9, baky: .5, egim: -.05, agiz: t > 2.8 ? 'sevinc' : 'gul', sol: [ara(-90, -128, k2), t > 2.8 ? ara(72, 10, P(t, 2.8, .4)) : 62, -1], sag: [66, 200, -1] });
    masa(736, '#f0a75a', '#a5552f'); golge(420, 770, 260, 20, .4);
    blok(290, 706, 260, 58, 'mercan'); yazi('1', 420, 732, 34, '#fff'); blok(290, 648, 130, 58, 'amber'); yazi('½', 355, 674, 34, '#fff'); [290, 355].forEach((x, i) => { const y = i ? ara(480, 590, sekti(d(t, 1.7, .9))) : 590; if (i && t < 1.1) return; blok(i ? ara(470, x, k2) : x, y, 64, 58, 'yesil'); yazi('¼', (i ? ara(470, x, k2) : x) + 32, y + 26, 28, '#fff'); });
    if (t > 2.6) { const g = d(t, 2.6, .3) * (1 - d(t, 3.6, .8)); soluk(g, () => { cek('#fff', 5, () => kut(284, 584, 142, 128, 12)); }); isilti(440, 580, 26 * g, '#fff'); isilti(274, 600, 18 * g, '#ffe28a'); }
  };
  const ev = (t, z) => {
    dol(lg(0, 0, 0, 900, '#3a2286', '#7146bb'), () => c.rect(500, 0, 1200, 900));
    icinde(1240, 90, 1, 0, () => { dol('#9b7ce4', () => kut(-14, -14, 308, 288, 16)); kirp(() => kut(0, 0, 280, 260, 8), () => { gok(280, 260, z, GECE, 14); dag(90, 262, 260, 130, '#6a3db4', '#4e2893'); dag(230, 262, 200, 90, '#7447bd', '#58309f', false); }); dol('#9b7ce4', () => c.rect(135, 0, 10, 260)); });
    parla(1000, 620, 420, '110,200,255', .5);
    kisi(1340, 540, 1.2, { ...CAN, z, bakx: -.95, baky: .35, egim: -.05, agiz: t > 4 ? 'sevinc' : 'gul', sol: [-112, 130, -1], sag: t > 3.8 ? [ara(70, 112, B(t, 3.8, .5)), ara(200, -64, B(t, 3.8, .5)), 1] : [70, 200, -1], isik: [-90, -60, 0, 120, 'rgba(110,210,255,.5)', 'rgba(110,210,255,0)'] });
    masa(736, '#b5654a', '#6b2f4f');
    golge(1010, 764, 250, 20, .5); dol('#171b5c', () => kut(846, 468, 336, 238, 18)); kirp(() => kut(860, 482, 308, 210, 8), () => { dol(lg(0, 480, 0, 700, '#cdeefa', '#8fd0ea'), () => c.rect(860, 482, 308, 210)); kisi(944, 646, .74, { ...HOCA, z, bakx: .3, agiz: 'konus', sag: [92, 14 + sin(z * 3) * 10, 1], sol: [-60, 120, 1] }); dol('#fff', () => kut(1050, 510, 100, 126, 12)); dilimli(1100, 560, 32, 4, 1 + Math.floor((t * .7) % 4), '#ffa51f'); kesir(String(1 + Math.floor((t * .7) % 4)), '4', 1100, 614, 13, '#4a2391'); });
    dol('#2c3288', () => kos([826, 706, 1202, 706, 1232, 748, 796, 748])); dol('#454dba', () => kut(796, 742, 436, 12, 6)); dol('#5a62cc', () => kos([866, 714, 1162, 714, 1174, 732, 854, 732]));
  };
  const bolum3 = (t, z) => {
    const son = P(t, 5.1, .8), sl = C(t, .1, .9), kay = DAR ? ara(ara(556, 1110, P(t, 2.7, .9)), 800, P(t, 5, .8)) : 800;
    icinde(GEN / 2 - kay, 0, 1, 0, () => {
      icinde(0, 0, 1, 0, () => { atolye(t, z); });
      const e = (1 - (DAR ? 1 : sl)) * 900; kirp(() => kos([870 + e, -10, 1700 + e, -10, 1700 + e, 910, 730 + e, 910]), () => ev(t - .8, z));
      cek('#fff', 14, () => kos([870 + e, -10, 730 + e, 910]));
      soluk(1 - son, () => { hap('Atölyede', DAR ? 380 : 420, 56 + 10, B(t, .8), 'yesil', 38); hap('Evden', DAR ? 1080 : 1060, 66, B(t, DAR ? 3.2 : 1.5), 'amber', 38); });
    });
    if (son <= 0) return;
    soluk(.62 * son, () => dol('#1a0d4d', () => c.rect(0, 0, GEN, 900))); parla(GEN / 2, 450, 620 * son, '150,110,255', .7);
    icinde(GEN / 2, ara(1300, 440, C(t, 5.1, .9)), 1, Math.sin(z * .9) * .012, () => {
      tablet(-330, -215, 660, 430, lg(0, -215, 0, 215, '#5fd0ff', '#2a86e8'), () => {
        dol('#e9fbff', () => { [[120, 70, 34], [160, 58, 42], [204, 72, 30], [500, 100, 28], [536, 90, 36], [574, 102, 26]].forEach(([x, y, r]) => { c.moveTo(x + r, y); dai(x + sin(z * .4) * 0, y, r); }); }); dol('#2fb98f', () => { c.moveTo(0, 340); c.quadraticCurveTo(200, 290, 400, 338); c.quadraticCurveTo(540, 366, 660, 320); c.lineTo(660, 430); c.lineTo(0, 430); });
        [0, 1, 2, 3].forEach(i => { const b = sekti(d(t, 5.9 + i * .22, .6)); if (b > 0) for (let j = 0; j <= i; j++) blok(150 + i * 92, ara(-160, 316 - j * 54, b), 84, 54, ['mercan', 'amber', 'yesil', 'mor'][i]); });
        yazi('1 + 2 + 3 + 4 = 10', 330, 392, 38 , '#fff');
      });
      [-1, 0, 1].forEach((q, i) => { const b = B(t, 7 + i * .22, .6); if (b > 0) { parla(q * 150, -232 - (q ? 0 : 26), 110, '255,200,80', .6 * b); icinde(q * 150, -232 - (q ? 0 : 26), b, q * .16, () => { yildiz(0, 0, 66, '#c96a00'); yildiz(0, -5, 62, lg(0, -60, 0, 60, '#ffe37a', '#ffa51f')); }); } });
      hap('Atomica App', 0, 292, B(t, 6.6), 'amber', 40);
    }); konfeti(t - 7.5, GEN / 2, 330, 46, 1.1);
  };
  /* Büyüyen daireyle sahne geçişi */
  const gecis = (k, x, y, eski, yeni) => { if (k <= 0) return eski(); if (k >= 1) return yeni(); eski(); const r = k * k * 1750; kirp(() => dai(x, y, r), yeni); cek(lg(0, y - r, 0, y + r, '#ffcb5c', '#f08a0a'), 26, () => dai(x, y, r)); };
  const BAS = [0, 9, 17.4], SON = 27.2;
  const surec = (t, z) => {
    if (t < 8.4) bolum1(t, z);
    else if (t < 9.6) gecis(yum(d(t, 8.4, 1.1)), GEN / 2 + 190, 640, () => bolum1(t, z), () => bolum2(t - 9, z));
    else if (t < 16.8) bolum2(t - 9, z);
    else if (t < 18) gecis(yum(d(t, 16.8, 1.1)), GEN / 2 + (DAR ? 320 : 530), 330, () => bolum2(t - 9, z), () => bolum3(t - 17.4, z));
    else if (t < 26.2) bolum3(t - 17.4, z);
    else gecis(yum(d(t, 26.2, 1)), GEN / 2, 450, () => bolum3(t - 17.4, z), () => bolum1(0, z));
  };

  /* ================= FARKIMIZ NE? (800 × 600) ================= */
  const anlayarak = (t, z) => {
    zemin(800, 600, z, MOR); const X = 72, W = 656, son = P(t, 5.7, .6), esit = d(t, 5.2, .4);
    const yarik = (y, n, t0, r, yaz) => { const b = B(t, t0, .5); if (b <= 0) return; const a = P(t, t0 + .7, .45) * 9; icinde(X + W / 2, y + 32, 1, 0, () => { c.translate(-X - W / 2, -y - 32); for (let i = 0; i < n; i++) { const w = W / n; soluk(b * (i ? 1 - .62 * esit : 1), () => { if (a < .5) { if (!i) blok(X, y, W, 64, r); } else blok(X + i * w + a / 2, y, w - a, 64, r); }); if (a > 4) soluk(i ? 1 - .5 * esit : 1, () => kesir('1', yaz, X + i * w + w / 2, y + 29, 21, '#fff')); } const m = d(t, t0 + .55, .35); if (m > 0 && m < 1) for (let i = 1; i < n; i++) cek('#fff', 5, () => kos([X + i * W / n, y - 14, X + i * W / n, y - 14 + 92 * m])); }); };
    soluk(B(t, .3, .5) * (1 - .55 * esit), () => blok(X, 40, W, 64, 'mercan')); if (t > .5) soluk(1 - .4 * esit, () => yazi('1 bütün', X + W / 2, 69, 29, '#fff'));
    yarik(114, 2, 1.2, 'amber', '2');
    const at = d(t, 4.1, .75), uc = yum(at), w4 = W / 4, bx = 300, by = 360;
    const ceyrek = (x, y, a) => { blok(x + 4, y, w4 - 8, 64, 'yesil', a); soluk(a, () => kesir('1', '4', x + w4 / 2, y + 29, 21, '#fff')); };
    c.setLineDash([12, 10]); soluk(.55 * d(t, 2.6, .4) * (1 - esit), () => [0, 1].forEach(i => cek('#fff', 3, () => kut(X + i * w4 + 6, 190, w4 - 12, 60, 12)))); c.setLineDash([]);
    if (t > 2.7) ceyrek(X, ara(-80, 188, sekti(d(t, 2.7, .7))), 1);
    if (esit > 0) { parla(X + W / 4, 184, 260 * esit, '255,220,120', .55 - .2 * son); cek('#fff', 6, () => kut(X - 4, 106, W / 2 + 8, 154, 20)); isilti(X + W / 2 + 6, 108, 24 * esit * (1 + .2 * sin(z * 4)), '#ffe28a'); }
    golge(215, 580, 190, 26, .4);
    const el = t < 3.2 ? 0 : t < 4.1 ? P(t, 3.2, .5) : 1 - P(t, 4.5, .5), hx = ara(96, 152, el), hyy = ara(198, -18, el);
    const elx = 206 + hx * 1.02, ely = 452 + hyy * 1.02;
    kisi(206, 452, 1.02, { ...CAN, ust: RENK.mavi, z, h: 220, bakx: .5, baky: t < 5.2 ? -.9 : .1, egim: .05, agiz: esit > .5 ? 'sevinc' : t > 3.2 ? 'gul' : 'dusun', kas: t < 3 ? 1 : 0, sol: [ara(-70, -138, B(t, 5.3, .5)), ara(200, -52, B(t, 5.3, .5)), -1], sag: [hx, hyy, 1] });
    if (t > 3.2) { const x0 = elx - w4 / 2, y0 = ely - 74; ceyrek(ara(x0, X + w4, uc), ara(y0, 188, uc) - sin(at * Math.PI) * 60, d(t, 3.2, .25)); }
    const k = B(t, 5.8, .6); if (k > 0) icinde(556, 420, k, 0, () => { c.save(); c.shadowColor = 'rgba(20,8,60,.45)'; c.shadowBlur = 24; c.shadowOffsetY = 9; dol('#fff', () => kut(-186, -76, 372, 152, 32)); c.restore(); kesir('1', '4', -134, 0, 44, '#0f9472'); yazi('+', -74, 0, 48, '#4a2391'); kesir('1', '4', -14, 0, 44, '#0f9472'); soluk(d(t, 6.5, .3), () => yazi('=', 50, 0, 48, '#4a2391')); icinde(120, 0, B(t, 6.7, .5), 0, () => kesir('1', '2', 0, 0, 54, '#f08a0a')); });
  };
  const TAS = [[96, 452], [246, 408], [396, 356], [546, 298], [694, 232]];
  const yolundan = (t, z) => {
    gok(800, 600, z, GUNBATIMI, 18); gunes(118, 116, 42, z);
    dag(120, 470, 420, 170, '#a57be0', '#946ad6', false); dag(640, 470, 520, 250, '#7a4bc6', '#5f34aa'); dag(420, 470, 360, 190, '#8a5bd2', '#7146bd');
    soluk(.9, () => icinde(((z * 9) % 1000) - 100, 0, 1, 0, () => { [[0, 200, 22], [26, 190, 30], [58, 200, 24]].forEach(([x, y, r]) => dol('#fff', () => dai(x, y, r))); dol('#fff', () => kut(-22, 198, 104, 26, 13)); }));
    dol('#33b186', () => { c.moveTo(-10, 480); c.quadraticCurveTo(220, 432, 440, 476); c.quadraticCurveTo(640, 506, 810, 452); c.lineTo(810, 610); c.lineTo(-10, 610); }); dol('#22946f', () => { c.moveTo(-10, 540); c.quadraticCurveTo(260, 500, 500, 548); c.quadraticCurveTo(680, 580, 810, 536); c.lineTo(810, 610); c.lineTo(-10, 610); });
    [[30, 476, .8], [168, 470, .7], [772, 474, .8], [470, 486, .6]].forEach(a => agac(...a, z));
    const dus = sekti(d(t, 3.3, .8));
    TAS.forEach(([x, y], i) => { if (i === 2 && t < 3.3) { soluk(.6 + .4 * sin(z * 5), () => { c.setLineDash([12, 10]); cek('#fff', 5, () => kut(x - 56, y, 112, 596 - y, 14)); c.setLineDash([]); }); return; }
      const yy = i === 2 ? ara(-560, y, dus) : y; golge(x + 14, 588, 90, 16, .35); const [a, b, k] = RENK[['mavi', 'yesil', 'amber', 'mercan', 'mor'][i]];
      dol(lg(x - 56, 0, x + 56, 0, a, b), () => kut(x - 56, yy, 112, 620 - y, 14)); dol(k, () => kut(x + 22, yy, 34, 620 - y, [0, 14, 0, 0])); dol('rgba(255,255,255,.45)', () => kut(x - 48, yy + 6, 96, 9, 5)); soluk(.35, () => { for (let q = 1; q < 6; q++) dol('#fff', () => c.rect(x - 56, yy + q * 54, 112, 3)); }); if (i === 2 && dus > .99) { const g = 1 - d(t, 4.1, .8); isilti(x - 62, y - 8, 26 * g, '#fff'); isilti(x + 66, y + 14, 20 * g, '#ffe28a'); } });
    const [fx, fy] = TAS[4]; c.lineCap = 'round'; cek('#fff', 7, () => kos([fx + 36, fy, fx + 36, fy - 200])); dol(lg(0, fy - 200, 0, fy - 134, '#ff8b98', '#e2435a'), () => { c.moveTo(fx + 38, fy - 200); c.quadraticCurveTo(fx + 60, fy - 200 + sin(z * 4) * 8, fx + 98, fy - 172 + sin(z * 4 + 1) * 6); c.quadraticCurveTo(fx + 64, fy - 152 + sin(z * 4) * 6, fx + 38, fy - 146); });
    const zip = [1, 4.6, 5.45, 6.3], n = zip.filter(a => t >= a).length, k = n ? d(t, zip[n - 1], .6) : 1, a = TAS[Math.max(0, n - 1)], b = TAS[n], e = n ? yum(k) : 1, px = ara(a[0], b[0], e) - (n === 4 ? 16 * e : 0), hop = sin(k * Math.PI) * 78 * (n ? 1 : 0), sev = t > 6.95, zipla = sev ? Math.abs(sin((t - 6.95) * 5.5)) * 26 * (1 - d(t, 8.2, .8)) : 0, py = ara(a[1], b[1], e) - hop - zipla, uc = n && k < 1;
    kisi(px, py - 97, .52, { ...ELA, z, h: 120, kol: 60, bacak: uc ? .9 : .001, bakx: sev ? 0 : .8, baky: t > 1.8 && t < 4.4 ? .8 : -.1, agiz: sev ? 'sevinc' : t > 1.8 && t < 3.6 ? 'dusun' : 'gul', kas: t > 1.8 && t < 3.6 ? 1 : 0, sol: sev || uc ? [-124, -44, -1] : [-92, 138, 1], sag: sev || uc ? [124, -44, 1] : [92, 138, -1] });
    hap('Eksik temel', 440, 316, t < 3.1 ? B(t, 1.9) : 1 - P(t, 3.1, .25), 'mercan', 31); hap('Tamamlandı', 396, 440, t < 6 ? B(t, 4) : 1 - P(t, 6, .3), 'beyaz', 27); hap('Yeni kavram', 470, 92, B(t, 7.1), 'amber', 33); konfeti(t - 6.95, 690, 170, 30, .62);
  };
  const keyifle = (t, z) => {
    zemin(800, 600, z, LACI); const cz = t > 6.1, ip = t > 3 && !cz;
    parla(520, 270, 420, '110,200,255', .4);
    tablet(330, 66, 424, 372, lg(0, 60, 0, 440, '#fffdf6', '#e3ecff'), () => {
      dol(lg(0, 0, 424, 0, '#7446cf', '#1c97ea'), () => c.rect(0, 0, 424, 70)); yazi(cz ? '3 × 4 = 12' : '3 × 4 = ?', 212, 36, 38, '#fff');
      for (let j = 0; j < 3; j++) { const yan = d(t, 3.6 + j * .75, .35), acik = yan * (cz ? 1 : 1); if (yan > 0) dol(`rgba(255,185,56,${.32 * yan})`, () => kut(34, 84 + j * 62, 296, 56, 18)); for (let i = 0; i < 4; i++) { const b = B(t, .5 + (j * 4 + i) * .06, .45); if (b > 0) icinde(72 + i * 72, 112 + j * 62, b * (1 + .12 * sin(d(t, 3.6 + j * .75, .5) * Math.PI)), 0, () => acik > .5 ? top(0, 0, 23, '#ffe37a', '#f08a0a') : top(0, 0, 23, '#8fd8ff', '#1c7fe0')); } icinde(368, 112 + j * 62, B(t, 3.8 + j * .75, .4), 0, () => yazi(String(4 * (j + 1)), 0, 0, 36, '#f08a0a')); }
      [['7', 0], ['12', 1], ['16', 2]].forEach(([s, i]) => { const v = i === 1 && cz, b = B(t, 1.3 + i * .12, .45); if (b > 0) icinde(84 + i * 128, 318, b * (v ? 1 + .1 * sin(d(t, 6.1, .5) * Math.PI) : 1), 0, () => { blok(-52, -34, 104, 68, v ? 'yesil' : 'mor'); yazi(s, 0, -4, 36, '#fff'); }); }); tik(262, 286, 19, B(t, 6.25));
    });
    golge(190, 584, 190, 24, .45);
    const uz = P(t, 5.7, .4), se = P(t, 6.4, .4), sev = t > 6.5, zp = sev ? Math.abs(sin((t - 6.5) * 6)) * 24 * (1 - d(t, 8, .8)) : 0;
    kisi(178, 436 - zp, 1.12, { ...DENIZ, ust: RENK.mercan, z, h: 220, kol: 122, bakx: sev ? .2 : .95, baky: ip ? -.2 : .1, egim: t > 1.8 && !cz ? .08 : 0, agiz: sev ? 'sevinc' : t > 1.8 && t < 3.3 ? 'dusun' : 'gul', kas: t > 1.8 && t < 3.3 ? 1 : 0, sol: [ara(-70, -138, se), ara(276, -140, se), -1], sag: [ara(ara(70, 236, uz), 138, se), ara(ara(276, -34, uz), -140, se), 1] });
    const sr = t < 3 ? B(t, 1.9) : 1 - P(t, 3, .25); if (sr > 0) icinde(268, 214, sr, .1 + sin(z * 3) * .06, () => { dol('#fff', () => dai(0, 0, 38)); yazi('?', 0, 0, 52, '#7446cf'); });
    const am = t < 6 ? B(t, 3.1) : 1 - P(t, 6, .3); if (am > 0) { parla(232, 196, 150, '255,215,110', .8 * am); icinde(232, 204, am, sin(z * 2) * .05, () => { dol(rg(-10, -24, 4, 58, '#fffbd6', '#ffd44d', '#ffa51f'), () => { c.arc(0, -16, 40, Math.PI * .8, Math.PI * .2); c.lineTo(17, 34); c.lineTo(-17, 34); c.closePath(); }); [36, 46].forEach(y => dol('#cfc4ee', () => kut(-17, y, 34, 8, 4))); }); hap('İpucu', 232, 122, B(t, 3.3) * am, 'amber', 31); }
    [0, 1, 2].forEach(i => { const b = B(t, 6.7 + i * .2, .5); if (b > 0) icinde(440 + i * 102, 502, b, (i - 1) * .12, () => { yildiz(0, 4, 44, '#c96a00'); yildiz(0, 0, 41, lg(0, -40, 0, 40, '#ffe37a', '#ffa51f')); }); }); konfeti(t - 6.5, 530, 260, 40, .72);
  };

  /* ================= ATÖLYE NASIL AÇILIR? (1600 × 900, telefonda ortadaki 1125) ================= */
  const KURUCU = { ten: ['#f3c6a2', '#d99868'], sac: ['#4a3024', '#241510'], tip: 'kisa', ust: RENK.mavi, onluk: '#fff', faz: .9 };
  const OGRT = { ten: ['#e8b088', '#c58457'], sac: ['#3a2233', '#1d0f1a'], tip: 'uzun', ust: RENK.mercan, faz: 2.2 };
  const ortala = f => icinde(GEN / 2 - 800, 0, 1, 0, f);
  const telefon = q => icinde(q * 86, -68, 1, q * .16, () => { dol(K, () => kut(-17, -38, 34, 76, 10)); dol('#454dba', () => kut(-12, -33, 24, 66, 6)); [-10, 4, 18].forEach(y => { dol(K, () => kut(-19, y - 2, 24, 13, 6)); dol('#ffd0ae', () => kut(-17, y, 20, 9, 4)); }); });
  const dalga = (x, y, q, t, z) => [0, 1, 2].forEach(i => soluk(d(t, .5, .4) * (.25 + .75 * Math.max(0, sin(z * 5 - i * 1.1))), () => cek('#fff', 7, () => c.arc(x, y, 26 + i * 22, q > 0 ? -.7 : Math.PI - .7, q > 0 ? .7 : Math.PI + .7))));
  const dukkan = (x, y, s, k = 1) => icinde(x, y, s * k, 0, () => { dol('#2a2f86', () => kut(-74, -40, 148, 104, 8)); dol('#ffcb5c', () => kut(-16, 6, 32, 58, 4)); [-60, 30].forEach(a => dol('#8fd8ff', () => kut(a, 8, 30, 32, 5))); for (let i = 0; i < 6; i++) dol(i % 2 ? '#fff' : '#ec5066', () => { c.moveTo(-84 + i * 28, -44); c.lineTo(-56 + i * 28, -44); c.lineTo(-56 + i * 28, -18); c.arc(-70 + i * 28, -18, 14, 0, Math.PI); c.closePath(); }); });
  const gorusme = (t, z) => ortala(() => {
    dol(lg(0, 0, 0, 900, '#ffb27a', '#d9607c'), () => c.rect(-80, 0, 1760, 900)); parla(520, 330, 520, '255,240,190', .5);
    icinde(262, 300, 1, 0, () => { dol('#b9466a', () => c.rect(-60, 0, 170, 14)); blok(-46, -62, 44, 62, 'mor'); blok(4, -46, 40, 46, 'amber'); blok(50, -74, 36, 74, 'mavi'); });
    icinde((1 - C(t, 0, .8)) * 500, 0, 1, 0, () => { kirp(() => kos([850, -10, 1700, -10, 1700, 910, 750, 910]), () => { dol(lg(0, 0, 0, 900, '#3b6fd6', '#2a2f86'), () => c.rect(700, 0, 1000, 900)); parla(1040, 380, 480, '120,200,255', .45); [[1330, 640], [890, 110], [1300, 90]].forEach(([x, y], i) => soluk(.2, () => icinde(x, y, 1.1, sin(z * .5 + i) * .1, ikon[i]))); });
      kisi(1000, 570, 1.25, { ...HOCA, z, bakx: t > 2 ? .7 : -.5, baky: t > 2 ? .25 : 0, egim: .05 * sin(z * 1.5), agiz: 'gul', sol: [-84, -48, -1], sag: [ara(80, 122, P(t, 1.8, .5)), 128 + sin(z * 6) * 5 * d(t, 2, .3) * (1 - d(t, 5, .4)), -1], onde: () => telefon(-1) });
      icinde(1238, 366, B(t, 1.2, .6), .04, () => { golge(0, 178, 120, 18, .3); dol('#171b5c', () => kut(-118, -158, 236, 322, 22)); dol(lg(0, -150, 0, 150, '#fff', '#e7e0fa'), () => kut(-108, -148, 216, 302, 15)); dol('#ffb938', () => kut(-46, -174, 92, 34, 12)); yazi('Planınız', 0, -106, 31, '#4a2391'); ['Nerede?', 'Kimler için?', 'Ne zaman?'].forEach((s, i) => { soluk(d(t, 1.7 + i * .3, .3), () => { cek('#c7b6ec', 4, () => dai(-78, -46 + i * 72, 15)); yazi(s, -48, -46 + i * 72, 25, '#23134f', 600, 'left'); }); tik(-78, -46 + i * 72, 17, B(t, 2.6 + i * .95, .45)); }); });
    });
    cek('#fff', 14, () => kos([850 + (1 - C(t, 0, .8)) * 500, -10, 750 + (1 - C(t, 0, .8)) * 500, 910]));
    kisi(470, 570, 1.25, { ...KURUCU, z, bakx: .5, baky: t > 1.6 ? -.45 : 0, egim: -.05 * sin(z * 1.4), agiz: t < 5 ? 'konus' : 'sevinc', sag: [84, -48, 1], sol: [ara(-80, -140, P(t, .8, .5)), ara(190, 20, P(t, .8, .5)) + sin(z * 3.4) * 14, -1], onde: () => telefon(1) });
    dalga(664, 470, 1, t, z); 
    const b = B(t, 1.5, .6); if (b > 0) { [[566, 330, 12], [588, 292, 18]].forEach(([x, y, r]) => dol('#fff', () => dai(x, y, r * b))); icinde(630, 176 + sin(z * 1.6) * 5, b, 0, () => { dol('#fff', () => { [[-88, 14, 62], [-30, -34, 74], [48, -30, 72], [96, 18, 58], [30, 40, 66], [-40, 42, 62]].forEach(([x, y, r]) => { c.moveTo(x + r, y); dai(x, y, r); }); }); dukkan(4, 2, 1.02, B(t, 1.9, .6)); }); }
    masa(748, '#a5552f', '#5a2440'); hap('Ücretsiz ön görüşme', 800, 826, B(t, .7), 'amber', 40);
  });
  const DUVAR = [1050, 710, 1180, 710, 1180, 200, 420, 200, 420, 710, 910, 710];
  const ucu = (n, m) => { for (let i = 0; i < n.length - 2; i += 2) { const L = Math.hypot(n[i + 2] - n[i], n[i + 3] - n[i + 1]); if (m <= L) return [ara(n[i], n[i + 2], m / L), ara(n[i + 1], n[i + 3], m / L)]; m -= L; } return n.slice(-2); };
  const olcum = (t, z) => ortala(() => {
    dol(lg(0, 0, 0, 760, '#8fd6d0', '#4fa9b4'), () => c.rect(-80, 0, 1760, 900)); parla(520, 260, 460, '255,250,220', .5);
    dol(lg(0, 730, 0, 900, '#e0a066', '#b26a3c'), () => c.rect(-80, 730, 1760, 200)); dol('#fff', () => c.rect(-80, 716, 1760, 18)); for (let i = 0; i < 12; i++) cek('rgba(90,40,20,.25)', 3, () => kos([800 + (i - 5.5) * 130, 736, 800 + (i - 5.5) * 230, 900]));
    dol('#fff', () => kut(440, 120, 330, 250, 12)); kirp(() => kut(456, 136, 298, 218, 6), () => { dol(lg(0, 130, 0, 360, '#4fa8f0', '#cdeeff'), () => c.rect(450, 130, 320, 240)); dol('#fff', () => { [[540, 210, 22], [566, 198, 28], [598, 212, 22]].forEach(([x, y, r]) => { const s = x + sin(z * .3) * 24; c.moveTo(s + r, y); dai(s, y, r); }); }); dol('#33b186', () => c.ellipse(610, 372, 230, 60, 0, 0, T)); }); dol('#fff', () => c.rect(599, 130, 12, 230));
    dol('#fff', () => kut(1010, 250, 230, 474, 12)); dol(lg(1026, 0, 1226, 0, '#ff7d8c', '#d9465c'), () => kut(1026, 266, 200, 458, 6)); dol('rgba(255,255,255,.75)', () => dai(1126, 370, 36)); dol('#ffcb5c', () => dai(1054, 510, 11));
    const y = P(t, .5, 2.2), yuru = t > .5 && t < 2.7, hx = ara(560, 1130, y), ex = hx - 74;
    golge(380, 806, 100, 16, .35); golge(hx, 806, 100, 16, .35);
    kisi(380, 512, 1.04, { ...KURUCU, z, bacak: .001, bakx: .8, agiz: t > 2.6 ? 'sevinc' : 'gul', sol: [-92, 190, 1], sag: [98, 122, -1] });
    kisi(hx, 512, 1.04, { ...HOCA, z, bacak: yuru ? sin(z * 9) : .001, bakx: yuru ? .5 : -.7, baky: .1, agiz: 'gul', sag: t > 2.5 ? [ara(92, 126, B(t, 2.5, .5)), ara(190, -30, B(t, 2.5, .5)), 1] : [92, 190 + sin(z * 9) * 12, -1], sol: [-74, 122, 1] });
    if (ex > 492) { dol('#c96a00', () => c.rect(484, 628, ex - 484, 26)); dol(lg(0, 626, 0, 650, '#ffdf7a', '#ffb52e'), () => c.rect(484, 624, ex - 484, 24)); for (let x = 500, i = 1; x < ex - 8; x += 18, i++) cek('#5a2a10', 3, () => kos([x, 624, x, i % 5 ? 633 : 640])); }
    dol(K, () => kut(474, 616, 16, 44, 4)); icinde(ex, 636, 1, 0, () => { dol(K, () => kut(-34, -34, 66, 66, 18)); dol(lg(0, -30, 0, 30, '#ff8b98', '#d9465c'), () => kut(-29, -29, 56, 56, 14)); dol('#fff', () => dai(-1, -1, 13)); });
    hap('Mekân keşfi', 800, 66, B(t, .4), 'amber', 40); tik(1256, 482, 40, B(t, 2.7, .5));
  });
  const plan = (t, z) => { zemin(GEN, 900, z, LACI); ortala(() => {
    icinde(800, 455, 1, sin(z * .8) * .004, () => { c.translate(-800, -455);
      golge(800, 836, 470, 26, .5); dol('#fff', () => kut(322, 112, 956, 700, 20)); dol(lg(330, 120, 1270, 800, '#2f7be0', '#1a49a8'), () => kut(336, 126, 928, 672, 12));
      soluk(.16, () => { for (let i = 1; i < 23; i++) cek('#fff', 2, () => kos([336 + i * 40, 126, 336 + i * 40, 798])); for (let i = 1; i < 17; i++) cek('#fff', 2, () => kos([336, 126 + i * 40, 1264, 126 + i * 40])); });
      const L = 2400, p = P(t, .35, 1.9); c.lineCap = c.lineJoin = 'round'; if (p > 0) { c.setLineDash([L * p, 4000]); cek('#fff', 15, () => kos(DUVAR)); c.setLineDash([]); }
      soluk(d(t, 2.1, .4), () => { cek('#fff', 6, () => kos([910, 710, 910, 580])); c.setLineDash([10, 12]); cek('#fff', 4, () => c.arc(910, 710, 132, -Math.PI / 2, 0)); c.setLineDash([]); });
      const kon = (x, y, k, f) => { const b = B(t, k, .5); if (b > 0) icinde(x, y, b, 0, f); };
      kon(800, 226, 2.1, () => { blok(-150, -14, 300, 34, 'mavi'); }); kon(800, 278, 2.3, () => yazi('Akıllı tahta', 0, 0, 27, '#fff', 600));
      kon(452, 440, 2.4, () => blok(-20, -130, 42, 260, 'amber')); kon(1148, 380, 2.55, () => blok(-22, -120, 42, 240, 'amber')); kon(516, 440, 2.7, () => icinde(0, 0, 1, -Math.PI / 2, () => yazi('Raflar', 0, 0, 27, '#fff', 600)));
      [[640, 420, 'yesil'], [960, 420, 'mercan'], [690, 604, 'mor']].forEach(([x, y, r], i) => kon(x, y, 2.9 + i * .28, () => { [-52, 0, 52].forEach(a => [-1, 1].forEach(q => { dol('#0f3580', () => dai(a, q * 58 + 3, 18)); dol('#fff', () => dai(a, q * 58, 17)); })); blok(-84, -42, 168, 84, r); }));
      const u = ucu(DUVAR, L * p); soluk(d(t, .1, .25) * (1 - d(t, 2.4, .3)), () => kalem(u[0], u[1], .55, 1.1));
      hap('Atölye planı', 800, 112, B(t, .3), 'amber', 40); });
  }); };
  const kesif = (t, z) => t < 3.3 ? olcum(t, z) : t < 4.2 ? gecis(yum(d(t, 3.3, .9)), GEN / 2, 636, () => olcum(t, z), () => plan(t - 3.6, z)) : plan(t - 3.6, z);
  const kurulum = (t, z) => ortala(() => {
    dol(lg(0, 0, 0, 740, '#6b45c4', '#8a5fd8'), () => c.rect(-80, 0, 1760, 900)); parla(800, 260, 620, '255,235,200', .4);
    [420, 800, 1180].forEach((x, i) => { const a = d(t, .3 + i * .15, .2); dol('#fff', () => kut(x - 90, 0, 180, 18, 8)); soluk(a * .4, () => dol(lg(0, 18, 0, 330, 'rgba(255,244,200,.8)', 'rgba(255,244,200,0)'), () => kos([x - 90, 18, x + 90, 18, x + 190, 330, x - 190, 330]))); });
    dol(lg(0, 730, 0, 900, '#e0a066', '#b26a3c'), () => c.rect(-80, 730, 1760, 200));
    /* tahta */
    const b = sekti(d(t, .3, .8)); icinde(0, ara(-460, 0, b), 1, 0, () => { dol('#171b5c', () => kut(520, 92, 560, 316, 20)); dol(lg(0, 100, 0, 400, '#eaf6ff', '#c3e2f8'), () => kut(536, 108, 528, 284, 10)); const s = d(t, 3.9, .5); soluk(1 - s, () => yazi('Matematik Atölyesi', 800, 250, 48, '#4a2391')); soluk(s, () => { dilimli(646, 250, 80, 2, 1, '#ffa51f', '#d5dcf5'); yazi('=', 800, 250, 76, '#4a2391'); dilimli(954, 250, 80, 4, 2, '#ffa51f', '#d5dcf5'); }); });
    /* raflar */
    [[272, .9], [1132, 1.1]].forEach(([x, k], j) => { const e = C(t, k, .6); icinde((j ? 1 : -1) * (1 - e) * 560, 0, 1, 0, () => { dol('#5a2f1c', () => kut(x - 6, 136, 208, 602, 12)); dol('#f2b877', () => kut(x, 142, 196, 590, 8)); [0, 1, 2, 3].forEach(i => { const y = 152 + i * 146; dol('#a5653a', () => c.rect(x + 12, y, 172, 128)); }); [0, 1, 2, 3].forEach(i => { const y = 280 + i * 146, a = B(t, 1.5 + i * .16 + j * .1, .45); if (a <= 0) return; icinde(x + 98, y, a, 0, () => { if ((i + j) % 4 === 0) [['mercan', -76, 50], ['amber', -34, 74], ['yesil', 8, 58], ['mavi', 46, 84]].forEach(([r, q, h]) => blok(q, -h, 34, h, r)); if ((i + j) % 4 === 1) { dol('#45d3a8', () => kos([-74, 0, -38, -72, -2, 0])); dol('#0f9472', () => kos([-38, -72, -2, 0, -26, 0])); top(42, -36, 35, '#ff9aa6', '#d9465c'); } if ((i + j) % 4 === 2) { dilimli(-34, -44, 42, 6, 3, '#ffa51f'); blok(24, -48, 48, 48, 'mor'); } if ((i + j) % 4 === 3) { [0, 1, 2].forEach(q => blok(-72, -28 - q * 28, 140 - q * 36, 28, ['mavi', 'yesil', 'amber'][q])); } }); }); }); });
    /* kişiler */
    const g = q => (1 - C(t, 3.4 + q * .25, .7)) * 520, son = t > 6.2;
    if (t > 3.3) { kisi(1000, 566 + g(0), 1.12, { ...HOCA, z, bakx: -.6, baky: .1, agiz: son ? 'sevinc' : 'konus', sag: [92, 200, -1], sol: [ara(-92, -128, P(t, 4.2, .5)), ara(190, -62, P(t, 4.2, .5)) + sin(z * 3) * 8, -1] });
      kisi(480, 580 + g(1), 1.12, { ...KURUCU, ust: RENK.yesil, z, bakx: .8, baky: ara(-.2, .5, d(t, 5, .3)), agiz: son ? 'sevinc' : 'gul', sol: [-70, 190, 1], sag: [84, 166, -1] });
      kisi(740, 580 + g(2), 1.12, { ...OGRT, z, bakx: son ? 0 : -.3, baky: .5, agiz: son ? 'sevinc' : 'gul', sol: [ara(-70, -104, P(t, 5, .4)), ara(190, 116, P(t, 5, .4)), 1], sag: [76, 190, -1] }); }
    /* masa */
    const m = sekti(d(t, 1.6, .8)); icinde(0, ara(-900, 0, m), 1, 0, () => { golge(720, 880, 480, 22, .4); [380, 1050].forEach(x => dol('#23134f', () => c.rect(x, 780, 20, 110))); dol('#cfc4ee', () => kut(300, 762, 840, 34, 14)); dol('#fff', () => kut(300, 744, 840, 34, 14)); });
    if (t > 2.4) { const s = (i, a) => ara(-300, 0, sekti(d(t, a, .6))); icinde(0, s(0, 2.4), 1, 0, () => blok(500, 688, 260, 58, 'mercan')); icinde(0, s(1, 2.65), 1, 0, () => blok(500, 630, 130, 58, 'amber')); if (t > 5.2) [0, 1].forEach(i => { const y = ara(500, 630, sekti(d(t, 5.2 + i * .4, .5))); if (t > 5.2 + i * .4) { blok(630 + i * 65, y, 65, 58, 'yesil'); yazi('¼', 662 + i * 65, y + 26, 28, '#fff'); } }); if (t > 2.9) { yazi('1', 630, 714, 34, '#fff'); yazi('½', 565, 656, 34, '#fff'); } icinde(0, s(2, 2.8), 1, 0, () => { top(890, 716, 29, '#8fd8ff', '#1c7fe0'); blok(940, 690, 56, 56, 'mor'); dol('#ffb938', () => kos([1030, 745, 1062, 684, 1094, 745])); }); }
    const h1 = t < 3.2 ? B(t, .5) : 1 - P(t, 3.2, .3); hap('Kurulum', 800, 846, h1, 'amber', 40); hap('Öğretmen eğitimi', 800, 846, B(t, 3.8), 'yesil', 40);
    if (son) { isilti(790, 612, 24 * (1 - d(t, 6.9, .6)), '#fff'); konfeti(t - 6.2, 640, 600, 22, .7); }
  });
  const balon = (x, y, r, k, z) => { const s = sin(z * 1.3 + x) * 8; cek('rgba(255,255,255,.8)', 3, () => { c.moveTo(x + s, y + r); c.quadraticCurveTo(x - s, y + r + 50, x, y + r + 100); }); dol(rg(x + s - r * .3, y - r * .35, r * .1, r * 1.35, ...RENK[k]), () => c.ellipse(x + s, y, r * .88, r, 0, 0, T)); dol('rgba(255,255,255,.55)', () => c.ellipse(x + s - r * .3, y - r * .42, r * .16, r * .26, .5, 0, T)); };
  const acilis = (t, z) => ortala(() => {
    const kes = 2.7, ac = P(t, kes + .15, .9), sev = t > kes, el = B(t, kes, .5), zp = (i, h = 26) => sev ? Math.abs(sin((t - kes) * 5.4 + i)) * h * (1 - d(t, 6.6, .8)) : 0;
    dol(lg(0, 0, 0, 760, '#3f9be8', '#a5dcf7', '#fdeccd'), () => c.rect(-80, 0, 1760, 900)); gunes(196, 120, 46, z);
    dol('#fff', () => [[1380, 130, 34], [1424, 112, 44], [1470, 132, 32], [60, 260, 28], [98, 246, 36], [138, 262, 26]].forEach(([x, y, r]) => { const s = x + sin(z * .25) * 18; c.moveTo(s + r, y); dai(s, y, r); }));
    dol('#33b186', () => c.rect(-80, 700, 1760, 60)); [[150, 720, 2.1], [1450, 720, 2.2], [60, 730, 1.7], [1545, 730, 1.7]].forEach(a => agac(...a, z));
    dol(lg(0, 742, 0, 900, '#d8cdf0', '#a99bd0'), () => c.rect(-80, 742, 1760, 200)); dol('#f3eefc', () => c.rect(-80, 742, 1760, 10));
    /* bina */
    dol('#1a1f66', () => kut(300, 70, 1000, 676, 22)); dol(lg(0, 80, 0, 740, '#454dba', '#2a2f86'), () => kut(312, 82, 976, 662, 14));
    [[352, 'mercan', 'amber', 'yesil'], [1012, 'mavi', 'mor', 'mercan']].forEach(([x, ...r]) => { dol('#fff', () => kut(x, 300, 236, 270, 14)); dol(lg(0, 310, 0, 560, '#fff1c2', '#ffcf7a'), () => kut(x + 12, 312, 212, 246, 8)); dol('#c98a45', () => c.rect(x + 12, 486, 212, 12)); r.forEach((k, i) => blok(x + 32 + i * 62, 486 - 56 - i * 22, 50, 56 + i * 22, k)); });
    dol('#fff', () => kut(626, 292, 348, 454, 12)); kirp(() => c.rect(640, 306, 320, 438), () => { dol(lg(0, 300, 0, 744, '#fff6d6', '#ffc766'), () => c.rect(640, 306, 320, 440)); parla(800, 470, 260, '255,240,180', ac); [0, 1].forEach(i => { const w = 160 * (1 - .8 * ac), x = i ? 960 - w : 640; dol(lg(x, 0, x + w, 0, '#ff8b98', '#d9465c'), () => c.rect(x, 306, w, 440)); dol('#8fd8ff', () => kut(x + w * .2, 340, w * .6, 170, 8)); dol('#ffcb5c', () => dai(i ? x + w * .1 : x + w * .9, 560, 9)); }); });
    /* tabela */
    golge(800, 262, 380, 20, .4); dol(lg(0, 110, 0, 250, '#ffcb5c', '#f08a0a'), () => kut(412, 112, 776, 142, 30)); dol('#fff', () => kut(426, 126, 748, 114, 20)); icinde(490, 184, .9, 0, () => [['#7446cf', 0], ['#1c97ea', T / 3], ['#ffa51f', 2 * T / 3]].forEach(([r, a]) => icinde(0, 6, 1, a, () => cek(r, 15, () => kos([-26, 19, 0, -34]))))); yazi('Matematik Atölyesi', 836, 184, 62, '#2a1868');
    [[352, 250, 38, 'amber'], [300, 210, 42, 'mercan'], [1248, 250, 38, 'yesil'], [1302, 206, 42, 'mor']].forEach(([x, y, r, k], i) => { const u = sev ? Math.pow(Math.max(0, t - kes - .5 - i * .25), 1.7) * 46 : 0; balon(x, y - u + 120, r, k, z); });
    /* kurucu ve kurdele */
    golge(800, 790, 110, 16, .35); kisi(800, 500 - zp(0, 14), 1.02, { ...KURUCU, z, bacak: .001, agiz: sev ? 'sevinc' : 'gul', bakx: 0, baky: sev ? -.1 : .5, sol: [ara(-34, -138, el), ara(126, -50, el), sev ? -1 : 1], sag: [ara(44, 138, el), ara(126, -50, el), sev ? 1 : -1] });
    const dus = d(t, kes, .6), ku = Math.sin(yum(dus) * Math.PI / 2) * 1.35; [-1, 1].forEach(q => { icinde(800 + q * 230, 640, 1, q * -ku, () => { dol(lg(0, -14, 0, 16, '#ff7d8c', '#d11f45'), () => { c.moveTo(0, -15); c.quadraticCurveTo(-q * 115, -15 + 14 * (1 - dus), -q * 230, -15); c.lineTo(-q * 230, 15); c.quadraticCurveTo(-q * 115, 15 + 14 * (1 - dus), 0, 15); c.closePath(); }); }); golge(800 + q * 232, 790, 46, 10, .4); dol(lg(800 + q * 232 - 9, 0, 800 + q * 232 + 9, 0, '#ffe08a', '#e8930b'), () => kut(800 + q * 232 - 9, 622, 18, 168, 8)); top(800 + q * 232, 616, 18, '#ffe37a', '#f08a0a'); });
    if (!sev) { const m = .16 + .3 * Math.abs(sin(Math.max(0, t - 1.5) * 5)) * (t > 1.5); icinde(800, 636, 1.15, 0, () => { [-1, 1].forEach(q => icinde(0, 0, 1, q * m, () => { dol(K, () => kos([-10, -6, 0, -78, 10, -6])); dol('#e9ecf8', () => kos([-6, -8, 0, -70, 6, -8])); cek(K, 14, () => dai(q * -14, 36, 15)); cek('#ffa51f', 8, () => dai(q * -14, 36, 15)); })); dol('#8f96bd', () => dai(0, 0, 6)); }); }
    /* veliler ve öğrenciler */
    const gel = i => (1 - C(t, .1 + i * .18, .9)) * 620, kid = (x, o, i, q) => { golge(x - q * gel(i), 838, 74, 12, .35); kisi(x - q * gel(i), 622 - zp(i), .74, { ...o, z, bacak: gel(i) > 4 ? sin(z * 10 + i) : .001, bakx: q * (sev ? .3 : .7), agiz: sev ? 'sevinc' : 'gul', sol: [ara(-92, -128, el), ara(190, -54, el), sev ? -1 : 1], sag: [ara(92, 128, el), ara(190, -54, el), sev ? 1 : -1] }); };
    golge(322 - gel(0), 818, 96, 14, .35); kisi(322 - gel(0), 520, 1, { ...OGRT, z, bacak: gel(0) > 4 ? sin(z * 9) : .001, bakx: .7, agiz: sev ? 'sevinc' : 'gul', sol: [-92, 190, 1], sag: [ara(92, 110, el), ara(190, -40, el), sev ? 1 : -1] });
    kid(476, ELA, 1, 1); kid(1124, CAN, 2, -1); kid(1284, DENIZ, 3, -1);
    if (sev) { konfeti(t - kes, 560, 560, 34, .95); konfeti(t - kes - .15, 1040, 560, 34, .95); konfeti(t - kes - 1.6, 800, 420, 30, .9); }
    hap('Hoş geldiniz!', 800, 846, B(t, kes + 1), 'amber', 42);
  });
  const A_BAS = [0, 7.2, 15.4, 23.6], A_SON = 31.6, A_SAHNE = [gorusme, kesif, kurulum, acilis];
  const acilisFilmi = (t, z) => { const n = A_BAS.length; for (let i = 0; i < n; i++) { const bit = i < n - 1 ? A_BAS[i + 1] - .6 : A_SON - 1, sah = () => A_SAHNE[i](t - A_BAS[i], z); if (t < bit) return sah(); if (t < bit + 1 && (i === n - 1 || t < bit + 1.1)) { const y = (i + 1) % n; return gecis(yum(d(t, bit, 1)), GEN / 2, 450, sah, () => A_SAHNE[y](i < n - 1 ? t - A_BAS[y] : 0, z)); } } A_SAHNE[0](0, z); };

  /* ================= YAPAY ZEKÂ EĞİTİMİ TANITIMI (1600 × 900, telefonda ortadaki 1125). Araç adları yazıyla geçer, simgeler bize ait ================= */
  const ARAC = { ChatGPT: ['yesil', 0], Claude: ['mercan', 1], Gemini: ['mavi', 2], Seedance: ['mor', 3] };
  const simge = (n, r) => { c.lineCap = c.lineJoin = 'round'; blok(-r, -r, 2 * r, 2 * r, ['yesil', 'mercan', 'mavi', 'mor', 'amber'][n]); const s = r / 60; icinde(0, -r * .06, s, 0, () => {
    if (n === 0) { dol('#fff', () => { kut(-36, -30, 72, 50, 16); kos([-16, 18, -20, 38, 6, 18]); }); [-16, 0, 16].forEach(x => dol('#0f9472', () => dai(x, -5, 5))); }
    if (n === 1) { cek('#fff', 10, () => { kos([-20, -22, -38, 0, -20, 22]); kos([20, -22, 38, 0, 20, 22]); kos([7, -28, -7, 28]); }); }
    if (n === 2) { isilti(-6, 4, 40, '#fff'); isilti(28, -26, 18, '#fff'); }
    if (n === 3) { dol('#fff', () => { c.moveTo(-18, -30); c.lineTo(34, 0); c.lineTo(-18, 30); c.closePath(); }); cek('#fff', 8, () => { c.moveTo(-18, -30); c.lineTo(34, 0); c.lineTo(-18, 30); c.closePath(); }); }
    if (n === 4) { dol('#fff', () => kut(-40, -24, 80, 50, 25)); cek('#c96a00', 8, () => { kos([-30, 1, -10, 1]); kos([-20, -9, -20, 11]); }); dol('#ec5066', () => dai(14, 7, 6)); dol('#1c97ea', () => dai(26, -7, 6)); } }); };
  /* İstem kutusu: araç adı, harf harf yazılan istek, gönder düğmesi */
  const istem = (t, z, ad, s, y = 118) => { const b = B(t, .15, .5); if (b <= 0) return; const [r, n] = ARAC[ad], k = Math.floor(d(t, .55, 1.25) * s.length), W = 1060, bas = t > 1.95 ? 1 - .16 * sin(d(t, 1.95, .3) * Math.PI) : 1; icinde(800, y, b, 0, () => {
    c.save(); c.shadowColor = 'rgba(20,8,60,.4)'; c.shadowBlur = 26; c.shadowOffsetY = 10; dol('#fff', () => kut(-W / 2, -62, W, 124, 40)); c.restore();
    icinde(-W / 2 + 68, 0, 1, 0, () => simge(n, 40)); yazi(ad, -W / 2 + 130, -28, 30, RENK[r][2], 700, 'left'); yazi(s.slice(0, k), -W / 2 + 130, 20, 40, '#23134f', 600, 'left'); if (t < 2.2 && sin(z * 9) > -.2) { const w = c.measureText(s.slice(0, k)).width; dol('#7446cf', () => c.rect(-W / 2 + 136 + w, 0, 4, 40)); }
    icinde(W / 2 - 66, 0, bas, 0, () => { dol(lg(0, -40, 0, 40, '#ffb938', '#f58a07'), () => dai(0, 0, 40)); cek('#fff', 9, () => { kos([0, 17, 0, -17]); kos([-14, -4, 0, -18, 14, -4]); }); }); }); };
  const imlec = (x, y, s = 1) => icinde(x, y, s, 0, () => { const f = () => { kos([0, 0, 0, 52, 13, 40, 22, 60, 33, 55, 24, 36, 42, 35]); c.closePath(); }; c.lineJoin = 'round'; cek(K, 11, f); dol('#fff', f); });
  /* İstek yazılırken ortada aracın simgesi bekler, gönderilince parlayıp içerik açılır */
  const bekle = (t, z, n) => { const b = B(t, .35, .6) * (1 - P(t, 2.3, .3)), g = d(t, 1.95, .3); if (b <= 0) return; parla(800, 500, 330 + 160 * g, '255,215,140', (.35 + .5 * g) * b); icinde(800, 500 + sin(z * 2.2) * 8, b * (1 + .16 * g), sin(z * 1.6) * .05, () => simge(n, 125)); [0, 1, 2, 3].forEach(i => { const a = z * 1.5 + i * T / 4, q = 215 + 60 * g; isilti(800 + cos(a) * q, 500 + sin(a) * q * .8, 26 * b, i % 2 ? '#fff' : '#ffb938'); }); };
  const etiket = (t, s, tur) => hap(s, 800, 838, B(t, 3), tur, 44);

  const yzGiris = (t, z) => { zemin(GEN, 900, z, MOR); ortala(() => {
    parla(800, 560, 560, '255,190,90', .5); const y1 = C(t, .1, .6), y2 = C(t, .4, .6);
    soluk(y1, () => yazi('Yapay zekâyla', 800, 118 - (1 - y1) * 70, 92, '#fff', 800)); soluk(y2, () => yazi('dersinizi siz tasarlayın', 800, 214 - (1 - y2) * 50, 66, '#ffcb5c', 700));
    [[420, 440, 3], [350, 690, 1], [1180, 440, 0], [1250, 690, 4]].forEach(([x, y, n], i) => { const b = B(t, 1 + i * .22, .6); if (b > 0) { parla(x, y, 150, '255,220,150', .35 * b); icinde(x, y + sin(z * 1.8 + i * 1.6) * 12, b, sin(z * 1.2 + i) * .08, () => simge(n, 74)); } });
    const h = B(t, .5, .7); kisi(800, ara(1100, 588, h), 1.24, { ...HOCA, z, h: 260, agiz: t > 1.8 ? 'sevinc' : 'konus', sol: [ara(-84, -140, h), ara(190, -20, h) + sin(z * 3) * 8, -1], sag: [ara(84, 140, h), ara(190, -20, h) - sin(z * 3) * 8, 1] });
    masa(842, '#a5552f', '#5a2440');
  }); };
  const yzAraclar = (t, z) => { zemin(GEN, 900, z, LACI); ortala(() => {
    hap('Araçları tanıyın', 800, 118, B(t, .1), 'amber', 52);
    [['Claude', 'Simülasyon ve kod'], ['ChatGPT', 'Soru ve metin'], ['Gemini', 'İçerik ve görsel'], ['Seedance', 'Video']].forEach(([ad, is], i) => { const e = C(t, .35 + i * .28, .7), sx = i % 2 ? 1 : -1, sy = i > 1 ? 1 : -1; if (e <= 0) return; const [r, n] = ARAC[ad], v = d(t, 2 + i * .62, .3) * (1 - d(t, 2.55 + i * .62, .3));
      icinde(800 + sx * 276 + sx * (1 - e) * 900, 495 + sy * 145 + sin(z * 1.4 + i) * 5, 1 + .06 * v, (1 - e) * sx * .5, () => { if (v > 0) parla(0, 0, 380, '255,210,120', v * .8); c.save(); c.shadowColor = 'rgba(10,6,50,.5)'; c.shadowBlur = 30; c.shadowOffsetY = 14; dol('#fff', () => kut(-256, -122, 512, 244, 38)); c.restore(); dol(RENK[r][1], () => kut(-256, 98, 512, 24, [0, 0, 38, 38])); icinde(-160, -10, 1, 0, () => simge(n, 66)); yazi(ad, -74, -36, 56, '#23134f', 800, 'left'); yazi(is, -72, 24, 33, '#5c4f8a', 500, 'left'); }); });
    const a = d(t, 1.7, .3); if (a > 0) { const i = Math.min(3, Math.max(0, (t - 1.95) / .62)), n = Math.floor(i), P4 = [[-276, -145], [276, -145], [-276, 145], [276, 145]], p = P4[n], q = P4[Math.min(3, n + 1)], k = yum(d(i - n, .55, .45)); soluk(a, () => imlec(ara(p[0], q[0], k) + 940, ara(p[1], q[1], k) + 540, 1.25)); }
  }); };
  const yzVideo = (t, z) => { zemin(GEN, 900, z, MOR); ortala(() => {
    istem(t, z, 'Seedance', 'Kesirleri anlatan bir animasyon'); bekle(t, z, 3);
    const b = B(t, 2.6, .6), v = Math.max(0, t - 2.9); if (b > 0) icinde(800, 494, b, 0, () => { golge(0, 296, 440, 30, .5); dol('#171b5c', () => kut(-430, -272, 860, 552, 34)); kirp(() => kut(-412, -254, 824, 464, 20), () => { icinde(-412, -254, 1, 0, () => {
      gok(824, 464, z, GUNBATIMI, 10); gunes(108, 92, 34, z); dag(620, 400, 420, 190, '#8a5bd2', '#7146bd'); dol('#33b186', () => { c.moveTo(0, 380); c.quadraticCurveTo(400, 330, 824, 386); c.lineTo(824, 470); c.lineTo(0, 470); }); agac(60, 392, .9, z); agac(780, 398, 1, z);
      const n = v < 1 ? 1 : v < 2.1 ? 2 : 4, x = 520, y = 226, ay = P(v, 2.9, .5) * 34; golge(x, 392, 130, 16, .35);
      icinde(x, y, 1 + .07 * sin(d(v, 1, .35) * Math.PI) + .07 * sin(d(v, 2.1, .35) * Math.PI), 0, () => { for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + i * T / n, a1 = a0 + T / n, m = (a0 + a1) / 2, q = i === 0 && n === 4 ? ay : 0, g = n > 1 ? 5 : 0; icinde(cos(m) * (q + g), sin(m) * (q + g), 1, 0, () => { const dl = (r, f) => dol(f, () => { if (n > 1) c.moveTo(0, 0); c.arc(0, 0, r, a0, a1); c.closePath(); }); dl(140, '#c9742c'); dl(122, i === 0 && n === 4 && ay > 1 ? '#ffe28a' : '#ffcb5c'); [[.35, .6], [.7, .75]].forEach(([u, w]) => { for (let j = 0; j < 4 / n; j++) { const an = a0 + (T / 4) * (j + u); dol('#d9465c', () => dai(cos(an) * 122 * w, sin(an) * 122 * w, 13)); } }); }); } });
      const yy = n === 1 ? ['1', ''] : ['1', String(n)]; icinde(724, 170, B(v, n === 1 ? .1 : n === 2 ? 1 : 2.1, .45), 0, () => { dol('#fff', () => kut(-56, -74, 112, 148, 26)); n === 1 ? yazi('1', 0, 0, 86, '#7446cf') : kesir(...yy, 0, 0, 58, '#7446cf'); });
      kisi(238, 232, .86, { ...ELA, z, h: 230, bakx: .9, baky: 0, agiz: v > 2.9 ? 'sevinc' : 'konus', sol: [-88, 190, 1], sag: [132, 20 + sin(z * 3) * 10, 1] });
    }); }); dol('rgba(255,255,255,.25)', () => kut(-330, 240, 660, 12, 6)); const p = Math.min(1, v / 4); dol('#ffa51f', () => kut(-330, 240, Math.max(12, 660 * p), 12, 6)); dol('#fff', () => dai(-330 + 660 * p, 246, 13)); dol('#fff', () => kos([-388, 230, -360, 246, -388, 262])); });
    etiket(t, 'Eğitici animasyon videoları', 'amber');
  }); };
  const yzSim = (t, z) => { zemin(GEN, 900, z, TURKUAZ); ortala(() => {
    istem(t, z, 'Claude', 'Alanı gösteren bir simülasyon yap'); bekle(t, z, 1);
    const a = C(t, 2.5, .6), e = B(t, 3, .6);
    if (a > 0) icinde(-(1 - a) * 700, 0, 1, 0, () => { golge(440, 776, 170, 20, .4); dol('#14123f', () => kut(270, 222, 330, 540, 28)); ['#ff7d8c', '#ffcb5c', '#45d3a8'].forEach((r, i) => dol(r, () => dai(306 + i * 32, 256, 10))); for (let i = 0; i < 12; i++) { const g = d(t, 2.7 + i * .13, .25), gi = [0, 1, 1, 2, 2, 1, 0, 1, 2, 2, 1, 0][i], w = 70 + rast(i) * 90; if (g > 0) { dol(['#63cbff', '#c4a5ff', '#ffcb5c', '#45d3a8'][i % 4], () => kut(298 + gi * 26, 298 + i * 37, w * g, 15, 7)); if (g === 1 && i % 3) dol('rgba(255,255,255,.35)', () => kut(310 + gi * 26 + w, 298 + i * 37, 40, 15, 7)); } } });
    if (e > 0) icinde(970, 492, e, 0, () => { golge(0, 288, 350, 26, .45); dol('#fff', () => kut(-340, -270, 680, 540, 30)); const H = 66, ox = -284, oy = 162; for (let i = 0; i <= 6; i++) cek('#dcd3f3', 3, () => kos([ox + i * H, oy, ox + i * H, oy - 5 * H])); for (let i = 0; i <= 5; i++) cek('#dcd3f3', 3, () => kos([ox, oy - i * H, ox + 6 * H, oy - i * H]));
      const gx = 3 + 3 * P(t, 3.9, 1) - 1 * P(t, 5.9, .5), gy = 2 + 2 * P(t, 4.9, .8), n = Math.floor(gx + .04), m = Math.floor(gy + .04); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) dol((i + j) % 2 ? '#35c79a' : '#16a583', () => kut(ox + i * H + 2, oy - (j + 1) * H + 2, H - 4, H - 4, 8)); cek('#0a705c', 7, () => kut(ox, oy - gy * H, gx * H, gy * H, 6)); const hx = ox + gx * H, hy = oy - gy * H; dol('#ffa51f', () => dai(hx, hy, 19)); cek('#fff', 5, () => dai(hx, hy, 19));
      yazi(String(n), ox + gx * H / 2, oy + 44, 42, '#0a705c'); yazi(String(m), -313, oy - gy * H / 2, 42, '#0a705c'); yazi('Alan', 246, -150, 38, '#5c4f8a', 600); icinde(246, -80, 1, 0, () => { dol('#e3f8f1', () => kut(-72, -40, 144, 84, 22)); yazi(String(n * m), 0, 2, 62, '#0f9472', 800); }); yazi(`${n} × ${m}`, 246, 14, 46, '#23134f'); imlec(hx + 4, hy + 6, 1.05); });
    etiket(t, 'Simülasyonlar', 'yesil');
  }); };
  const yzSoru = (t, z) => { zemin(GEN, 900, z, LACI); ortala(() => {
    istem(t, z, 'ChatGPT', '5. sınıf için üç soru ve cevabı'); bekle(t, z, 0);
    const a = B(t, 2.5, .6), duz = t > 5.3; if (a > 0) icinde(610, 500, a, -.015, () => { golge(0, 290, 330, 26, .45); dol('#fff', () => kut(-330, -286, 660, 572, 22)); dol('#7446cf', () => kut(-330, -286, 660, 88, [22, 22, 0, 0])); yazi('Çalışma kâğıdı', 0, -242, 46, '#fff');
      [['48 ÷ 6 =', '8'], ['12 × 5 =', '65'], ['', '']].forEach(([s, cv], i) => { const y = -112 + i * 138, g = d(t, 2.9 + i * .3, .4); if (g <= 0) return; soluk(g, () => { dol(RENK.amber[1], () => dai(-268, y, 32)); yazi(String(i + 1), -268, y, 38, '#fff'); if (i < 2) { yazi(s, -210, y, 58, '#23134f', 700, 'left'); if (i === 1 && duz) { soluk(d(t, 5.3, .3), () => yazi('60', 118, y, 60, '#0f9472', 800)); } else yazi(cv, 118, y, 60, '#7446cf', 800); if (i === 1 && t > 4.6 && !duz) cek('#e2435a', 9, () => { const q = d(t, 4.6, .3); kos([70, y + 22, 70 + 96 * q, y - 22 * q + 22 * (1 - q)]); }); } else { dilimli(-160, y, 50, 2, 1, '#ffa51f'); yazi('=', -72, y, 58, '#23134f'); dilimli(16, y, 50, 4, 2, '#ffa51f'); } }); tik(236, y, 40, B(t, [4.1, 5.7, 6.1][i], .4)); });
      cek('rgba(116,70,207,.18)', 3, () => { kos([-290, -44, 290, -44]); kos([-290, 94, 290, 94]); }); });
    const g = C(t, 3.4, .7), hy = t < 4.6 ? -20 : t < 5.7 ? 60 : 100; if (g > 0) kisi(1190 + (1 - g) * 600, 540, 1.24, { ...HOCA, z, h: 280, bakx: -.8, baky: .2, agiz: t > 6.2 ? 'sevinc' : t > 4.5 && t < 5.5 ? 'dusun' : 'gul', kas: t > 4.5 && t < 5.5 ? 1 : 0, sol: [-146, ara(60, hy, .8) + sin(z * 6) * 5, -1], sag: [88, 200, -1], onde: () => icinde(-150, ara(60, hy, .8) + sin(z * 6) * 5, .75, -.9, () => kalem(0, 26, 0, 1)) });
    etiket(t, 'Soru yazımı, son kontrol sizde', 'mercan');
  }); };
  const yzOyun = (t, z) => { zemin(GEN, 900, z, MOR); ortala(() => {
    istem(t, z, 'Gemini', 'Çarpma çalıştıran bir zıplama oyunu'); bekle(t, z, 2);
    const b = B(t, 2.5, .6), g = Math.max(0, t - 2.9); if (b > 0) icinde(800, 498, b, 0, () => tablet(-450, -262, 900, 520, lg(0, 0, 0, 520, '#4fb4f5', '#c9efff'), () => {
      const kay = g * 60; [[120, 90], [430, 60], [760, 110], [1060, 80]].forEach(([x, y]) => { const s = ((x - kay * .4) % 1150 + 1150) % 1150 - 120; dol('#fff', () => { [[0, 0, 24], [30, -12, 32], [64, 0, 24]].forEach(([a, q, r]) => { c.moveTo(s + a + r, y + q); dai(s + a, y + q, r); }); }); });
      dol('#7fd6b4', () => { c.moveTo(0, 400); for (let i = 0; i < 5; i++) c.quadraticCurveTo(100 + i * 200 - 10, 290 + (i % 2) * 40, 200 + i * 200, 390); c.lineTo(900, 520); c.lineTo(0, 520); }); dol('#33b186', () => c.rect(0, 432, 900, 100)); dol('#1f8a66', () => { for (let i = 0; i < 17; i++) { const x = ((i * 60 - kay * 2) % 1020 + 1020) % 1020 - 60; c.roundRect(x, 446, 34, 12, 6); } });
      const zip = [.7, 2.2], hd = [300, 600], n = zip.filter(a => g >= a).length, son = g > 3.3, vur1 = g > 1.05, vur2 = g > 2.55, k = n ? d(g, zip[n - 1], .75) : 1, hop = n ? sin(k * Math.PI) * 60 : 0, px = g < .7 ? ara(90, 220, g / .7) : ara(ara(220, 300, d(g, .7, .35)), 600, P(g, 1.5, .95)), sev = son ? Math.abs(sin((g - 3.3) * 6)) * 24 : 0;
      [['10', 300, vur1, '12 × ?'], ['15', 450, false], ['12', 600, vur2]].forEach(([s, x, v], i) => { const dogru = i === 2, y = 178 - (v ? 16 * sin(d(g, i ? 2.55 : 1.05, .3) * Math.PI) : 0); blok(x - 50, y - 44, 100, 88, v ? (dogru ? 'yesil' : 'gri') : 'amber'); yazi(s, x, y - 4, 46, v && !dogru ? '#8f7fc0' : '#fff', 800); if (v && dogru) isilti(x + 56, y - 44, 24, '#fff'); });
      golge(px, 436, 48, 9, .3); kisi(px, 344 - hop - sev, .5, { ...CAN, ust: RENK.mercan, z, h: 120, bacak: son ? .001 : hop > 4 ? .8 : sin(z * 11), bakx: .7, baky: -.4, agiz: vur2 ? 'sevinc' : 'gul', sol: hop > 4 || son ? [-120, -50, -1] : [-92, 130, 1], sag: hop > 4 || son ? [120, -50, 1] : [92, 130, -1] });
      dol('#4a2391', () => kut(26, 22, 236, 78, 24)); yazi(vur2 ? '3 × 4 = 12' : '3 × 4 = ?', 144, 61, 40, '#fff'); [0, 1, 2].forEach(i => yildiz(730 + i * 58, 60, 27, vur2 && g > 2.8 + i * .2 ? '#ffb52e' : 'rgba(74,35,145,.25)')); if (g > 2.55) konfeti(g - 2.55, 600, 180, 26, .7);
    }));
    etiket(t, 'Eğitici oyunlar', 'amber');
  }); };
  const yzSon = (t, z) => { zemin(GEN, 900, z, TURKUAZ); ortala(() => {
    parla(800, 380, 640, '255,240,190', .5); const ki = [[430, OGRT, 0], [1170, KURUCU, 1], [800, HOCA, 2]];
    ki.forEach(([x, o, i]) => { const e = B(t, .15 + i * .2, .7), y = ara(1150, i === 2 ? 640 : 610, e) - Math.abs(sin(t * 4.6 + i)) * 16 * d(t, 1.2, .3); if (i < 2) kisi(x, y, 1.12, { ...o, z, h: 280, bakx: i ? -.4 : .4, agiz: 'sevinc', sol: [-138, -30, -1], sag: [138, -30, 1] }); else kisi(x, y, 1.2, { ...o, z, h: 280, agiz: 'sevinc', sol: [-150, 60, 1], sag: [150, 60, -1] }); });
    const b = B(t, .9, .6); if (b > 0) icinde(800, 262 + sin(z * 1.5) * 5, b, 0, () => { c.save(); c.shadowColor = 'rgba(8,30,50,.45)'; c.shadowBlur = 30; c.shadowOffsetY = 14; dol('#fff', () => kut(-250, -160, 500, 300, 22)); c.restore(); cek('#ffb52e', 9, () => kut(-228, -138, 456, 256, 14)); yazi('Sertifika', 0, -72, 72, '#4a2391', 800); [[-130, 260], [-90, 180]].forEach(([x, w], i) => dol('#dcd3f3', () => kut(x, -8 + i * 34, w, 14, 7))); icinde(166, 78, B(t, 1.5, .5), 0, () => { [-1, 1].forEach(q => dol('#d9465c', () => kos([q * 6, 20, q * 34, 92, q * 16, 80, q * 2, 92]))); yildiz(0, 0, 58, '#ec5066', 0, .84, 12); dol('#ff8b98', () => dai(0, 0, 34)); yildiz(0, 0, 24, '#fff'); }); });
    masa(812, '#0f6f77', '#0a4558'); hap('Yüz yüze ya da çevrimiçi', 800, 838, B(t, 1.7), 'amber', 48); konfeti(t - 1.5, 800, 300, 46, 1.1);
  }); };
  /* Renkli eğik şeritlerle hızlı geçiş */
  const serit = (k, eski, yeni) => { (k < .5 ? eski : yeni)(); const L = GEN + 1500; ['#ffb52e', '#ec5066', '#7446cf', '#1c97ea'].forEach((r, i) => { const x = ara(-1500, GEN + 300, yum(Math.min(1, Math.max(0, k * 1.24 - i * .08)))) ; dol(r, () => kos([x + 300, -10, x + L * .62 - i * 60, -10, x + L * .62 - 300 - i * 60, 910, x, 910])); }); };
  const Y_BAS = [0, 4.2, 9.4, 16.6, 24.2, 31.8, 38.8], Y_SON = 43.6, Y_SAHNE = [yzGiris, yzAraclar, yzVideo, yzSim, yzSoru, yzOyun, yzSon];
  const yzFilmi = (t, z) => { const n = Y_BAS.length; let i = n - 1; while (i && t < Y_BAS[i] - .35) i--; const son = i === n - 1, bit = (son ? Y_SON : Y_BAS[i + 1]) - .35, sah = j => () => Y_SAHNE[j](Math.max(0, t - Y_BAS[j]), z); if (i && t < Y_BAS[i] + .35) return serit(d(t, Y_BAS[i] - .35, .7), sah(i - 1), sah(i)); if (son && t > Y_SON - .7) return serit(d(t, Y_SON - .7, .7), sah(i), () => Y_SAHNE[0](0, z)); sah(i)(); };

  /* ================= Sayfaya yerleştirme ================= */
  const sakin = matchMedia('(prefers-reduced-motion:reduce)').matches, filmler = [];
  let kare = 0, son = 0;
  const olc = f => { const r = f.kap.getBoundingClientRect(), o = Math.min(devicePixelRatio || 1, 2), w = Math.round(r.width * o), h = Math.round(r.height * o); if (w && (f.tuval.width !== w || f.tuval.height !== h)) { f.tuval.width = w; f.tuval.height = h; } };
  const ciz = f => { const w = f.tuval.width, h = f.tuval.height; if (!w) return; c = f.g; const k = h / f.boy; GEN = w / k; DAR = f.boy === 900 && GEN < 1200; YK = DAR ? 1.25 : 1; c.setTransform(k, 0, 0, k, 0, 0); c.globalAlpha = 1; c.save(); f.ciz(f.t, f.z); c.restore(); };
  const adim = ms => { kare = 0; const dt = Math.min(.1, (ms - son) / 1000 || .016); son = ms; let var_ = false; filmler.forEach(f => { if (!f.gorunur || f.dur) return; var_ = true; f.z += dt; f.t += dt; if (f.t >= f.sure) f.t = f.dongu ? f.t - f.sure : f.sure; f.haber && f.haber(); ciz(f); }); if (var_) kare = requestAnimationFrame(adim); };
  const uyan = () => { if (!kare && !sakin) { son = performance.now(); kare = requestAnimationFrame(adim); } };
  const film = (kap, ciz_, o) => {
    const tuval = document.createElement('canvas'); tuval.className = 'cf-tuval'; tuval.setAttribute('role', 'img'); tuval.setAttribute('aria-label', o.ad); kap.prepend(tuval);
    const f = { kap, tuval, g: tuval.getContext('2d'), ciz: ciz_, t: 0, z: 2, gorunur: false, dur: false, ...o }; if (sakin) f.t = o.kare; filmler.push(f);
    new ResizeObserver(() => { olc(f); ciz(f); }).observe(kap);
    new IntersectionObserver(e => { f.gorunur = e[e.length - 1].isIntersecting; if (f.gorunur) uyan(); }, { threshold: o.esik || .35 }).observe(kap);
    return f;
  };
  const durdurmali = (kap, f) => {
      const d_ = document.createElement('button'); d_.type = 'button'; d_.className = 'cf-dur'; const yaz = () => { d_.setAttribute('aria-label', f.dur ? 'Filmi oynat' : 'Filmi durdur'); d_.innerHTML = f.dur ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>'; }; yaz();
      d_.addEventListener('click', () => { f.dur = !f.dur; yaz(); uyan(); }); kap.append(d_);
  };
  /* Büyük film ve yanında filmle dolan adımlar; sinir: adımların başlangıcı ve filmin sonu */
  const surecKur = (kok, sahne, sinir, durgun, ad) => {
      const ol = kok.querySelector('.na-adimlar'), li = [...ol.children], kap = document.createElement('div'); kok.classList.add('cf-acik'); kap.className = 'cf-kap cf-surec';
      const sar = document.createElement('div'); sar.className = 'cf-sar'; ol.before(sar); sar.append(kap, ol);
      li.forEach(l => { l.prepend(l.querySelector('.na-no')); });
      const f = film(kap, sahne, { boy: 900, sure: sinir[sinir.length - 1], dongu: true, kare: durgun, esik: .3, ad });
      if (sakin) return;
      f.haber = () => li.forEach((l, i) => { const k = Math.min(1, Math.max(0, (f.t - sinir[i]) / (sinir[i + 1] - sinir[i]))), e = f.t >= sinir[i] && f.t < sinir[i + 1]; l.classList.toggle('etkin', e); l.style.setProperty('--dolu', k.toFixed(3)); });
      const git = i => { f.t = i ? sinir[i] - (kok.id === 'nasil' ? .55 : 0) : 0; f.haber(); ciz(f); };
      li.forEach((l, i) => l.addEventListener('click', e => { if (!e.target.closest('a')) git(i); }));
      durdurmali(kap, f);
  };
  const kur = () => {
    const fark = document.getElementById('fark'), nasil = document.getElementById('nasil'), acil = document.getElementById('acilis'), yz = document.getElementById('yz-film'); if (!CanvasRenderingContext2D.prototype.roundRect) return;
    if (fark) {
      fark.classList.add('cf-acik');
      [[anlayarak, 8.6, 'Çizgi film: öğrenci iki tane dörtte birin bir yarım ettiğini kesir şeritleriyle buluyor'], [yolundan, 9.6, 'Çizgi film: yoldaki eksik basamak tamamlanıyor, öğrenci bayrağa kadar çıkıyor'], [keyifle, 9.4, 'Çizgi film: 3 çarpı 4 sorusunda takılan öğrenci ipucuyla cevabı kendisi buluyor']].forEach(([f, s, ad], i) => { const li = fark.querySelectorAll('.fk > li')[i], svg = li.querySelector('svg'), kap = document.createElement('div'); kap.className = 'cf-kap'; svg.replaceWith(kap); const q = film(kap, f, { boy: 600, sure: s, kare: s, ad }); const bas = () => { if (!sakin && q.t >= q.sure) q.t = 0; }; li.addEventListener('pointerenter', e => e.pointerType === 'mouse' && bas()); kap.addEventListener('click', bas); });
    }
    if (nasil) surecKur(nasil, surec, [...BAS, SON], 24.6, 'Çizgi film: öğrenci seviye tespit sınavını çözer, öğretmen ona özel planı çizer, dersler atölyede ya da evden başlar');
    if (yz) { const f = film(yz, yzFilmi, { boy: 900, sure: Y_SON, dongu: true, kare: 7.6, esik: .3, ad: 'Çizgi film: öğretmen yapay zekâ araçlarıyla animasyon videosu, simülasyon, soru ve oyun hazırlıyor, sonunda sertifika alıyor' }); if (!sakin) durdurmali(yz, f); }
    if (acil) {
      const ol = acil.querySelector('.adimlar'); ol.className = 'na-adimlar'; [...ol.children].forEach((l, i) => { const n = document.createElement('span'); n.className = 'na-no'; n.setAttribute('aria-hidden', 'true'); n.textContent = i + 1; l.prepend(n); });
      surecKur(acil, acilisFilmi, [...A_BAS, A_SON], 28, 'Çizgi film: telefonda ön görüşme yapılır, mekân ölçülüp atölye planı çizilir, sınıf kurulur ve öğretmenler eğitim alır, kurdele kesilip atölye açılır');
    }
  };
  const basla = () => (document.fonts ? Promise.race([document.fonts.load('700 30px Rubik', 'Çğış1½'), new Promise(r => setTimeout(r, 1500))]) : Promise.resolve()).then(kur, kur);
  basla();
})();
