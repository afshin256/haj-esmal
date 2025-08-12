(function () {
  const select = (s, el = document) => el.querySelector(s);
  const selectAll = (s, el = document) => Array.from(el.querySelectorAll(s));

  // Mobile nav toggle
  const toggleBtn = select('.nav-toggle');
  const navMenu = select('#nav-menu');
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Smooth scroll for in-page links
  selectAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      const target = id && id.length > 1 ? select(id) : null;
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        navMenu && navMenu.classList.remove('open');
        toggleBtn && toggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Contact form validation (basic)
  const form = select('#contact-form');
  const status = select('#form-status');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = select('#name');
      const email = select('#email');
      const message = select('#message');

      let valid = true;

      // Clear old errors
      selectAll('.error', form).forEach((el) => (el.textContent = ''));

      if (!name.value.trim()) {
        select('#name + .error').textContent = 'لطفاً نام را وارد کنید';
        valid = false;
      }

      const emailValue = email.value.trim();
      if (!emailValue || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        select('#email + .error').textContent = 'ایمیل معتبر وارد کنید';
        valid = false;
      }

      if (!message.value.trim()) {
        select('#message + .error').textContent = 'متن پیام را وارد کنید';
        valid = false;
      }

      if (!valid) return;

      // Simulate submit
      status.textContent = 'در حال ارسال...';
      setTimeout(() => {
        status.textContent = 'پیام شما با موفقیت ارسال شد (شبیه‌سازی)';
        form.reset();
      }, 800);
    });
  }

  // Dynamic year in footer
  const yearEl = select('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();