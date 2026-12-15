/* Animasi muncul saat scroll. Tanpa JavaScript, isi halaman tetap tampil biasa. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var items = document.querySelectorAll(
    '.sec-title, .sec-intro, .sub-title, .about-text, .about-list li, .about-cta, .serv-list li, ' +
    '.skill-list li, .ai-box, .ai-list li, .cert-list li, .edu-list li, .job-list > li, .project-card, .work-grid figure, .contact-box'
  );

  var io = new IntersectionObserver(function (entries) {
    var n = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      // Yang muncul bersamaan diberi jeda kecil supaya berurutan.
      e.target.style.transitionDelay = Math.min(n++ * 70, 420) + 'ms';
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -6% 0px' });

  items.forEach(function (el) {
    el.classList.add('reveal');
    // Setelah muncul, kembalikan ke gaya asli supaya efek hover tidak ikut tertunda.
    el.addEventListener('transitionend', function (ev) {
      if (ev.target !== el || ev.propertyName !== 'transform' || !el.classList.contains('is-in')) return;
      el.classList.remove('reveal');
      el.style.transitionDelay = '';
    });
    io.observe(el);
  });
})();
