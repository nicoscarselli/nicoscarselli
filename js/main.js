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
      if (reduce || !('IntersectionObserver' in window)) {
        items.forEach(function (el) { el.classList.add('is-visible') });
      } else {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: .1, rootMargin: '0px 0px -44px 0px' });
        items.forEach(function (el) { observer.observe(el) });
      }

      document.querySelectorAll('.project-filters .filter').forEach(function (button) {
        button.addEventListener('click', function () {
          var filter = button.getAttribute('data-filter');
          document.querySelectorAll('.project-filters .filter').forEach(function (filterButton) {
            var isActive = filterButton === button;
            filterButton.classList.toggle('is-active', isActive);
            filterButton.setAttribute('aria-pressed', String(isActive));
          });
          document.querySelectorAll('.project[data-category]').forEach(function (project) {
            project.hidden = filter !== 'all' && project.getAttribute('data-category') !== filter;
          });
          updateScrollState();
        });
      });

      var links = [].slice.call(document.querySelectorAll('.links a'));
      var targets = links.map(function (link) { return { link: link, section: link.hash ? document.querySelector(link.hash) : null } }).filter(function (x) { return x.section });
      var progress = document.querySelector('#reading-progress');
      function updateScrollState() {
        var line = window.scrollY + Math.min(window.innerHeight * .32, 210), current = null;
        targets.forEach(function (target) { if (target.section.offsetTop <= line) current = target.link });
        links.forEach(function (link) { link.classList.toggle('active', link === current) });

        if (progress) {
          var scrollable = document.documentElement.scrollHeight - window.innerHeight;
          var percentage = scrollable > 0 ? Math.min(100, Math.max(0, window.scrollY / scrollable * 100)) : 0;
          progress.style.width = percentage + '%';
        }
      }
      window.addEventListener('scroll', updateScrollState, { passive: true });
      window.addEventListener('resize', updateScrollState, { passive: true });
      updateScrollState();
    })();
