(function () {
  const EMAIL_DEST = 'I.KHORSHIDI.MARCH@GMAIL.COM';
  const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL_DEST}`;

  const select = (s, el = document) => el.querySelector(s);
  const selectAll = (s, el = document) => Array.from(el.querySelectorAll(s));

  // Mobile nav toggle
  const toggleBtn = select('.nav-toggle');
  const navMenu = select('#nav-menu');
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Data model
  const data = {
    services: [
      {
        title: 'تهیه و ساخت ویدیو',
        items: [
          'کلیپ و ریلز برای اینستاگرام',
          'تولید محتوا برای یوتیوب',
          'کلیپ‌های تبلیغاتی',
          'معرفی محصولات',
          'معرفی خدمات و کسب‌وکار شما',
          'ساخت کلیپ‌های سفارشی',
        ],
      },
      {
        title: 'ساخت موزیک',
        items: [
          'موسیقی متن برای ویدیو، پادکست و ...',
          'موزیک‌های مناسبتی (تولد، سالگرد، ولنتاین و ...)',
          'خواننده شو (ساخت موزیک از ما، خوانندگی از شما)',
          'موزیک سفارشی',
        ],
      },
      {
        title: 'لوگو',
        items: [
          'طراحی و ساخت لوگو',
          'ساخت لوگوموشن و متحرک‌سازی لوگو',
        ],
      },
      {
        title: 'طراحی عکس',
        items: [
          'طراحی و ساخت عکس، بروشور، بنر تبلیغاتی',
          'طراحی و ساخت انواع عکس با هوش مصنوعی',
          'بازسازی عکس‌های قدیمی و معیوب',
          'شوخی با عزیزان (تبدیل عکس عزیزانتان به عکس‌های بامزه و فان)',
        ],
      },
      {
        title: 'تولید متن',
        items: [
          'مقاله',
          'تحقیق',
          'کتاب',
          'کتاب‌های مصور',
        ],
      },
    ],
    portfolio: [
      {
        category: 'ویدیو',
        items: [
          { title: 'کلیپ معرفی محصول', href: '#', tag: 'ریلز' },
          { title: 'تبلیغ خدمات', href: '#', tag: 'تبلیغاتی' },
          { title: 'تیزر اینستاگرام', href: '#', tag: 'اینستاگرام' },
          { title: 'یوتیوب شورتس', href: '#', tag: 'یوتیوب' },
          { title: 'موشن محصول', href: '#', tag: 'موشن' },
        ],
      },
      {
        category: 'موزیک',
        items: [
          { title: 'موسیقی متن ویدیو', href: '#', tag: 'بک‌گراند' },
          { title: 'موزیک مناسبتی', href: '#', tag: 'مناسبتی' },
          { title: 'خواننده شو', href: '#', tag: 'همکاری' },
          { title: 'پادکست تم', href: '#', tag: 'پادکست' },
        ],
      },
      {
        category: 'لوگو',
        items: [
          { title: 'لوگوی تایپوگرافی', href: '#', tag: 'لوگو' },
          { title: 'لوگو موشن', href: '#', tag: 'لوگوموشن' },
          { title: 'نشان مینیمال', href: '#', tag: 'برند' },
          { title: 'قرینه‌سازی', href: '#', tag: 'طراحی' },
        ],
      },
      {
        category: 'طراحی عکس',
        items: [
          { title: 'بنر تبلیغاتی', href: '#', tag: 'بنر' },
          { title: 'بازسازی عکس', href: '#', tag: 'Restoration' },
          { title: 'پوستر AI', href: '#', tag: 'هوش مصنوعی' },
          { title: 'بروشور شرکتی', href: '#', tag: 'بروشور' },
        ],
      },
      {
        category: 'تولید متن',
        items: [
          { title: 'مقاله سئو', href: '#', tag: 'سئو' },
          { title: 'کتاب مصور', href: '#', tag: 'تصویری' },
          { title: 'تحقیق دانشگاهی', href: '#', tag: 'Academic' },
          { title: 'سناریونویسی', href: '#', tag: 'اسکریپت' },
        ],
      },
    ],
  };

  // Render services
  const servicesGrid = select('#services-grid');
  if (servicesGrid) {
    servicesGrid.innerHTML = data.services
      .map(
        (s) => `
        <article class="service">
          <h3>${s.title}</h3>
          <ul>${s.items.map((i) => `<li>${i}</li>`).join('')}</ul>
        </article>`
      )
      .join('');
  }

  // Render portfolio with marquee clones for seamless loop
  const portfolioList = select('#portfolio-list');
  if (portfolioList) {
    portfolioList.innerHTML = data.portfolio
      .map((cat, idx) => renderCategory(cat, idx))
      .join('');

    // Duplicate track content for each marquee to enable loop
    selectAll('.marquee-track').forEach((track) => {
      track.innerHTML = track.innerHTML + track.innerHTML; // simple duplicate for 50% translate loop
    });
  }

  function renderCategory(cat, idx) {
    const items = cat.items
      .map(
        (it) => `
        <a class="card" href="${it.href}" target="_blank" rel="noopener">
          <div class="card-thumb"></div>
          <div class="card-body">
            <strong>${it.title}</strong>
            <span>${it.tag}</span>
          </div>
        </a>`
      )
      .join('');

    // Stagger animation speed a bit per category
    const duration = 24 + (idx % 3) * 6; // 24s, 30s, 36s

    return `
      <section class="category">
        <div class="category-header">
          <div class="category-title">${cat.category}</div>
          <a class="btn btn-ghost" href="#order">سفارش ${cat.category}</a>
        </div>
        <div class="marquee">
          <div class="marquee-track" style="animation-duration: ${duration}s">${items}</div>
        </div>
      </section>`;
  }

  // Smooth scroll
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

  // Persian/Arabic digits to English helper
  function normalizeNumerals(value) {
    const map = {
      '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
      '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
    };
    return value.replace(/[۰-۹]/g, (d) => map[d] || d);
  }

  // Order form submission via FormSubmit
  const form = select('#order-form');
  const status = select('#form-status');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameEl = select('#fullName');
      const phoneEl = select('#phone');
      const detailsEl = select('#details');

      // Clear old errors
      selectAll('.error', form).forEach((el) => (el.textContent = ''));

      let valid = true;
      if (!nameEl.value.trim()) {
        select('#fullName + .error').textContent = 'نام و نام خانوادگی را وارد کنید';
        valid = false;
      }

      const phoneVal = normalizeNumerals(phoneEl.value.trim());
      if (!phoneVal || phoneVal.replace(/[^0-9]/g, '').length < 6) {
        select('#phone + .error').textContent = 'شماره تماس معتبر وارد کنید';
        valid = false;
      }

      if (!detailsEl.value.trim()) {
        select('#details + .error').textContent = 'توضیحات را بنویسید';
        valid = false;
      }

      if (!valid) return;

      status.textContent = 'در حال ارسال...';
      try {
        const payload = {
          fullName: nameEl.value.trim(),
          phone: phoneVal,
          details: detailsEl.value.trim(),
          _subject: 'سفارش جدید از سایت حاج اسمال',
          _captcha: 'false',
          _template: 'table',
        };

        const res = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!res.ok) throw new Error('HTTP ' + res.status);

        status.textContent = 'سفارش شما ارسال شد. در اولین ارسال، ممکن است نیاز به تایید ایمیل مقصد باشد.';
        form.reset();
      } catch (err) {
        status.textContent = 'ارسال ناموفق بود. لطفاً بعداً دوباره تلاش کنید.';
        console.error(err);
      }
    });
  }

  // Dynamic year
  const yearEl = select('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();