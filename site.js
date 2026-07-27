(() => {
  const shell = document.querySelector('.site-shell');
  const menuButton = document.querySelector('.menu-button');
  const mobileMenu = document.querySelector('.mobile-menu');
  const scrollLine = document.querySelector('.scroll-line');
  const sections = ['work', 'experience', 'capabilities', 'contact'];

  document.getElementById('year').textContent = new Date().getFullYear();

  function closeMenu() {
    menuButton.classList.remove('open');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }

  menuButton.addEventListener('click', () => {
    const open = !mobileMenu.classList.contains('open');
    menuButton.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
  });

  document.querySelectorAll('[data-scroll]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.scroll;
      if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
      else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      closeMenu();
    });
  });

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollLine.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    const nearest = sections
      .map((id) => ({ id, top: Math.abs(document.getElementById(id).getBoundingClientRect().top - 130) }))
      .sort((a, b) => a.top - b.top)[0]?.id;
    document.querySelectorAll('.desktop-nav button').forEach((button) => {
      button.classList.toggle('active', button.dataset.scroll === nearest);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pointermove', (event) => {
    shell.style.setProperty('--spot-x', `${(event.clientX / window.innerWidth) * 100}%`);
    shell.style.setProperty('--spot-y', `${(event.clientY / window.innerHeight) * 100}%`);
  }, { passive: true });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('[data-reveal]').forEach((node) => observer.observe(node));
  onScroll();
})();
