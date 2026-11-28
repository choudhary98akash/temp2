/* Dogesh Shelter — progressive enhancements */
(() => {
  'use strict';

  const $ = (sel, scope = document) => scope.querySelector(sel);
  const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Toast ---------- */
  const toast = $('#toast');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
  }

  /* ---------- Modals ---------- */
  const confirmModal = $('#confirmModal');
  const confirmTitle = $('#confirmTitle');
  const confirmText = $('#confirmText');
  function openConfirm(title, text) {
    if (!confirmModal) return;
    confirmTitle.textContent = title;
    confirmText.textContent = text;
    if (!confirmModal.open) confirmModal.showModal();
  }
  $$('[data-close]').forEach((btn) => btn.addEventListener('click', () => btn.closest('dialog')?.close()));
  $$('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  /* ---------- Reading progress rail ---------- */
  const progressRail = document.createElement('div');
  progressRail.className = 'reading-progress';
  progressRail.setAttribute('aria-hidden', 'true');
  document.body.prepend(progressRail);
  let progressQueued = false;
  function paintProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
    progressRail.style.setProperty('--progress', value.toFixed(4));
    progressQueued = false;
  }
  function queueProgress() {
    if (progressQueued) return;
    progressQueued = true;
    requestAnimationFrame(paintProgress);
  }
  paintProgress();
  window.addEventListener('resize', queueProgress, { passive: true });

  /* ---------- Header, mobile nav, back-to-top ---------- */
  const header = $('#siteHeader');
  const nav = $('#primaryNav');
  const navToggle = $('#navToggle');
  const toTop = $('#toTop');

  function closeNav() {
    nav?.classList.remove('is-open');
    document.body.classList.remove('nav-open');
    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.setAttribute('aria-label', 'Open menu');
  }
  navToggle?.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  const navItems = $$('.nav__item');
  function closeMenus(except) {
    navItems.forEach((item) => {
      if (item === except) return;
      item.classList.remove('is-open');
      item.querySelector('.nav__more-btn')?.setAttribute('aria-expanded', 'false');
    });
  }
  navItems.forEach((item) => {
    const button = item.querySelector('.nav__more-btn');
    button?.addEventListener('click', (event) => {
      event.stopPropagation();
      const open = !item.classList.contains('is-open');
      closeMenus(item);
      item.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
    });
  });
  $$('#primaryNav a').forEach((link) => link.addEventListener('click', () => {
    closeNav();
    closeMenus();
  }));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { closeNav(); closeMenus(); }
  });
  document.addEventListener('click', (event) => {
    if (nav?.classList.contains('is-open') && !nav.contains(event.target) && !navToggle?.contains(event.target)) closeNav();
    if (!navItems.some((item) => item.contains(event.target))) closeMenus();
  });

  function onScroll() {
    header?.classList.toggle('is-scrolled', window.scrollY > 10);
    toTop?.classList.toggle('is-visible', window.scrollY > 600);
    queueProgress();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* ---------- Scroll reveals ---------- */
  const revealItems = $$('.reveal');
  // Give siblings a gentle cascade; explicit --delay values (the hero) win.
  revealItems.forEach((item) => {
    if (item.style.getPropertyValue('--delay') || !item.parentElement) return;
    const siblings = Array.from(item.parentElement.children).filter((el) => el.classList.contains('reveal'));
    if (siblings.length < 2) return;
    const index = siblings.indexOf(item);
    if (index > 0) item.style.setProperty('--delay', `${Math.min(index, 5) * 70}ms`);
  });
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('in-view'));
  }

  /* ---------- Heading ink sweep ---------- */
  const inkTargets = $$('.section-title, .page-hero h1');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const inkObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inked');
          inkObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    inkTargets.forEach((el) => inkObserver.observe(el));
  } else {
    inkTargets.forEach((el) => el.classList.add('is-inked'));
  }

  /* ---------- Animated counters ---------- */
  const counters = $$('.counter');
  const formatNumber = (value) => new Intl.NumberFormat('en-IN').format(Math.round(value));
  function runCounter(el) {
    const target = Number(el.dataset.target || 0);
    if (reduceMotion) { el.textContent = formatNumber(target); el.classList.add('is-done'); return; }
    const duration = 1500;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = formatNumber(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
      else el.classList.add('is-done');
    };
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { runCounter(entry.target); counterObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- FAQ / facts: one open at a time ---------- */
  $$('.faq__list, .learn__list').forEach((group) => {
    $$('details', group).forEach((item) => {
      item.addEventListener('toggle', () => {
        if (!item.open) return;
        $$('details', group).forEach((other) => { if (other !== item) other.open = false; });
      });
    });
  });

  /* ---------- Adoption filters ---------- */
  const chips = $$('.chip');
  const petCards = $$('.pet-card');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      chips.forEach((other) => {
        const active = other === chip;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      petCards.forEach((card) => card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.type !== filter));
    });
  });

  /* ---------- Pet details modal ---------- */
  const petModal = $('#petModal');
  $$('.pet-card__btn').forEach((button) => {
    button.addEventListener('click', () => {
      const card = button.closest('.pet-card');
      let pet;
      try { pet = JSON.parse(card.dataset.pet); } catch { return; }
      $('#petModalImage').src = pet.image;
      $('#petModalImage').alt = `${pet.name}, a ${pet.type.toLowerCase()} available for adoption`;
      $('#petModalTitle').textContent = pet.name;
      $('#petModalTag').textContent = pet.tag;
      $('#petModalMeta').textContent = `${pet.type} · ${pet.age} · ${pet.gender} · ${pet.size}`;
      $('#petModalTraits').innerHTML = pet.traits.map((trait) => `<span>${trait}</span>`).join('');
      $('#petModalStory').textContent = pet.story;
      if (!petModal.open) petModal.showModal();
    });
  });
  $('#petInterest')?.addEventListener('click', () => {
    petModal.close();
    showToast('Great choice! Tell us a little about yourself below.');
  });
  $$('.pet-card__heart').forEach((button) => {
    button.addEventListener('click', () => {
      const saved = button.classList.toggle('is-saved');
      const name = button.closest('.pet-card').querySelector('h3').textContent;
      showToast(saved ? `${name} saved to favourites` : `${name} removed from favourites`);
    });
  });

  /* ---------- Donation form ---------- */
  const amountButtons = $$('.amount');
  const customAmount = $('#customAmount');
  const frequencyButtons = $$('.toggle__btn');
  const impactText = $('#impactText');
  let frequency = 'once';
  let selectedAmount = 1000;

  const impactMessages = {
    500: 'This gift pays for a week of food and basic medicines for a rescued dog.',
    1000: 'This gift covers three days of food, medicine and aftercare for a rescued dog.',
    2500: 'This gift supports a sterilisation surgery and recovery care for one street dog.',
    5000: 'This gift funds a complete rescue kit, transport and emergency treatment.'
  };
  function updateImpact() {
    const value = Number(customAmount.value) || selectedAmount;
    const prefix = frequency === 'monthly' ? 'Every month, ' : '';
    impactText.textContent = prefix + (impactMessages[value] || `This gift supports meals, medicine and aftercare for animals in our care.`);
  }
  function selectAmount(button) {
    selectedAmount = Number(button.dataset.amount);
    amountButtons.forEach((other) => {
      const active = other === button;
      other.classList.toggle('is-active', active);
      other.setAttribute('aria-pressed', String(active));
    });
    customAmount.value = '';
    updateImpact();
  }
  amountButtons.forEach((button) => button.addEventListener('click', () => selectAmount(button)));
  customAmount?.addEventListener('input', () => {
    amountButtons.forEach((button) => { button.classList.remove('is-active'); button.setAttribute('aria-pressed', 'false'); });
    updateImpact();
  });
  frequencyButtons.forEach((button) => {
    button.addEventListener('click', () => {
      frequency = button.dataset.frequency;
      frequencyButtons.forEach((other) => {
        const active = other === button;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      updateImpact();
    });
  });

  function validateField(input) {
    const wrapper = input.closest('.field, .check');
    let valid = true;
    if (input.type === 'checkbox') valid = input.checked;
    else if (input.type === 'email') valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    else valid = input.value.trim().length > 0 && (!input.pattern || new RegExp(`^${input.pattern}$`).test(input.value.trim()));
    wrapper?.classList.toggle('is-invalid', !valid);
    return valid;
  }
  $$('input, select, textarea').forEach((field) => {
    field.addEventListener('input', () => field.closest('.field, .check')?.classList.remove('is-invalid'));
    field.addEventListener('change', () => field.closest('.field, .check')?.classList.remove('is-invalid'));
  });

  $('#donateForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = [$('#donorName'), $('#donorEmail')];
    const results = fields.map(validateField);
    if (!results.every(Boolean)) { showToast('Please check the highlighted fields.'); return; }
    const value = Number(customAmount.value) || selectedAmount;
    if (!value || value < 100) { customAmount.closest('.custom-amount')?.classList.add('is-invalid'); showToast('Please enter an amount of at least ₹100.'); return; }
    openConfirm('Thank you for caring!', `Your ${frequency === 'monthly' ? 'monthly ' : ''}₹${new Intl.NumberFormat('en-IN').format(value)} pledge is noted. Connect a payment provider to accept gifts.`);
  });
  customAmount?.addEventListener('input', () => customAmount.closest('.custom-amount')?.classList.remove('is-invalid'));

  /* ---------- Rescue report form ---------- */
  const reportForm = $('#reportForm');
  reportForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = $$('input[required], select[required]', reportForm);
    const results = fields.map(validateField);
    if (!results.every(Boolean)) { showToast('Please complete the highlighted fields.'); return; }
    openConfirm('Report received', 'Our rescue coordinator will call you shortly. If the animal is in immediate danger, please call the helpline now.');
    reportForm.reset();
    $$('.is-invalid', reportForm).forEach((el) => el.classList.remove('is-invalid'));
  });

  /* ---------- Newsletter ---------- */
  $('#newsletterForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = $('#newsletterEmail');
    const message = $('#newsletterMsg');
    if (!validateField(input)) { message.textContent = 'Please enter a valid email address.'; return; }
    message.textContent = 'You’re on the list. Woof-tastic!';
    input.value = '';
    input.closest('.field')?.classList.remove('is-invalid');
  });

  /* ---------- Rescue report / volunteer / contact forms ---------- */
  const simpleForms = [
    ['#volunteerForm', 'Thanks for stepping forward', 'Our volunteer coordinator will email you with the next orientation session.'],
    ['#contactForm', 'Message received', 'Thanks for writing. A real person will reply within one working day.'],
  ];
  simpleForms.forEach(([selector, title, text]) => {
    const form = $(selector);
    form?.addEventListener('submit', (event) => {
      event.preventDefault();
      const fields = $$('input[required], select[required], textarea[required]', form);
      const results = fields.map(validateField);
      if (!results.every(Boolean)) { showToast('Please complete the highlighted fields.'); return; }
      openConfirm(title, text);
      form.reset();
      $$('.is-invalid', form).forEach((el) => el.classList.remove('is-invalid'));
    });
  });

  /* ---------- FAQ search ---------- */
  const faqSearch = $('#faqSearch');
  if (faqSearch) {
    faqSearch.addEventListener('input', () => {
      const query = faqSearch.value.trim().toLowerCase();
      let visible = 0;
      $$('.faq__item').forEach((item) => {
        const match = item.textContent.toLowerCase().includes(query);
        item.classList.toggle('is-hidden', !match);
        if (match) visible += 1;
      });
      $('#faqNoResults')?.classList.toggle('is-visible', visible === 0);
    });
  }

  /* ---------- Story category filter ---------- */
  const storyChips = $$('.story-chip');
  const storyCards = $$('.story-card');
  storyChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.storyFilter;
      storyChips.forEach((other) => {
        const active = other === chip;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      storyCards.forEach((card) => card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter));
    });
  });

  /* ---------- Table-of-contents active state ---------- */
  const tocLinks = $$('.toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const tocObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        tocLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-15% 0px -70% 0px' });
    tocLinks.forEach((link) => {
      const target = $(link.getAttribute('href'));
      if (target) tocObserver.observe(target);
    });
  }

  /* ---------- Footer year ---------- */
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
