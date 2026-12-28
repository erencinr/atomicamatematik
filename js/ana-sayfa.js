// Ürünlerimiz: üstüne gelinen ya da klavyeyle odaklanan panel açılır
(function () {
  var paneller = [].slice.call(document.querySelectorAll('.pn li'));
  paneller.forEach(function (li) {
    ['mouseenter', 'focusin'].forEach(function (olay) {
      li.addEventListener(olay, function () {
        paneller.forEach(function (d) { d.classList.toggle('acik', d === li); });
      });
    });
  });
})();
