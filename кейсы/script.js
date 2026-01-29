(function () {
  'use strict';

  const header = document.getElementById('header');
  const burger = document.querySelector('.burger');
  const navMobile = document.querySelector('.nav-mobile');
  const navLinks = document.querySelectorAll('.nav-mobile a, .nav a[href^="#"]');
  const daysLeftEl = document.getElementById('days-left');

  // ——— Счётчик дней до лета ———
  function updateDaysLeft() {
    if (!daysLeftEl) return;
    const now = new Date();
    const year = now.getFullYear();
    const summerStart = new Date(year, 5, 1); // 1 июня
    if (now >= summerStart) {
      const nextSummer = new Date(year + 1, 5, 1);
      const diff = Math.ceil((nextSummer - now) / (1000 * 60 * 60 * 24));
      daysLeftEl.textContent = diff;
    } else {
      const diff = Math.ceil((summerStart - now) / (1000 * 60 * 60 * 24));
      daysLeftEl.textContent = diff;
    }
  }
  updateDaysLeft();

  // ——— Sticky header ———
  if (header) {
    window.addEventListener('scroll', function () {
      const top = window.scrollY || document.documentElement.scrollTop;
      header.classList.toggle('is-scrolled', top > 50);
    }, { passive: true });
  }

  // ——— Мобильное меню ———
  if (burger && navMobile) {
    burger.addEventListener('click', function () {
      burger.classList.toggle('is-open');
      navMobile.classList.toggle('is-open');
      document.body.style.overflow = navMobile.classList.contains('is-open') ? 'hidden' : '';
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (navMobile.classList.contains('is-open')) {
          burger.classList.remove('is-open');
          navMobile.classList.remove('is-open');
          document.body.style.overflow = '';
        }
      });
    });
  }

  // ——— Плавная прокрутка по якорям ———
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ——— Табы каталога ———
  const catalogTabs = document.querySelectorAll('.catalog__tab');
  const catalogPanels = document.querySelectorAll('.catalog__panel');
  catalogTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const tabId = this.getAttribute('data-tab');
      catalogTabs.forEach(function (t) { t.classList.remove('is-active'); });
      catalogPanels.forEach(function (p) {
        p.classList.toggle('is-active', p.getAttribute('data-panel') === tabId);
      });
      this.classList.add('is-active');
    });
  });

  // ——— FAQ аккордеон ———
  const faqItems = document.querySelectorAll('.faq__item');
  faqItems.forEach(function (item) {
    const btn = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');
    if (!btn || !answer) return;
    btn.addEventListener('click', function () {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach(function (i) {
        i.classList.remove('is-open');
        const a = i.querySelector('.faq__answer');
        if (a) a.style.maxHeight = '';
        i.querySelector('.faq__question')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // ——— Фильтр «Наши работы» ———
  const worksFilterBtns = document.querySelectorAll('.works__filter-btn');
  const workCards = document.querySelectorAll('.work-card');
  worksFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = this.getAttribute('data-filter');
      worksFilterBtns.forEach(function (b) { b.classList.remove('is-active'); });
      this.classList.add('is-active');
      workCards.forEach(function (card) {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // ——— Попапы ———
  const popups = document.querySelectorAll('.popup');
  function openPopup(id) {
    const popup = document.getElementById(id);
    if (popup) {
      popup.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
    }
  }
  function closePopup(popup) {
    if (popup) {
      popup.setAttribute('hidden', '');
      document.body.style.overflow = '';
    }
  }
  function closeAllPopups() {
    popups.forEach(function (p) { closePopup(p); });
  }

  popups.forEach(function (popup) {
    const backdrop = popup.querySelector('.popup__backdrop');
    const closeBtn = popup.querySelector('.popup__close');
    if (backdrop) backdrop.addEventListener('click', function () { closePopup(popup); });
    if (closeBtn) closeBtn.addEventListener('click', function () { closePopup(popup); });
  });

  document.querySelectorAll('[data-popup]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (el.tagName === 'A') e.preventDefault();
      const id = 'popup-' + el.getAttribute('data-popup');
      openPopup(id);
    });
  });

  // Exit-intent (при уходе курсора вверх за пределы окна)
  let exitIntentShown = false;
  document.addEventListener('mouseout', function (e) {
    if (exitIntentShown) return;
    if (e.clientY < 10 && e.relatedTarget == null) {
      exitIntentShown = true;
      openPopup('popup-exit');
    }
  });

  // Popup через 30 секунд
  let consultShown = false;
  setTimeout(function () {
    if (consultShown) return;
    consultShown = true;
    openPopup('popup-consult');
  }, 30000);

  // ——— Маска телефона (все input[type="tel"] и name="phone") ———
  function initPhoneMask(input) {
    if (!input) return;
    input.addEventListener('input', function () {
      let v = this.value.replace(/\D/g, '');
      if (v.length > 0 && (v[0] === '8' || v[0] === '7')) v = v.slice(1);
      let formatted = '+7';
      if (v.length > 0) formatted += ' ' + v.slice(0, 3);
      if (v.length > 3) formatted += ' ' + v.slice(3, 6);
      if (v.length > 6) formatted += '-' + v.slice(6, 8);
      if (v.length > 8) formatted += '-' + v.slice(8, 10);
      this.value = formatted;
    });
  }
  document.querySelectorAll('input[type="tel"], input[name="phone"]').forEach(initPhoneMask);

  // ——— Отправка форм ———
  function handleSubmit(e, formName) {
    e.preventDefault();
    // Здесь: отправка на сервер / CRM
    alert('Спасибо! Мы свяжемся с вами в течение 10 минут.');
    e.target.reset();
    closeAllPopups();
  }

  document.querySelectorAll('form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      handleSubmit(e, (form.getAttribute('data-form') || form.classList[0] || 'main'));
    });
  });
})();
