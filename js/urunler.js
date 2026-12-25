// Ana sayfa, Ürünlerimiz çemberi: ada fareyle gelince, dokununca ya da klavyeyle odaklanınca bilgisi açılır.
(() => {
  const kok = document.getElementById('urun-cember');
  if (!kok) return;
  const urunler = [...kok.querySelectorAll('.urun')], dilimler = [...kok.querySelectorAll('.dilim')];
  const ac = i => {
    kok.classList.add('secili');
    urunler.forEach((u, k) => {
      u.classList.toggle('acik', k === i);
      dilimler[k].classList.toggle('acik', k === i);
      u.querySelector('button').setAttribute('aria-expanded', k === i);
    });
  };
  urunler.forEach((u, i) => {
    const ad = u.querySelector('button');
    ad.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') ac(i); });
    ad.addEventListener('focus', () => ac(i));
    // Bilgisi zaten açık olan ada basınca soruların ve formun penceresi açılır (düğmesinde data-basvuru olan ürünler);
    // fareyle ve klavyeyle bilgi önceden açıldığı için ilk basış, dokunmatik ekranda ikinci basış
    let acikti = false;
    ad.addEventListener('pointerdown', () => { acikti = u.classList.contains('acik'); });
    ad.addEventListener('click', e => {
      if (acikti || !e.detail) u.querySelector('a[data-basvuru]')?.click();
      ac(i);
    });
  });
  // Farenin olmadığı ya da bilginin çemberin altında durduğu ekranlarda ilk ürün açık başlar
  if (matchMedia('(hover: none), (max-width: 900px)').matches) ac(0);
})();
