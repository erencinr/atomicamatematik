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
    const tanitimlar = [...vitrin.querySelectorAll('.uyg-ekran video')];
    const oynuyor = () => videolar.some(v => !v.paused && !v.ended) || tanitimlar.some(v => !v.muted && !v.paused && !v.ended);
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
    // Uygulama slaytı: tanıtım videosu sesli izlenirken slider bekler
    tanitimlar.forEach(v => ['play', 'volumechange', 'pause', 'ended'].forEach(o => v.addEventListener(o, () => {
      if (oynuyor()) durdur();
      else if (vitrin.classList.contains('durdu') && !vitrin.matches(':hover') && !vitrin.contains(document.activeElement)) surdur();
    })));
    document.querySelectorAll('[data-slayt]').forEach(a => a.addEventListener('click', () => goster(+a.dataset.slayt)));
    // Başka sayfadaki "Atölye Bul" buraya #atolyeler ile gelir
    const hashSlayt = () => { if (location.hash === '#atolyeler') { goster(0); vitrin.scrollIntoView(); } };
    addEventListener('hashchange', hashSlayt);
    if (location.hash === '#atolyeler') hashSlayt(); else goster(0);
  }

  // Seviye tespit: tek soru tek ekran. Aynı form ürün penceresinde de kurulur; orada kimlikler "on" ile başlar, "urun" ürünün bilgisidir
  const sihirbazKur = (form, on = '', urun = null) => {
    const $ = id => form.querySelector('#' + on + id);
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
      const atolyede = form.elements.nerede?.value === 'atolyede', yazili = secilen('yazili-tarihi');
      const sinavYeri = yazili ? '' : atolyede ? 'Atölyede' : 'Evden, çevrimiçi';
      const kayitli = await gonder(form, {
        kaynak: 'sinav_formu', ad: form.veli.value, telefon: form.telefon.value, yer: form.yer.value, sinif: parseInt(secilen('sinif'), 10),
        zorlanilan: secilen('konu'), sinav_yeri: sinavYeri,
        // Tabloda ürün sütunu yok; hangi üründen geldiği beklentinin başına yazılır
        beklenti: (urun ? urun.ad + ' için' + (yazili ? ' (yazılı: ' + yazili + ')' : '') + ': ' : '') + secilen('hedef'),
      }, $('deg-wa'), [
        urun ? 'Merhaba, ' + urun.ad + ' için yazıyorum.' : 'Merhaba, ücretsiz seviye tespit sınavına kaydolmak istiyorum.', '',
        'Sınıf: ' + secilen('sinif'), 'Zorlandığı konular: ' + secilen('konu'), 'Beklentimiz: ' + secilen('hedef'),
        yazili ? 'Yazılı: ' + yazili : 'Sınav yeri: ' + sinavYeri,
        'Veli: ' + form.veli.value.trim(), 'Telefon: ' + form.telefon.value.trim(), 'İl ve ilçe: ' + form.yer.value.trim(),
      ]);
      const once = kayitli ? 'S' : 'Mesajınız gelince s';
      $('basari-metin').textContent = once + (yazili ? 'izi arayıp yazılı tarihini ve okulun konularını konuşacağız.' : atolyede
        ? 'izi arayıp size en yakın atölyede sınav günü ayarlayacağız. Sınavdan sonra bir matematik öğretmenimiz sonucu sizinle konuşacak.'
        : 'ınav bağlantısını göndereceğiz. Kısa rapordan sonra bir matematik öğretmenimiz sizi arayacak.');
      form.classList.add('gonderildi');
    });
    form.querySelectorAll('.alan input').forEach(g => g.addEventListener('input', () => g.closest('.alan').classList.remove('hatali')));
    $('deg-duzelt').addEventListener('click', () => { form.classList.remove('gonderildi'); adimGoster(ilkBosAdim()); });
    adimGoster(0, false);
    return () => adimGoster(ilkBosAdim());
  };

  const form = $('deg-form'), formKalibi = form?.cloneNode(true);
  if (form) {
    sihirbazKur(form);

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

  // Ürün penceresi: üst menüdeki "Ürünlerimiz" bağlantıları ve [data-basvuru] düğmeleri açıklama sayfası yerine
  // aynı soruları ve formu pencerede açar. Yeni sekmede açmak isteyen (Ctrl, Cmd) yine sayfaya gider.
  const SINAVLA = 'Önce ücretsiz seviye tespit sınavı, sonra çocuğunuza göre bir plan.';
  const BASVURULAR = {
    'cevrimici-atolye.html': { kod: 'cevrimici', ad: 'Çevrimiçi atölye', giris: SINAVLA },
    'birebir-ozel-ders.html': { kod: 'ozel', ad: 'Özel ders', giris: SINAVLA },
    'yaziliya-hazirlik.html': { kod: 'yazili', ad: 'Yazılıya hazırlık', giris: '5-8. sınıf yazılılarına, okulun konularına göre.' },
  };
  const secenekYaz = (ad, deger) => `<label class="secenek"><input type="radio" name="${ad}" value="${deger}"><span><b>${deger}</b></span></label>`;
  const pencereler = {};
  const pencereKur = (urun, kalip) => {
    const f = kalip.cloneNode(true), on = urun.kod + '-', pencere = document.createElement('dialog');
    if (KAYIT_ADRESI) metinler(f, true);
    f.id = on + f.id;
    f.querySelectorAll('[id]').forEach(o => { o.id = on + o.id; });
    f.querySelectorAll('label[for]').forEach(o => { o.htmlFor = on + o.htmlFor; });
    const yer = f.querySelector('[name="nerede"]').closest('.adim');
    if (urun.kod !== 'ozel') f.elements.yer.closest('.alan').querySelector('.hata').textContent = 'İl ve ilçeyi yazın.';
    // Çevrimiçi atölyede sınav hep evden: yer sorulmaz
    if (urun.kod === 'cevrimici') yer.remove();
    // Yazılıya hazırlık 5-8. sınıflara; sınav yeri yerine yazılının tarihi sorulur
    if (urun.kod === 'yazili') {
      ['3. sınıf', '4. sınıf'].forEach(d => f.querySelector(`[name="sinif"][value="${d}"]`).closest('label').remove());
      f.querySelector('[name="sinif"]').closest('.secenekler').classList.add('ikili');
      const emin = f.querySelector('[name="konu"][data-tek]');
      emin.value = 'Emin değilim'; emin.nextElementSibling.firstElementChild.textContent = emin.value;
      yer.querySelector('legend').textContent = 'Yazılı ne zaman?';
      yer.querySelector('.secenekler').innerHTML = ['Bu hafta', 'Gelecek hafta', 'Daha sonra', 'Tarihi belli değil'].map(d => secenekYaz('yazili-tarihi', d)).join('');
    }
    pencere.className = 'basvuru basvuru-' + urun.kod;
    pencere.setAttribute('aria-labelledby', on + 'baslik');
    pencere.innerHTML = `<div class="basvuru-ust"><h2 id="${on}baslik">${urun.ad}</h2><p>${urun.giris}</p><button type="button" class="basvuru-kapat" aria-label="Pencereyi kapat"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button></div>`;
    pencere.append(f);
    document.body.append(pencere);
    pencere.odakla = sihirbazKur(f, on, urun);
    pencere.querySelector('.basvuru-kapat').addEventListener('click', () => pencere.close());
    // Dışarı basınca kapanır; yazılanlar durur, aynı ürün yeniden açılınca kaldığı yerden sürer
    let disarida = false;
    pencere.addEventListener('pointerdown', e => { disarida = e.target === pencere; });
    pencere.addEventListener('click', e => { if (disarida && e.target === pencere) pencere.close(); });
    pencere.addEventListener('close', () => {
      const d = pencere.donus;
      (d?.offsetParent ? d : $('menu-ac'))?.focus({ preventScroll: true });
      if (f.classList.contains('gonderildi')) { pencere.remove(); delete pencereler[urun.kod]; }
    });
    return pencere;
  };
  // Formu olmayan sayfada (öğretmen eğitimleri, atölye açın) form ana sayfadan alınır
  const kalipAl = async () => formKalibi || document.importNode(
    new DOMParser().parseFromString(await (await fetch('index.html')).text(), 'text/html').getElementById('deg-form'), true);
  document.addEventListener('click', async e => {
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('#menu a[href], a[data-basvuru]'), urun = a && BASVURULAR[a.dataset.basvuru || a.getAttribute('href')];
    if (!urun || !window.HTMLDialogElement) return;
    e.preventDefault();
    try {
      const pencere = pencereler[urun.kod] ??= pencereKur(urun, await kalipAl());
      pencere.donus = a.closest('.acilir')?.querySelector('button') || a;
      if (!pencere.open) pencere.showModal();
      pencere.odakla();
    } catch { location.href = a.dataset.basvuru || a.href; }
  });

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

  // Atölye açın sayfası: açanların videoları düğmeyle başlar; biri başlayınca öteki durur
  const acanlar = [...document.querySelectorAll('.acan-videolar video')];
  acanlar.forEach(v => {
    const dugme = v.closest('.slayt-video').querySelector('.video-oynat');
    v.controls = false; dugme.hidden = false;
    const bas = () => { if (!v.controls) v.play().catch(() => { v.controls = true; dugme.hidden = true; }); };
    dugme.addEventListener('click', bas);
    v.addEventListener('click', bas);
    v.addEventListener('play', () => {
      const odak = document.activeElement === dugme;
      acanlar.forEach(o => { if (o !== v) o.pause(); });
      v.controls = true; dugme.hidden = true; if (odak) v.focus();
    });
    v.addEventListener('ended', () => { const odak = document.activeElement === v; v.controls = false; v.load(); dugme.hidden = false; if (odak) dugme.focus(); });
  });

  // Atomica App tanıtım videosu: görünürken sessiz oynar, düğme baştan sesli başlatır
  document.querySelectorAll('.uyg-ekran').forEach(kutu => {
    const v = kutu.querySelector('video'), dugme = kutu.querySelector('.uyg-sesli');
    let kendisiDurdu = false, elleDurdu = false;
    dugme.hidden = false;
    dugme.addEventListener('click', () => { v.muted = false; v.loop = false; v.currentTime = 0; v.play(); v.focus(); });
    // Sesli izlerken telefon çekilir; duraklayınca ya da ses kapanınca geri gelir
    const telefon = () => kutu.parentElement.classList.toggle('sesli', !v.muted && !v.paused);
    ['volumechange', 'play', 'pause', 'ended'].forEach(o => v.addEventListener(o, telefon));
    v.addEventListener('volumechange', () => { dugme.hidden = !v.muted; });
    // Ana sayfa slider'ında: video yalnız kendi slaytı açıkken oynar, slayt değişince durur ve sessize döner.
    // Sessiz önizleme açılış logosunu atlar (data-basla, saniye); "Sesli izle" baştan oynatır
    const slayt = kutu.closest('.slayt'), acik = () => !slayt || slayt.classList.contains('aktif');
    let gorunur = false, bak = () => {};
    const basaAl = () => { if (v.dataset.basla) v.currentTime = +v.dataset.basla; };
    if (slayt) {
      v.controls = false; basaAl();
      v.addEventListener('volumechange', () => { v.controls = !v.muted; });
      new MutationObserver(() => {
        if (!acik()) { if (!v.paused) { kendisiDurdu = true; v.pause(); } v.muted = true; v.loop = true; elleDurdu = false; basaAl(); }
        else bak();
      }).observe(slayt, { attributes: true, attributeFilter: ['class'] });
    }
    v.addEventListener('pause', () => { elleDurdu = !kendisiDurdu; kendisiDurdu = false; });
    v.addEventListener('play', () => { elleDurdu = false; });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    bak = () => {
      if (gorunur && acik()) { if (!elleDurdu && !v.ended) v.play().catch(() => {}); }
      else if (!v.paused && v.muted) { kendisiDurdu = true; v.pause(); }
    };
    new IntersectionObserver(([g]) => { gorunur = g.isIntersecting; bak(); }, { threshold: .35 }).observe(v);
  });

  // Atomica App oyun şeridi: kendiliğinden sağa ve sola kayar; kapağın üzerine gelince oyun içi video oynar
  document.querySelectorAll('.oyun-seridi').forEach(serit => {
    const ray = serit.querySelector('.os-ray'), kartlar = [...ray.querySelectorAll('a')];
    const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let yon = 1, bekle = 0, gorunur = false, dokunuluyor = false;
    serit.querySelector('.os-oklar').hidden = false;
    const adim = () => ray.children[1].offsetLeft - ray.children[0].offsetLeft;
    const son = () => ray.scrollWidth - ray.clientWidth;
    const kay = (y, kac = 1) => {
      if (y > 0 && ray.scrollLeft >= son() - 4) y = -1, kac = 99;
      else if (y < 0 && ray.scrollLeft <= 4) y = 1, kac = 99;
      ray.scrollBy({ left: y * kac * adim(), behavior: azHareket ? 'auto' : 'smooth' });
    };
    const oynat = a => {
      const v = a.querySelector('video');
      if (!v.src) v.src = v.dataset.src;
      v.play().then(() => a.classList.add('oynuyor')).catch(() => {});
    };
    const durdur = a => { const v = a.querySelector('video'); a.classList.remove('oynuyor'); v.pause(); };
    serit.querySelectorAll('.os-ok').forEach(d => d.addEventListener('click', () => {
      yon = +d.dataset.yon; bekle = Date.now() + 9000; kay(yon, innerWidth > 1080 ? 2 : 1);
    }));
    kartlar.forEach(a => {
      a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') oynat(a); });
      a.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') durdur(a); });
      a.addEventListener('focus', () => { if (a.matches(':focus-visible')) oynat(a); });
      a.addEventListener('blur', () => durdur(a));
    });
    // Dokunmatik ekranda üzerine gelme yok: tamamı görünen kapağın videosu oynar
    if (matchMedia('(hover: none)').matches && !azHareket) {
      const goz = new IntersectionObserver(l => l.forEach(g => (g.isIntersecting ? oynat : durdur)(g.target)), { threshold: .95 });
      kartlar.forEach(a => goz.observe(a));
    }
    ray.addEventListener('touchstart', () => { dokunuluyor = true; }, { passive: true });
    ['touchend', 'touchcancel'].forEach(o => ray.addEventListener(o, () => { dokunuluyor = false; bekle = Date.now() + 9000; }, { passive: true }));
    if (azHareket) return;
    new IntersectionObserver(([g]) => { gorunur = g.isIntersecting; }, { threshold: .4 }).observe(ray);
    setInterval(() => {
      if (!gorunur || document.hidden || dokunuluyor || Date.now() < bekle || serit.matches(':hover') || serit.querySelector(':focus-visible')) return;
      if (ray.scrollLeft >= son() - 4) yon = -1; else if (ray.scrollLeft <= 4) yon = 1;
      kay(yon);
    }, 3200);
  });

  // Atomica App öğrenme döngüsü: maskot fareyi takip eder, üzerine gelinen adaya konar, açıklaması açılır
  document.querySelectorAll('.dongu').forEach(kutu => {
    const adalar = [...kutu.querySelectorAll('.dg-adalar li')], maskot = kutu.querySelector('.dg-maskot'), bebek = kutu.querySelector('.dg-bebek');
    const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches, liste = matchMedia('(max-width: 1080px)');
    let sec = 0, fare = null, adada = true, gorunur = false, son = 0, kare = 0;
    const yer = { x: 0, y: 0, vx: 0, vy: 0, ilk: true };
    const hedef = () => {
      const k = kutu.getBoundingClientRect(), g = maskot.offsetWidth, b = maskot.offsetHeight;
      if (fare && !adada) return [Math.min(Math.max(fare.x + 16, 4), k.width - g - 4), Math.min(Math.max(fare.y + 10, 4), k.height - b - 4)];
      const a = adalar[sec].querySelector('.dg-ada').getBoundingClientRect();
      if (liste.matches) return [a.right - k.left - g * .8, a.bottom - k.top - b - 6];
      const s = getComputedStyle(adalar[sec]), x = parseFloat(s.getPropertyValue('--x')) / 100 * k.width, y = parseFloat(s.getPropertyValue('--y')) / 100 * k.height;
      return [x + (sec === 4 ? -1 : 1) * k.width * .062 - g / 2, y - b];
    };
    const ciz = () => {
      kare = 0;
      const [hx, hy] = hedef();
      if (yer.ilk || azHareket) { yer.x = hx; yer.y = hy; yer.vx = yer.vy = 0; yer.ilk = false; }
      yer.vx = (yer.vx + (hx - yer.x) * .028) * .8; yer.vy = (yer.vy + (hy - yer.y) * .028) * .8;
      yer.x += yer.vx; yer.y += yer.vy;
      maskot.style.transform = `translate(${yer.x.toFixed(1)}px,${yer.y.toFixed(1)}px) rotate(${Math.max(-22, Math.min(22, yer.vx * 1.8)).toFixed(1)}deg)`;
      const ex = fare ? fare.x - yer.x - maskot.offsetWidth / 2 : yer.vx * 40, ey = fare ? fare.y - yer.y - maskot.offsetHeight * .4 : 10, u = Math.max(Math.hypot(ex, ey), 30);
      bebek.setAttribute('transform', `translate(${(ex / u * 9).toFixed(1)} ${(ey / u * 38).toFixed(1)})`);
      if (gorunur && Math.abs(hx - yer.x) + Math.abs(hy - yer.y) + Math.abs(yer.vx) + Math.abs(yer.vy) > .3) iste();
    };
    const iste = () => { if (!kare) kare = requestAnimationFrame(ciz); };
    const secAda = i => { sec = i; adalar.forEach((l, n) => l.classList.toggle('secili', n === i)); iste(); };
    kutu.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const k = kutu.getBoundingClientRect(); fare = { x: e.clientX - k.left, y: e.clientY - k.top }; son = Date.now();
      const l = e.target.closest('.dg-adalar li'); adada = !!l || liste.matches;
      if (l) { const i = adalar.indexOf(l); if (i !== sec) secAda(i); }
      iste();
    });
    kutu.addEventListener('pointerleave', () => { fare = null; adada = true; son = Date.now(); iste(); });
    adalar.forEach((l, i) => ['focus', 'click'].forEach(o => l.querySelector('button').addEventListener(o, () => { son = Date.now(); secAda(i); })));
    secAda(0);
    new IntersectionObserver(([g]) => { gorunur = g.isIntersecting; if (gorunur) iste(); }).observe(kutu);
    // Listede (telefon ve tablet) ekranın ortasındaki adım seçilir
    const goz = new IntersectionObserver(l => l.forEach(g => { if (g.isIntersecting && liste.matches) secAda(adalar.indexOf(g.target)); }), { rootMargin: '-45% 0px -45% 0px' });
    adalar.forEach(l => goz.observe(l));
    const yenile = () => { yer.ilk = true; iste(); };
    addEventListener('resize', yenile);
    kutu.querySelectorAll('img').forEach(r => r.addEventListener('load', yenile));
    // Kimse dokunmuyorsa maskot adaları sırayla gezer
    if (!azHareket) setInterval(() => {
      if (!gorunur || document.hidden || fare || liste.matches || Date.now() - son < 6000 || kutu.querySelector(':focus-visible')) return;
      secAda((sec + 1) % 5);
    }, 4500);
  });

  /* Atomica App: öğrenci raporu videosu ekrana gelince oynar */
  document.querySelectorAll('.rapor-video').forEach(function (k) {
    var v = k.querySelector('video'), d = k.querySelector('button'), elle = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function oynat() { var s = v.play(); if (s && s.catch) s.catch(function () {}); }
    v.addEventListener('play', function () { k.classList.add('oynuyor'); d.setAttribute('aria-label', 'Videoyu durdur'); });
    v.addEventListener('pause', function () { k.classList.remove('oynuyor'); d.setAttribute('aria-label', 'Videoyu oynat'); });
    d.addEventListener('click', function () { if (v.paused) { elle = false; oynat(); } else { elle = true; v.pause(); } });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (g) {
      if (!g[0].isIntersecting) v.pause(); else if (!elle) oynat();
    }, { threshold: 0.35 }).observe(k);
  });

  /* Ana sayfa: atölye videoları ekrandayken sessiz oynar; bir düğme hepsini durdurur */
  document.querySelectorAll('.av-ray').forEach(ray => {
    const kap = ray.closest('section'), dur = kap.querySelector('.av-dur'), videolar = [...ray.querySelectorAll('video')];
    const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches, gorunen = new Set();
    let durdu = azHareket;
    const yenile = () => {
      dur.classList.toggle('durdu', durdu);
      dur.setAttribute('aria-label', durdu ? 'Videoları oynat' : 'Videoları durdur');
      videolar.forEach(v => {
        if (durdu || !gorunen.has(v)) return v.pause();
        if (!v.src) v.src = v.dataset.src;
        const s = v.play(); if (s && s.catch) s.catch(() => {});
      });
    };
    kap.querySelector('.av-dugmeler').hidden = false;
    dur.addEventListener('click', () => { durdu = !durdu; yenile(); });
    kap.querySelectorAll('[data-yon]').forEach(d => d.addEventListener('click', () => {
      const adim = ray.children[1].offsetLeft - ray.children[0].offsetLeft;
      ray.scrollBy({ left: d.dataset.yon * adim * 2, behavior: azHareket ? 'auto' : 'smooth' });
    }));
    const goz = new IntersectionObserver(l => { l.forEach(g => gorunen[g.isIntersecting ? 'add' : 'delete'](g.target)); yenile(); }, { threshold: .3 });
    videolar.forEach(v => goz.observe(v));
    yenile();
  });

  /* Atölyede öğrenme: ders videosu ekrandayken sessiz oynar; altındaki cümleler videoyla birlikte ilerler */
  const dersFilm = document.getElementById('ders-film');
  if (dersFilm) {
    const dur = document.querySelector('.ad-dur'), anlar = [...document.querySelectorAll('.ad-anlar button')];
    let elle = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const oynat = () => { const s = dersFilm.play(); if (s && s.catch) s.catch(() => {}); };
    const isaretle = () => {
      const t = dersFilm.currentTime;
      const son = anlar.reduce((s, d, i) => t >= Number(d.dataset.an) - 0.05 ? i : s, 0);
      anlar.forEach((d, i) => { d.parentNode.classList.toggle('simdi', i === son); if (i === son) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    };
    dersFilm.addEventListener('play', () => { dur.textContent = 'Videoyu durdur'; });
    dersFilm.addEventListener('pause', () => { dur.textContent = 'Videoyu oynat'; });
    dersFilm.addEventListener('timeupdate', isaretle);
    dur.addEventListener('click', () => { if (dersFilm.paused) { elle = false; oynat(); } else { elle = true; dersFilm.pause(); } });
    anlar.forEach(d => d.addEventListener('click', () => {
      const git = () => { dersFilm.currentTime = Number(d.dataset.an); isaretle(); };
      if (dersFilm.readyState) git(); else dersFilm.addEventListener('loadedmetadata', git, { once: true });
      elle = false; oynat();
    }));
    isaretle();
    if ('IntersectionObserver' in window) new IntersectionObserver(g => {
      if (!g[0].isIntersecting) dersFilm.pause(); else if (!elle) oynat();
    }, { threshold: 0.35 }).observe(dersFilm);
  }

  /* Atomica yöntemi: ders videosu, üstündeki düğmeyle açılır; kendiliğinden başlamaz */
  document.querySelectorAll('.ay-film').forEach(kutu => {
    const v = kutu.querySelector('video'), d = document.createElement('button');
    d.type = 'button'; d.className = 'ay-oynat'; d.setAttribute('aria-label', 'Ders videosunu oynatın');
    d.innerHTML = '<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.4v17.2a1 1 0 0 0 1.5.86l14.6-8.6a1 1 0 0 0 0-1.72L6.5 2.54A1 1 0 0 0 5 3.4z" fill="currentColor"/></svg></span>';
    v.removeAttribute('controls'); kutu.append(d);
    const ac = () => { v.setAttribute('controls', ''); d.remove(); };
    d.addEventListener('click', () => { ac(); v.focus({ preventScroll: true }); const s = v.play(); if (s && s.catch) s.catch(() => {}); });
    v.addEventListener('play', ac, { once: true });
  });

  /* Atomica yöntemi: yedi aşama. Metin kaydıkça görüntü değişir; her aşama düğmeden de seçilir */
  document.querySelectorAll('.ay-akis').forEach(akis => {
    const asamalar = [...akis.querySelectorAll('.ay-asama')], kareler = asamalar.map(a => a.querySelector('.ay-kare'));
    const sahne = akis.querySelector('.ay-sahne'), baglar = [...akis.querySelectorAll('.ay-ilerleme a')], sayac = akis.querySelector('.ay-sayac b');
    const genis = matchMedia('(min-width: 961px)'), az = matchMedia('(prefers-reduced-motion: reduce)');
    const DUR = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 2h3.6v14H4zM10.4 2H14v14h-3.6z" fill="currentColor"/></svg>', OYNA = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 2l12 7-12 7z" fill="currentColor"/></svg>';
    let secili = -1, durdu = false, gorunur = false;
    const film = i => {
      const k = kareler[i];
      if (!k.dataset.film || az.matches) return null;
      let v = k.querySelector('video');
      if (!v) {
        v = document.createElement('video');
        v.muted = v.loop = v.playsInline = true; v.preload = 'auto'; v.src = k.dataset.film; v.tabIndex = -1; v.setAttribute('aria-hidden', 'true');
        v.addEventListener('playing', () => k.classList.add('oynuyor'));
        const d = document.createElement('button');
        d.type = 'button'; d.className = 'ay-durdur';
        d.addEventListener('click', () => { durdu = !durdu; yenile(); });
        k.append(v, d);
      }
      return v;
    };
    const yenile = () => {
      kareler.forEach((k, i) => {
        const v = i === secili && gorunur ? film(i) : k.querySelector('video'), d = k.querySelector('.ay-durdur');
        if (d) { d.innerHTML = durdu ? OYNA : DUR; d.setAttribute('aria-label', durdu ? 'Görüntüyü oynatın' : 'Görüntüyü durdurun'); }
        if (!v) return;
        if (i === secili && gorunur && !durdu) { const s = v.play(); if (s && s.catch) s.catch(() => {}); } else v.pause();
      });
    };
    const sec = i => {
      if (i === secili) return;
      secili = i;
      [asamalar, kareler].forEach(l => l.forEach((e, n) => e.classList.toggle('secili', n === i)));
      baglar.forEach((b, n) => { if (n === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      sayac.textContent = String(i + 1).padStart(2, '0');
      yenile();
    };
    const yerlestir = () => { kareler.forEach((k, i) => { if (genis.matches) sahne.append(k); else asamalar[i].prepend(k); }); yenile(); };
    akis.classList.add('ay-canli');
    sec(0); yerlestir();
    genis.addEventListener('change', yerlestir);
    baglar.forEach((b, i) => b.addEventListener('click', e => {
      e.preventDefault();
      asamalar[i].scrollIntoView({ block: genis.matches ? 'center' : 'start', behavior: az.matches ? 'auto' : 'smooth' });
      asamalar[i].focus({ preventScroll: true });
    }));
    const goz = new IntersectionObserver(l => l.forEach(g => { if (g.isIntersecting) sec(asamalar.indexOf(g.target)); }), { rootMargin: '-50% 0px -50% 0px' });
    asamalar.forEach(a => goz.observe(a));
    new IntersectionObserver(([g]) => { gorunur = g.isIntersecting; yenile(); }).observe(akis);
  });
  /* /ay- */
})();
