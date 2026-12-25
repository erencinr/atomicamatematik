/* Farkımız ne?: bölüm görününce lastik çivilere gerilir, içindeki sahne kurulur; fareyle gelince başka bir çokgene geçer */
(() => {
  const sakin = matchMedia('(prefers-reduced-motion:reduce)').matches;
  document.querySelectorAll('.fk-sahne').forEach(svg => {
    const li = svg.parentElement, [, , en, boy] = svg.getAttribute('viewBox').split(' ').map(Number);
    const cokgenler = svg.querySelectorAll('clipPath polygon,.fk-lastik');
    const oku = s => s.split(' ').map(n => n.split(',').map(v => v * 100));
    const a = oku(svg.dataset.a), b = oku(svg.dataset.b);
    const civiler = a.map(() => { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('class', 'fk-civi'); c.setAttribute('r', 13); svg.append(c); return c; });
    let simdi = a, kare = 0;
    const ciz = n => {
      simdi = n;
      const yer = n.map(p => p.join()).join(' ');
      cokgenler.forEach(c => c.setAttribute('points', yer));
      n.forEach((p, i) => { civiler[i].setAttribute('cx', p[0]); civiler[i].setAttribute('cy', p[1]); });
    };
    /* Lastik gibi: hedefi hafifçe aşar, geri oturur */
    const ger = (hedef, sure) => {
      cancelAnimationFrame(kare);
      const bas = simdi, t0 = performance.now();
      const adim = t => {
        const x = Math.min(1, Math.max(0, (t - t0) / sure)), k = x === 1 ? 1 : 1 - Math.pow(2, -9 * x) * Math.cos(x * 7.5);
        ciz(bas.map((p, i) => [0, 1].map(j => +(p[j] + (hedef[i][j] - p[j]) * k).toFixed(1))));
        if (x < 1) kare = requestAnimationFrame(adim);
      };
      kare = requestAnimationFrame(adim);
    };
    ciz(a);
    if (sakin) return;
    li.addEventListener('pointerenter', e => e.pointerType === 'mouse' && ger(b, 650));
    li.addEventListener('pointerleave', e => e.pointerType === 'mouse' && ger(a, 650));
    if (svg.getBoundingClientRect().top < innerHeight) return;
    li.classList.add('bekle');
    ciz(a.map(p => [en / 2 + (p[0] - en / 2) * .45, boy / 2 + (p[1] - boy / 2) * .45]));
    const g = new IntersectionObserver(k => { if (k[0].isIntersecting) { g.disconnect(); ger(a, 900); li.classList.replace('bekle', 'oyna'); } }, { threshold: .3 });
    g.observe(svg);
  });
})();
