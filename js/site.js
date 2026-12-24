// Atomica taslak sitesi: bütün sayfaların ortak betiği. Her parça, sayfasında öğesi varsa çalışır.
(() => {
  const $ = id => document.getElementById(id);
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Form bilgilerini WhatsApp mesajı olarak açar; bağlantı, pencere açılmazsa elle basmak için
  const whatsappAc = (baglanti, satirlar) => {
    baglanti.href = 'https://wa.me/905447121524?text=' + encodeURIComponent(satirlar.join('\n'));
    window.open(baglanti.href, '_blank', 'noopener');
  };

  // Formlar Google E-Tablo'ya gider (google-script/KURULUM.md). Script'in /exec ile biten adresi buraya yazılır;
  // adres boşken ya da yanıt gelmezse aynı bilgiler WhatsApp mesajı olarak açılır.
  const KAYIT_ADRESI = 'https://script.google.com/macros/s/AKfycbwYZQu8Meyc6b_0oLPTiIZL0-a7zO-HsA6P4QLkE-6pCgKwd-NHE3p0imFWQaH4EkYV/exec';
  // data-panel: bilgi tabloya kaydolunca görünecek yazı (boşsa öğe gizlenir); kendi yazısı WhatsApp içindir
  const metinler = (kok, kayitli) => kok.querySelectorAll('[data-panel]').forEach(o => {
    if (!o.dataset.panel) { o.hidden = kayitli; return; }
    o.dataset.whatsapp ??= o.textContent;
    o.textContent = kayitli ? o.dataset.panel : o.dataset.whatsapp;
  });
  if (KAYIT_ADRESI) metinler(document, true);
  // Bilgi tabloya kaydolduysa true, WhatsApp açıldıysa false döner
  const gonder = async (form, veri, baglanti, satirlar) => {
    if (KAYIT_ADRESI) {
      const dugme = form.querySelector('[type=submit]');
      dugme.disabled = true; dugme.textContent = 'Gönderiliyor...';
      try {
        const y = await fetch(KAYIT_ADRESI, {
          // Google Script yalnız düz metin gövdeyi ön kontrolsüz kabul eder; içerik yine JSON
          method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, signal: AbortSignal.timeout(20000),
          body: JSON.stringify({ ...veri, web: form.elements.web.value, izin: true }),
        });
        if (y.ok && (await y.json()).tamam) { metinler(form, true); return true; }
      } catch {} finally { dugme.disabled = false; }
      metinler(form, false);
    }
    whatsappAc(baglanti, satirlar);
    return false;
  };

  // Üst menü: açılır kutular ve telefon menüsü
  const ust = $('ust'), ac = $('menu-ac');
  if (ust && ac) {
    const acilirlar = [...document.querySelectorAll('.acilir > button')];
    const kapat = haric => acilirlar.forEach(b => { if (b !== haric) b.setAttribute('aria-expanded', 'false'); });
    const menuyuKapat = () => { ust.classList.remove('acik'); ac.setAttribute('aria-expanded', false); ac.textContent = 'Menü'; };
    ac.addEventListener('click', () => { const acik = ust.classList.toggle('acik'); ac.setAttribute('aria-expanded', acik); ac.textContent = acik ? 'Kapat' : 'Menü'; });
    acilirlar.forEach(b => b.addEventListener('click', () => { const acik = b.getAttribute('aria-expanded') !== 'true'; kapat(b); b.setAttribute('aria-expanded', acik); }));
    document.addEventListener('click', e => { if (!e.target.closest('.acilir')) kapat(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { const b = document.activeElement.closest('.acilir')?.querySelector('button'); kapat(); b?.focus(); } });
    document.querySelectorAll('#menu a, .ust .dugme').forEach(a => a.addEventListener('click', () => { kapat(); document.activeElement.blur(); menuyuKapat(); }));
  }

  // Arka plandaki matematik evreni: yavaşça parlayan semboller ve yıldızlar (her açılışta aynı dizilim)
  document.querySelectorAll('.evren').forEach((evren, sira) => {
    let tohum = 7 + sira; const rnd = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;
    const SEMBOLLER = ['+','×','÷','=','½','¾','%','π','∠','△','°','7','3','9','0','<','>','⅓','−','□'];
    const kucuk = evren.closest('.sayfa-vitrin');
    const parca = document.createDocumentFragment();
    for (let k = 0; k < (kucuk ? 22 : 34); k++) {
      const e = document.createElement('span'); e.className = 'sembol';
      e.textContent = SEMBOLLER[k % SEMBOLLER.length];
      e.style.cssText = `--x:${(rnd()*96+1).toFixed(1)}%;--y:${(rnd()*88+6).toFixed(1)}%;--b:${Math.round(14+rnd()*26)}px;--o:${(.12+rnd()*.3).toFixed(2)};--t:${(3+rnd()*4).toFixed(1)}s;--s:${(12+rnd()*12).toFixed(1)}s;--g:-${(rnd()*8).toFixed(1)}s;--r:${Math.round(rnd()*24-12)}deg`;
      parca.append(e);
    }
    for (let k = 0; k < (kucuk ? 45 : 70); k++) {
      const e = document.createElement('i'); e.className = 'yildiz';
      e.style.cssText = `--x:${(rnd()*100).toFixed(1)}%;--y:${(rnd()*100).toFixed(1)}%;--b:${(1+rnd()*2.4).toFixed(1)}px;--o:${(.3+rnd()*.6).toFixed(2)};--t:${(1.6+rnd()*3).toFixed(1)}s;--g:-${(rnd()*5).toFixed(1)}s`;
      parca.append(e);
    }
    evren.append(parca);
  });

  // Ana sayfa slider'ı
  const vitrin = $('vitrin');
  if (vitrin && vitrin.querySelector('.slayt')) {
    const noktalar = [...vitrin.querySelectorAll('.nokta')];
    const slaytlar = [...vitrin.querySelectorAll('.slayt')];
    const SURE = 8000; let simdiki = 0, zamanlayici = null, kalan = SURE, basla = 0;
    vitrin.style.setProperty('--sure', SURE + 'ms');
    const videolar = [...vitrin.querySelectorAll('.slayt-video video')];
    const oynuyor = () => videolar.some(v => !v.paused && !v.ended);
    const goster = (i, yon = 1) => {
      videolar.forEach(v => v.pause());
      simdiki = (i + slaytlar.length) % slaytlar.length;
      vitrin.dataset.renk = simdiki;
      slaytlar.forEach((s, k) => {
        const on = k === simdiki;
        s.classList.toggle('geri', !on && yon < 0);
        s.classList.toggle('aktif', on);
        s.setAttribute('aria-hidden', !on);
        s.querySelectorAll('a,button,input').forEach(e => e.tabIndex = on ? 0 : -1);
      });
      noktalar.forEach((n, k) => {
        n.setAttribute('aria-current', k === simdiki);
        n.style.animation = 'none'; void n.offsetWidth; n.style.animation = '';
      });
      kalan = SURE; zamanla();
    };
    const zamanla = () => {
      clearTimeout(zamanlayici);
      if (azHareket || vitrin.classList.contains('durdu')) return;
      basla = performance.now();
      zamanlayici = setTimeout(() => goster(simdiki + 1), kalan);
    };
    const durdur = () => { if (vitrin.classList.contains('durdu')) return; vitrin.classList.add('durdu'); clearTimeout(zamanlayici); kalan = Math.max(600, kalan - (performance.now() - basla)); };
    const surdur = () => { if (oynuyor()) return; vitrin.classList.remove('durdu'); zamanla(); };
    $('ok-sol').addEventListener('click', () => goster(simdiki - 1, -1));
    $('ok-sag').addEventListener('click', () => goster(simdiki + 1, 1));
    noktalar.forEach((n, k) => n.addEventListener('click', () => goster(k, k < simdiki ? -1 : 1)));
    vitrin.addEventListener('keydown', e => {
      if (e.target.matches('input,video')) return;
      if (e.key === 'ArrowRight') goster(simdiki + 1, 1);
      if (e.key === 'ArrowLeft') goster(simdiki - 1, -1);
    });
    let dokunX = null;
    vitrin.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && !(e.target.matches('video') && e.target.controls)) dokunX = e.clientX; });
    vitrin.addEventListener('pointerup', e => {
      if (dokunX === null) return;
      const fark = e.clientX - dokunX; dokunX = null;
      if (Math.abs(fark) > 50) goster(simdiki + (fark < 0 ? 1 : -1), fark < 0 ? 1 : -1);
    });
    vitrin.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') durdur(); });
    vitrin.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !vitrin.contains(document.activeElement)) surdur(); });
    vitrin.addEventListener('focusin', durdur);
    vitrin.addEventListener('focusout', e => { if (!vitrin.contains(e.relatedTarget)) surdur(); });
    // Slayttaki video: düğmeyle başlar, oynarken slider bekler
    videolar.forEach(v => {
      const kutu = v.closest('.slayt-video'), dugme = kutu.querySelector('.video-oynat');
      v.controls = false; dugme.hidden = false;
      const bas = () => { if (!v.controls) v.play().catch(() => { v.controls = true; dugme.hidden = true; }); };
      dugme.addEventListener('click', bas);
      v.addEventListener('click', bas);
      v.addEventListener('play', () => { const odak = document.activeElement === dugme; v.controls = true; dugme.hidden = true; kutu.classList.add('oynuyor'); if (odak) v.focus(); durdur(); });
      v.addEventListener('pause', () => { if (!vitrin.matches(':hover') && !vitrin.contains(document.activeElement)) surdur(); });
      v.addEventListener('ended', () => { const odak = document.activeElement === v; v.controls = false; v.load(); dugme.hidden = false; kutu.classList.remove('oynuyor'); if (odak) dugme.focus(); });
    });
    document.querySelectorAll('[data-slayt]').forEach(a => a.addEventListener('click', () => goster(+a.dataset.slayt)));
    // Başka sayfadaki "Atölye Bul" buraya #atolyeler ile gelir
    const hashSlayt = () => { if (location.hash === '#atolyeler') { goster(0); vitrin.scrollIntoView(); } };
    addEventListener('hashchange', hashSlayt);
    if (location.hash === '#atolyeler') hashSlayt(); else goster(0);
  }

  // Seviye tespit: tek soru tek ekran
  const form = $('deg-form');
  if (form) {
    const adimlar = [...form.querySelectorAll('.adim')], geriDugme = $('adim-geri');
    let adim = 0;
    const adimGoster = (n, odakla = true) => {
      n = Math.max(0, Math.min(n, adimlar.length - 1));
      const geri = n < adim; adim = n;
      adimlar.forEach((a, k) => { a.classList.toggle('aktif', k === n); a.classList.toggle('geriden', k === n && geri); });
      $('adim-yazi').textContent = `Adım ${n + 1} / ${adimlar.length}`;
      $('adim-cubuk').style.width = ((n + 1) / adimlar.length * 100) + '%';
      geriDugme.hidden = n === 0;
      if (odakla) (adimlar[n].querySelector('input:checked') || adimlar[n].querySelector('input'))?.focus({ preventScroll: true });
    };
    const ilkBosAdim = () => {
      const i = adimlar.findIndex((a, k) => k < adimlar.length - 1 && !a.querySelector('input:checked'));
      return i < 0 ? adimlar.length - 1 : i;
    };
    const ilerle = girdi => {
      const k = adimlar.indexOf(girdi.closest('.adim'));
      setTimeout(() => adimGoster(Math.max(k + 1, ilkBosAdim())), azHareket ? 0 : 220);
    };
    // Okla seçenekler arasında dolaşırken geçmesin; tıklama, boşluk ya da Enter ilerletir
    let okla = false;
    // Çoklu seçimli adımlar: "Devam" ile geçilir; "Emin değilim" tek başına kalır
    const devamYenile = a => { const d = a.querySelector('.devam'); if (d) d.disabled = !a.querySelector('input:checked'); };
    form.querySelectorAll('.devam').forEach(d => d.addEventListener('click', () => ilerle(d)));
    form.addEventListener('change', e => {
      if (e.target.type !== 'checkbox' || !e.target.closest('.secenekler')) return;
      const a = e.target.closest('.adim');
      if (e.target.checked) a.querySelectorAll('input:checked').forEach(g => {
        if (g !== e.target && (e.target.hasAttribute('data-tek') || g.hasAttribute('data-tek'))) g.checked = false;
      });
      devamYenile(a);
    });
    form.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.type === 'checkbox') {
        e.preventDefault();
        const a = e.target.closest('.adim');
        if (a.querySelector('.devam') && a.querySelector('input:checked')) ilerle(e.target);
        return;
      }
      if (e.target.type !== 'radio') return;
      okla = e.key.startsWith('Arrow');
      if (e.key === 'Enter') { e.preventDefault(); e.target.checked = true; ilerle(e.target); }
    });
    form.addEventListener('pointerdown', () => { okla = false; });
    form.addEventListener('change', e => { if (e.target.type === 'radio' && !okla) ilerle(e.target); });
    geriDugme.addEventListener('click', () => adimGoster(adim - 1));
    form.addEventListener('tazele', () => adimGoster(ilkBosAdim(), false));
    form.addEventListener('submit', async e => {
      e.preventDefault();
      let ilk = null;
      adimlar[adimlar.length - 1].querySelectorAll('.alan').forEach(a => {
        const g = a.querySelector('input');
        let gecerli = g.value.trim() !== '';
        if (g.type === 'tel') gecerli = g.value.replace(/\D/g, '').length >= 10;
        a.classList.toggle('hatali', !gecerli);
        g.setAttribute('aria-invalid', !gecerli);
        if (!gecerli && !ilk) ilk = g;
      });
      const onay = $('f-onay');
      $('f-onay-kutu').classList.toggle('hatali', !onay.checked);
      if (!onay.checked && !ilk) ilk = onay;
      if (ilkBosAdim() < adimlar.length - 1) { adimGoster(ilkBosAdim()); return; }
      if (ilk) { ilk.focus(); return; }
      const secilen = ad => [...form.querySelectorAll(`input[name="${ad}"]:checked`)].map(g => g.value).join(', ');
      const atolyede = form.nerede.value === 'atolyede';
      const kayitli = await gonder(form, {
        kaynak: 'sinav_formu', ad: form.veli.value, telefon: form.telefon.value, yer: form.yer.value, sinif: parseInt(secilen('sinif'), 10),
        zorlanilan: secilen('konu'), beklenti: secilen('hedef'), sinav_yeri: atolyede ? 'Atölyede' : 'Evden, çevrimiçi',
      }, $('deg-wa'), [
        'Merhaba, ücretsiz seviye tespit sınavına kaydolmak istiyorum.', '',
        'Sınıf: ' + secilen('sinif'), 'Zorlandığı konular: ' + secilen('konu'), 'Beklentimiz: ' + secilen('hedef'),
        'Sınav yeri: ' + (atolyede ? 'Atölyede' : 'Evden, çevrimiçi'),
        'Veli: ' + form.veli.value.trim(), 'Telefon: ' + form.telefon.value.trim(), 'İl ve ilçe: ' + form.yer.value.trim(),
      ]);
      const once = kayitli ? 'S' : 'Mesajınız gelince s';
      $('basari-metin').textContent = once + (atolyede
        ? 'izi arayıp size en yakın atölyede sınav günü ayarlayacağız. Sınavdan sonra bir matematik öğretmenimiz sonucu sizinle konuşacak.'
        : 'ınav bağlantısını göndereceğiz. Kısa rapordan sonra bir matematik öğretmenimiz sizi arayacak.');
      form.classList.add('gonderildi');
    });
    form.querySelectorAll('.alan input').forEach(g => g.addEventListener('input', () => g.closest('.alan').classList.remove('hatali')));
    $('deg-duzelt').addEventListener('click', () => { form.classList.remove('gonderildi'); adimGoster(ilkBosAdim()); });
    adimGoster(0, false);

    // Sayfadaki düğmeler formu önceden doldurur (sınıf, sınavın yeri)
    const sinifDugmeleri = [...document.querySelectorAll('.sinif-sec button')];
    sinifDugmeleri.forEach(b => { b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => {
      sinifDugmeleri.forEach(d => d.setAttribute('aria-pressed', d === b));
      form.querySelector(`input[name="sinif"][value="${b.dataset.sinif}"]`).checked = true;
      form.dispatchEvent(new Event('tazele'));
    }); });
    document.querySelectorAll('[data-sinav-yer]').forEach(a => a.addEventListener('click', () => {
      form.querySelector(`input[name="nerede"][value="${a.dataset.sinavYer}"]`).checked = true;
      form.dispatchEvent(new Event('tazele'));
    }));
  }

  // "Nerede açılmasını istiyorsun?": istenen ilçeler tabloda sayılır
  const yerForm = $('yer-form');
  if (yerForm) {
    yerForm.addEventListener('submit', async e => {
      e.preventDefault();
      let ilk = null;
      yerForm.querySelectorAll('.alan input').forEach(g => {
        const v = g.value.trim();
        const hatali = v === '' ? g.required : g.type === 'tel' && v.replace(/\D/g, '').length < 10;
        g.closest('.alan').classList.toggle('hatali', hatali);
        g.setAttribute('aria-invalid', hatali);
        if (hatali && !ilk) ilk = g;
      });
      const onay = $('y-onay');
      $('y-onay-kutu').classList.toggle('hatali', !onay.checked);
      if (!onay.checked && !ilk) ilk = onay;
      if (ilk) { ilk.focus(); return; }
      const al = ad => yerForm.elements[ad].value.trim();
      const satirlar = ['Merhaba, bulunduğum yerde bir Matematik Atölyesi açılmasını istiyorum.', '', 'Yer: ' + al('yer'), 'Ad soyad: ' + al('ad'), 'Ben: ' + al('kim')];
      if (al('sinif')) satirlar.push('Çocuğumun sınıfı: ' + al('sinif'));
      if (al('telefon')) satirlar.push('Telefon: ' + al('telefon'));
      await gonder(yerForm, {
        kaynak: 'yer_istegi', yer: al('yer'), ad: al('ad'), telefon: al('telefon'), kim: al('kim'), sinif: parseInt(al('sinif'), 10) || null,
      }, $('yer-wa'), satirlar);
      yerForm.classList.add('gonderildi');
    });
    yerForm.querySelectorAll('.alan input').forEach(g => g.addEventListener('input', () => g.closest('.alan').classList.remove('hatali')));
    $('yer-geri').addEventListener('click', () => yerForm.classList.remove('gonderildi'));
  }

  // Üç yol: üçgen ve liste birbirini vurgular
  const duzen = $('yollar-duzen'), ucgen = $('ucgen');
  if (duzen && ucgen) {
    const kollar = [...ucgen.querySelectorAll('.kol')], yollar = [...duzen.querySelectorAll('.yol')];
    const vurgula = ad => {
      const secili = !!ad;
      duzen.classList.toggle('secili', secili); ucgen.classList.toggle('secili', secili);
      kollar.forEach(k => k.classList.toggle('on', k.dataset.yol === ad));
      yollar.forEach(y => y.classList.toggle('on', y.dataset.yol === ad));
    };
    [...kollar, ...yollar].forEach(el => {
      el.addEventListener('pointerenter', () => vurgula(el.dataset.yol));
      el.addEventListener('pointerleave', () => vurgula(null));
    });
    kollar.forEach(k => k.addEventListener('click', () => {
      const y = yollar.find(y => y.dataset.yol === k.dataset.yol);
      y.scrollIntoView({ behavior: azHareket ? 'auto' : 'smooth', block: 'center' });
      vurgula(k.dataset.yol); setTimeout(() => vurgula(null), 1600);
    }));
    if (!azHareket && 'IntersectionObserver' in window) {
      const g = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { ucgen.classList.add('ciziliyor'); g.disconnect(); } }), { threshold: .45 });
      g.observe(ucgen);
    }
  }

  // Veli grubu daveti: sayfanın yarısı geçilince bir kez, kapatılınca bir daha çıkmaz
  const davet = $('davet'), ANAHTAR = 'atomica-davet-kapandi';
  if (davet) {
    let kapandi = false; try { kapandi = localStorage.getItem(ANAHTAR) === '1'; } catch {}
    if (!kapandi) {
      const izle = () => {
        if (scrollY + innerHeight > document.body.scrollHeight * .5) {
          davet.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => davet.classList.add('gorunur')));
          removeEventListener('scroll', izle);
        }
      };
      addEventListener('scroll', izle, { passive: true });
    }
    $('davet-kapat').addEventListener('click', () => {
      davet.classList.remove('gorunur'); setTimeout(() => davet.hidden = true, 600);
      try { localStorage.setItem(ANAHTAR, '1'); } catch {}
    });
  }

  // Sekmeler
  document.querySelectorAll('.sekmeli').forEach(k => {
    const sekmeler = [...k.querySelectorAll('[role=tab]')];
    const sec = t => sekmeler.forEach(s => { const on = s === t; s.setAttribute('aria-selected', on); s.tabIndex = on ? 0 : -1; $(s.getAttribute('aria-controls')).hidden = !on; });
    sekmeler.forEach((s, i) => {
      s.addEventListener('click', () => sec(s));
      s.addEventListener('keydown', e => {
        const y = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (y) { const n = sekmeler[(i + y + sekmeler.length) % sekmeler.length]; sec(n); n.focus(); }
      });
    });
    sec(sekmeler[0]);
  });

  // Yazı listesi süzgeci (haberler, blog)
  document.querySelectorAll('.filtre').forEach(f => {
    const dugmeler = [...f.querySelectorAll('button')];
    const kartlar = [...document.querySelectorAll(f.dataset.hedef + ' [data-tur]')];
    dugmeler.forEach(d => d.addEventListener('click', () => {
      dugmeler.forEach(x => x.setAttribute('aria-pressed', x === d));
      kartlar.forEach(k => k.hidden = d.dataset.tur !== 'hepsi' && k.dataset.tur !== d.dataset.tur);
    }));
  });

  // Basit formlar (iletişim, öğretmen eğitimi, atölye açma)
  document.querySelectorAll('.basit-form').forEach(f => f.addEventListener('submit', async e => {
    e.preventDefault();
    f.elements.telefon.setCustomValidity(f.elements.telefon.value.replace(/\D/g, '').length < 10 ? 'Telefon numarasını eksiksiz yazın.' : '');
    if (!f.reportValidity()) return;
    // Mesaj satırları alanların kendi etiketlerinden kurulur; boş bırakılanlar yazılmaz
    const satirlar = [...f.querySelectorAll('label:not(.onay-satir)')].flatMap(l => {
      const deger = l.querySelector('input, select, textarea').value.trim();
      const etiket = l.firstChild.textContent.trim();
      const ad = { 'Adınız soyadınız': 'Ad soyad', 'Mesajınız': 'Mesaj', 'Göreviniz': 'Görev', 'Kurum adı (varsa)': 'Kurum' }[etiket] || etiket;
      return deger ? [ad + (ad.endsWith('?') ? ' ' : ': ') + deger] : [];
    });
    const veri = { kaynak: f.dataset.kaynak };
    new FormData(f).forEach((v, ad) => { if (ad !== 'web') veri[ad] = v; });
    await gonder(f, veri, f.querySelector('.basit-wa'), [f.dataset.selam, '', ...satirlar]);
    f.classList.add('gonderildi');
    f.querySelector('.tamam').focus();
  }));
  document.querySelectorAll('.basit-form [name=telefon]').forEach(g => g.addEventListener('input', () => g.setCustomValidity('')));
  document.querySelectorAll('.basit-duzelt').forEach(d => d.addEventListener('click', () => {
    const f = d.closest('form');
    f.classList.remove('gonderildi');
    f.querySelector('input').focus();
  }));
})();
