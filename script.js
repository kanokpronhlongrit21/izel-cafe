document.addEventListener('DOMContentLoaded', function () {
  // Mobile hamburger menu
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav nav');

  if (menuBtn && nav) {
    menuBtn.type = 'button';
    menuBtn.addEventListener('click', function (e) {
      e.preventDefault();
      nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', nav.classList.contains('open'));
    });

    // Close mobile menu after selecting a page
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Menu category filter
  document.querySelectorAll('.filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter').forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');

      const cat = btn.dataset.filter;
      document.querySelectorAll('.menu-item').forEach(function (item) {
        item.style.display = (cat === 'all' || item.dataset.cat === cat) ? 'grid' : 'none';
      });
    });
  });

  // Contact form demo
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const msg = document.getElementById('formMsg');
      if (msg) {
        msg.textContent = 'ส่งข้อความเรียบร้อยแล้ว ขอบคุณที่ติดต่อ Izel Café 🌿';
      }
      form.reset();
    });
  }
});
