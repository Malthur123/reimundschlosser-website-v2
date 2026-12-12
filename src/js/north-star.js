// "My North Star" page: section counter + reading progress in the top bar, and the PDF buttons.
(function () {
  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-section]'));
  var num = document.querySelector('[data-sec-num]');
  var name = document.querySelector('[data-sec-name]');
  var bar = document.querySelector('[data-progress]');
  var current = -1, ticking = false;

  function update() {
    ticking = false;
    var h = document.documentElement;
    var p = Math.min(1, Math.max(0, h.scrollTop / ((h.scrollHeight - window.innerHeight) || 1)));
    if (bar) bar.style.transform = 'scaleX(' + p + ')';
    var cur = 0;
    sections.forEach(function (s) { if (s.getBoundingClientRect().top < window.innerHeight * 0.45) cur = +s.dataset.section; });
    if (cur !== current) {
      current = cur;
      if (num) num.textContent = (cur < 10 ? '0' : '') + cur;
      if (name) name.textContent = cur === 0 ? '' : (sections[cur] && sections[cur].dataset.name) || '';
    }
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();

  // "Download PDF": opens the browser's print dialog; choose "Save as PDF"
  document.querySelectorAll('[data-print]').forEach(function (b) {
    b.addEventListener('click', function () { window.print(); });
  });
})();
