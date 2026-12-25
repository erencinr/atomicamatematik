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
    ad.addEventListener('click', () => ac(i));
  });
  // Farenin olmadığı ya da bilginin çemberin altında durduğu ekranlarda ilk ürün açık başlar
  if (matchMedia('(hover: none), (max-width: 900px)').matches) ac(0);
})();
