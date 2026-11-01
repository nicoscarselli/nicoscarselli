const root = document.documentElement, theme = document.querySelector('#theme'); theme.onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark' }; const dialog = document.querySelector('#dialog'), full = dialog.querySelector('img'), cap = dialog.querySelector('.lcap'); document.querySelectorAll('.zoom').forEach(b => b.onclick = () => { const i = b.querySelector('img'); full.src = i.currentSrc || i.src; full.alt = i.alt; cap.textContent = i.alt; dialog.showModal() }); function shut() { dialog.close(); full.src = '' } dialog.querySelector('.close').onclick = shut; dialog.onclick = e => { if (e.target === dialog) shut() }; dialog.addEventListener('cancel', () => full.src = '');

(function () {
      const nav = document.querySelector('.navin');
      const menuToggle = document.querySelector('#menu-toggle');
      const navigation = document.querySelector('#primary-navigation');
      const menuIcon = menuToggle.querySelector('.material-symbols-rounded');

      function setMenuOpen(isOpen) {
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
        menuIcon.textContent = isOpen ? 'close' : 'menu';
        nav.classList.toggle('menu-open', isOpen);
        navigation.classList.toggle('is-open', isOpen);
      }

      menuToggle.addEventListener('click', () => {
        setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
      });

      navigation.addEventListener('click', event => {
        if (event.target.closest('a')) setMenuOpen(false);
      });

      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
          setMenuOpen(false);
          menuToggle.focus();
        }
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 940) setMenuOpen(false);
      });
    })();

(function () {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var items = document.querySelectorAll('.reveal,.reveal-image');
      if (reduce || !('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('is-visible') }); return; }
      var observer = new IntersectionObserver(function (entries) { entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }); }, { threshold: .1, rootMargin: '0px 0px -44px 0px' });
      items.forEach(function (el) { observer.observe(el) });
      var links = [].slice.call(document.querySelectorAll('.links a'));
      var targets = links.map(function (link) { return { link: link, section: link.hash ? document.querySelector(link.hash) : null } }).filter(function (x) { return x.section });
      function active() { var line = window.scrollY + Math.min(window.innerHeight * .32, 210), current = null; targets.forEach(function (t) { if (t.section.offsetTop <= line) current = t.link }); links.forEach(function (l) { l.classList.toggle('active', l === current) }); }
      window.addEventListener('scroll', active, { passive: true }); window.addEventListener('resize', active, { passive: true }); active();
    })();
