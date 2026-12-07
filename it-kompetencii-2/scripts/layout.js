document.documentElement.classList.add('js-anim');
// десктоп шире макета: страница масштабируется пропорционально ширине окна, чтобы поля
// по краям держали пропорцию макета (134 из 1200); потолок ×1.5, ниже 1200 — без масштаба.
// --z нужен CSS, чтобы пересчитать высоту hero в экран (vh внутри zoom тоже умножаются).
(function () {
  var root = document.documentElement;
  function fit() {
    var z = Math.min(1.5, Math.max(1, window.innerWidth / 1200));
    root.style.zoom = z;
    root.style.setProperty('--z', z);
  }
  fit();
  window.addEventListener('resize', fit);
})();
