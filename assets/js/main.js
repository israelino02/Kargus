/* =========================================================================
   KARGUS EQUIPAMENTOS — main.js

   >>>>>  EDITE APENAS O BLOCO CONFIG ABAIXO PARA COLOCAR O SITE NO AR  <<<<<
   Os dados abaixo são PLACEHOLDERS. Troque pelos dados reais da Kargus.
   ========================================================================= */

const CONFIG = {
  // Número do WhatsApp no formato internacional, só dígitos: 55 + DDD + número
  whatsapp: '5562000000000',

  // Telefone exibido no site e usado no link "ligar"
  phoneDisplay: '(62) 0000-0000',
  phoneHref: '+556200000000',

  email: 'contato@kargusequipamentos.com.br',
  address: 'Goiânia — GO · atendimento em até 80 km',
};

/* ---------------------------------------------------------------------
   1. Aplica os dados de contato em todos os pontos do site
   --------------------------------------------------------------------- */
(function applyContact() {
  const waBase = 'https://wa.me/' + CONFIG.whatsapp;

  document.querySelectorAll('[data-wa]').forEach((el) => {
    const msg = el.getAttribute('data-wa') || '';
    el.setAttribute('href', waBase + '?text=' + encodeURIComponent(msg));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });

  document.querySelectorAll('[data-tel]').forEach((el) => {
    el.setAttribute('href', 'tel:' + CONFIG.phoneHref);
    if (!el.querySelector('[data-tel-label]') && el.tagName === 'A' && !el.children.length) {
      el.textContent = CONFIG.phoneDisplay;
    }
  });
  document.querySelectorAll('[data-tel-label]').forEach((el) => { el.textContent = CONFIG.phoneDisplay; });

  document.querySelectorAll('[data-mail]').forEach((el) => {
    el.setAttribute('href', 'mailto:' + CONFIG.email);
    el.textContent = CONFIG.email;
  });

  document.querySelectorAll('[data-address]').forEach((el) => { el.textContent = CONFIG.address; });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();

/* ---------------------------------------------------------------------
   2. Menu mobile
   --------------------------------------------------------------------- */
(function nav() {
  const burger = document.getElementById('burger');
  const navEl = document.getElementById('nav');
  if (!burger || !navEl) return;

  const close = () => {
    document.body.classList.remove('nav-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Abrir menu');
  };

  burger.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });

  navEl.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 1040) close(); });
})();

/* ---------------------------------------------------------------------
   3. Header com sombra ao rolar + link ativo por seção
   --------------------------------------------------------------------- */
(function header() {
  const el = document.getElementById('header');
  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      if (el) el.classList.toggle('is-stuck', window.scrollY > 12);

      const line = window.scrollY + 140;
      let current = null;
      sections.forEach((s) => { if (s.offsetTop <= line) current = s.id; });
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + current));

      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ---------------------------------------------------------------------
   4. Filtro de produtos
   --------------------------------------------------------------------- */
(function filters() {
  const chips = [...document.querySelectorAll('.chip[data-filter]')];
  const items = [...document.querySelectorAll('#products .product')];
  if (!chips.length || !items.length) return;

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const f = chip.dataset.filter;

      chips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });

      items.forEach((item) => {
        const cats = (item.dataset.cat || '').split(/\s+/);
        item.classList.toggle('is-hidden', f !== 'all' && !cats.includes(f));
      });
    });
  });
})();

/* ---------------------------------------------------------------------
   5. FAQ (acordeão com altura animada)
   --------------------------------------------------------------------- */
(function faq() {
  document.querySelectorAll('.faq__item').forEach((item) => {
    const btn = item.querySelector('.faq__q');
    const panel = item.querySelector('.faq__a');
    if (!btn || !panel) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // fecha os demais
      document.querySelectorAll('.faq__item.is-open').forEach((other) => {
        if (other === item) return;
        other.classList.remove('is-open');
        other.querySelector('.faq__a').style.height = '0px';
        other.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
      });

      if (isOpen) {
        panel.style.height = panel.scrollHeight + 'px';
        requestAnimationFrame(() => { panel.style.height = '0px'; });
        item.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        panel.style.height = panel.scrollHeight + 'px';
        panel.addEventListener('transitionend', function done(e) {
          if (e.propertyName !== 'height') return;
          if (item.classList.contains('is-open')) panel.style.height = 'auto';
          panel.removeEventListener('transitionend', done);
        });
      }
    });
  });

  // reajusta alturas 'auto' em resize
  window.addEventListener('resize', () => {
    document.querySelectorAll('.faq__item.is-open .faq__a').forEach((p) => { p.style.height = 'auto'; });
  });
})();

/* ---------------------------------------------------------------------
   6. Animação de entrada ao rolar
   --------------------------------------------------------------------- */
(function reveal() {
  const els = [...document.querySelectorAll('.reveal')];
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  els.forEach((el) => io.observe(el));
})();

/* ---------------------------------------------------------------------
   7. Botão flutuante do WhatsApp (aparece depois do primeiro scroll)
   --------------------------------------------------------------------- */
(function waFloat() {
  const btn = document.getElementById('waFloat');
  if (!btn) return;
  const toggle = () => btn.classList.toggle('is-visible', window.scrollY > 420);
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
})();
