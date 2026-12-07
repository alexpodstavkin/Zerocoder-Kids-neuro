// висячие предлоги и союзы приклеиваем к следующему слову
function glueHangingWords() {
  var words = 'в|во|без|до|из|к|ко|на|по|о|об|обо|от|ото|перед|при|через|с|со|у|за|над|под|про|для|и|а|но|или|же|ли|бы|не|ни|что|мы|вы';
  var re = new RegExp('(^|[\\s\\u00A0(«„—])(' + words + ') ', 'gi');
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) {
      var tag = n.parentNode && n.parentNode.tagName;
      return (tag === 'SCRIPT' || tag === 'STYLE') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });
  var node;
  while ((node = walker.nextNode())) {
    var t = node.nodeValue, prev;
    do { prev = t; t = t.replace(re, '$1$2 '); } while (t !== prev);
    if (t !== node.nodeValue) node.nodeValue = t;
  }
}
glueHangingWords();

// рейтинг регионов: строки появляются по очереди, числа бегут счётчиком
(function () {
  var list = document.getElementById('rang-list');
  var rows = list.querySelectorAll('.rang__row');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

  function count(el, delay) {
    var to = +el.getAttribute('data-to'), dur = 1600, start = null;
    setTimeout(function () {
      requestAnimationFrame(function step(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 4);
        el.textContent = fmt(Math.round(to * eased));
        if (p < 1) requestAnimationFrame(step);
      });
    }, delay);
  }

  if (reduce || !('IntersectionObserver' in window)) {
    document.documentElement.classList.remove('js-anim');
    return;
  }

  list.querySelectorAll('.num').forEach(function (el) { el.textContent = '0'; });

  var io = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    io.disconnect();
    rows.forEach(function (row, i) {
      var delay = i * 120;
      setTimeout(function () { row.classList.add('is-in'); }, delay);
      count(row.querySelector('.num'), delay + 150);
    });
  }, { threshold: 0.25 });
  io.observe(list);
})();
