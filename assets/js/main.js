document.addEventListener('DOMContentLoaded', function () {
  // Scroll nav style
  const nav = document.getElementById('siteNav');
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      const t = document.querySelector(this.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      const off = document.getElementById('siteNav').offsetHeight;
      window.scrollTo({ top: t.offsetTop - off, behavior: 'smooth' });
      // close mobile menu
      document.getElementById('mobileMenu').classList.remove('open');
    });
  });

  // Burger
  document.getElementById('burger').addEventListener('click', function () {
    document.getElementById('mobileMenu').classList.toggle('open');
  });
});
