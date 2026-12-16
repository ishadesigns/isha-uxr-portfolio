// Mobile drawer (off-canvas sidebar) toggle — accessible
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var sidebar = document.querySelector('.sidebar');
  var backdrop = document.querySelector('.drawer-backdrop');
  var icon = toggle ? toggle.querySelector('span') : null;

  if (toggle && sidebar && backdrop) {
    function setState(isOpen) {
      sidebar.classList.toggle('drawer', true);
      sidebar.classList.toggle('open', isOpen);
      backdrop.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (toggle.firstChild) toggle.firstChild.textContent = isOpen ? 'Close' : 'Menu';
      if (icon) icon.textContent = isOpen ? ' ✕' : ' ☰';
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    toggle.addEventListener('click', function () {
      setState(!sidebar.classList.contains('open'));
    });
    backdrop.addEventListener('click', function () { setState(false); });

    sidebar.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setState(false); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) {
        setState(false);
        toggle.focus();
      }
    });
  }

  // Scrollspy: highlight the active "on this page" link as sections scroll by
  var tocLinks = document.querySelectorAll('.side-toc a[href^="#"]');
  if (tocLinks.length) {
    var map = {};
    tocLinks.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var target = document.getElementById(id);
      if (target) map[id] = link;
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = map[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          tocLinks.forEach(function (l) { l.classList.remove('active'); });
          link.classList.add('active');
        }
      });
    }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });

    Object.keys(map).forEach(function (id) {
      observer.observe(document.getElementById(id));
    });
  }
});
