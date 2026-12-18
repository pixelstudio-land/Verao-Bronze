(() => {
  'use strict';

  /**
   * =========================================================================
   * CONFIGURAÇÃO OFICIAL — VERÃO BRONZE (MILLY MELO)
   * Antes de publicar, valide e preencha o número oficial abaixo com a Milly.
   * Exemplo em formato internacional: '5584999999999' (DDI + DDD + número).
   * Enquanto estiver vazio (''), clicar em qualquer botão abre a prévia
   * inteligente com a mensagem pronta para copiar ou enviar manualmente.
   * =========================================================================
   */
  const STUDIO_CONFIG = {
    brandName: 'Verão Bronze',
    specialist: 'Milly Melo',
    whatsappNumber: '5511913393797', // (11) 91339-3797 — substituir pelo oficial da Milly Melo após confirmação
    instagramUrl: 'https://www.instagram.com/veraobronzem/',
    addressFull: 'Rua Doutor Mário Santiago, 533 — Rocas, Natal/RN',
    defaultUtm: {
      source: 'lp_verao_bronze',
      medium: 'site',
      campaign: 'agendamento_natal'
    }
  };

  const GALLERY_ITEMS = [
    {
      src: 'assets/img/bronze-02-glow-solar.webp',
      alt: 'Resultado de bronzeamento natural ao sol com gotículas na pele e marquinha dourada bem definida pela Verão Bronze em Natal',
      cat: 'Bronzeamento na fita',
      title: 'Glow solar e traço nítido',
      desc: 'Pele iluminada ao sol com gotículas e marquinha dourada definida — resultado real da Verão Bronze nas Rocas.',
      waTopic: 'glow solar e marquinha definida'
    },
    {
      src: 'assets/img/bronze-03-brilho.webp',
      alt: 'Detalhe de bronzeamento com brilho luminoso na pele e marquinha fina bem marcada em atendimento Verão Bronze',
      cat: 'Pele iluminada',
      title: 'Brilho e uniformidade',
      desc: 'Acabamento uniforme com linha fina alinhada e brilho natural da pele.',
      waTopic: 'bronzeamento com brilho uniforme e linha fina'
    },
    {
      src: 'assets/img/bronze-01-definicao.webp',
      alt: 'Close-up de marquinha de fita com recorte preciso e contraste nítido feito pela Verão Bronze em Natal/RN',
      cat: 'Fita sob medida',
      title: 'Definição de precisão',
      desc: 'Aplicação cuidadosa da fita para um recorte firme, simétrico e sem falhas.',
      waTopic: 'marquinha de fita bem definida'
    },
    {
      src: 'assets/img/bronze-04-fita.webp',
      alt: 'Macro da pele bronzeada destacando a nitidez da marquinha natural realizada nas Rocas em Natal/RN',
      cat: 'Acabamento real',
      title: 'Nitidez de perto',
      desc: 'Registro sem edição pesada destacando a textura autêntica da pele e a definição do traço.',
      waTopic: 'bronzeamento na fita'
    },
    {
      src: 'assets/img/hero-milly.webp',
      alt: 'Milly Melo, fundadora da Verão Bronze, em luz dourada segurando tesoura e fita de bronzeamento em Natal/RN',
      cat: 'Especialista · Natal/RN',
      title: 'Milly Melo — Verão Bronze',
      desc: 'Atendimento direto para mulheres e homens em bronzeamento na fita e depilação na Rua Dr. Mário Santiago, 533 — Rocas.',
      waTopic: 'um horário com a Milly Melo'
    }
  ];

  const bookingState = {
    service: 'Bronzeamento',
    audience: 'Feminino'
  };

  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHoverPointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // =========================================================================
  // MODO EDITORIAL: DIA <-> GOLDEN HOUR
  // =========================================================================
  function initThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    const label = document.getElementById('theme-toggle-label');
    const metaTheme = document.getElementById('theme-color-meta');
    if (!toggle) return;

    const applyTheme = (theme, persist = false) => {
      const next = theme === 'sunset' ? 'sunset' : 'day';
      document.documentElement.setAttribute('data-theme', next);
      toggle.setAttribute('aria-pressed', String(next === 'sunset'));
      if (label) label.textContent = next === 'sunset' ? 'Luz do Dia' : 'Golden Hour';
      if (metaTheme) metaTheme.setAttribute('content', next === 'sunset' ? '#120E0B' : '#EA580C');
      if (persist) {
        try { localStorage.setItem('vb_theme', next); } catch (_) {}
      }
    };

    applyTheme(document.documentElement.getAttribute('data-theme') || 'day', false);

    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'sunset' ? 'sunset' : 'day';
      applyTheme(current === 'sunset' ? 'day' : 'sunset', true);
    });
  }

  // =========================================================================
  // CAPTURA & PERSISTÊNCIA DE UTMs
  // =========================================================================
  function captureUtms() {
    const params = new URLSearchParams(window.location.search);
    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
    const captured = {};

    keys.forEach((k) => {
      const val = params.get(k);
      if (val) captured[k] = val.trim().slice(0, 80);
    });

    if (Object.keys(captured).length > 0) {
      try { sessionStorage.setItem('vb_utms', JSON.stringify(captured)); } catch (_) {}
      return captured;
    }

    try {
      const stored = sessionStorage.getItem('vb_utms');
      if (stored) return JSON.parse(stored);
    } catch (_) {}

    return {
      utm_source: STUDIO_CONFIG.defaultUtm.source,
      utm_medium: STUDIO_CONFIG.defaultUtm.medium,
      utm_campaign: STUDIO_CONFIG.defaultUtm.campaign
    };
  }

  const UTMS = captureUtms();

  function formatAudienceLabel(audience) {
    return audience === 'Masculino' ? 'atendimento masculino' : 'atendimento feminino';
  }

  function buildBookingMessage(mode = 'default', customTopic = '') {
    const svc = bookingState.service;
    const aud = formatAudienceLabel(bookingState.audience);
    const sourceTag = UTMS.utm_source && UTMS.utm_source !== STUDIO_CONFIG.defaultUtm.source
      ? ` (vim pelo ${UTMS.utm_source})`
      : '';

    if (mode === 'prices') {
      return `Olá ${STUDIO_CONFIG.specialist}! Gostaria de consultar os valores e pacotes vigentes de ${svc.toLowerCase()} (${aud})${sourceTag}.`;
    }
    if (mode === 'hours') {
      return `Olá ${STUDIO_CONFIG.specialist}! Quais horários estão disponíveis e quais as orientações de preparo antes da sessão de ${svc.toLowerCase()} (${aud})?${sourceTag}`;
    }
    if (mode === 'services') {
      return `Olá ${STUDIO_CONFIG.specialist}! Quero saber mais sobre os pacotes de bronzeamento e depilação na Verão Bronze (${aud})${sourceTag}.`;
    }
    if (mode === 'lightbox' && customTopic) {
      return `Olá ${STUDIO_CONFIG.specialist}! Vi na página da Verão Bronze o resultado de ${customTopic} e quero agendar um horário (${aud})${sourceTag}.`;
    }
    return `Olá ${STUDIO_CONFIG.specialist}! Vim pela página da Verão Bronze e quero agendar um horário para ${svc.toLowerCase()} (${aud})${sourceTag}.`;
  }

  function buildWhatsAppUrl(text, ctaSource = 'lp') {
    const cleanNumber = STUDIO_CONFIG.whatsappNumber.replace(/\D/g, '');
    const params = new URLSearchParams();
    params.set('text', text);
    if (UTMS.utm_source) params.set('utm_source', UTMS.utm_source);
    if (UTMS.utm_medium) params.set('utm_medium', UTMS.utm_medium);
    if (UTMS.utm_campaign) params.set('utm_campaign', UTMS.utm_campaign);
    if (ctaSource) params.set('utm_content', ctaSource);

    return cleanNumber
      ? `https://wa.me/${cleanNumber}?${params.toString()}`
      : `https://wa.me/?${params.toString()}`;
  }

  function trackConversionEvent(source, eventName = 'Lead', message = '') {
    const payload = {
      event: 'whatsapp_lead',
      conversion_type: eventName,
      cta_source: source,
      service_selected: bookingState.service,
      audience_selected: bookingState.audience,
      specialist: STUDIO_CONFIG.specialist,
      brand: STUDIO_CONFIG.brandName,
      theme_mode: document.documentElement.getAttribute('data-theme') || 'day',
      ...UTMS,
      message_preview: message.slice(0, 120)
    };

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);

    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', { content_name: source, content_category: bookingState.service });
      window.fbq('track', 'Contact', { content_name: source });
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        event_category: 'WhatsApp',
        event_label: `${source}:${bookingState.service}:${bookingState.audience}`,
        ...UTMS
      });
    }
    document.dispatchEvent(new CustomEvent('veraobronze:whatsapp_click', { detail: payload }));
  }

  // Toast
  let toastTimer = null;
  function showToast(text) {
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toast-text');
    if (!toast || !toastText) return;
    toastText.textContent = text;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toast.hidden = true; }, 2800);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(successMsg);
    } catch (_) {
      showToast('Selecione e copie o texto manualmente.');
    }
  }

  // Sincronização do seletor entre Hero e Fechamento
  function syncBookingUI() {
    const pill = document.getElementById('config-summary-pill');
    const preview = document.getElementById('message-preview-text');
    const defaultMsg = buildBookingMessage('default');

    if (pill) pill.textContent = `${bookingState.service} · ${bookingState.audience}`;
    if (preview) preview.textContent = `“${defaultMsg}”`;

    document.querySelectorAll('[data-pref-service]').forEach((btn) => {
      const active = btn.getAttribute('data-pref-service') === bookingState.service;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('[data-pref-audience]').forEach((btn) => {
      const active = btn.getAttribute('data-pref-audience') === bookingState.audience;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-wa-cta]').forEach((link) => {
      const source = link.getAttribute('data-wa-cta') || 'lp';
      if (source === 'lightbox') return;
      const mode = link.getAttribute('data-wa-mode') || 'default';
      const msg = buildBookingMessage(mode);
      link.setAttribute('href', buildWhatsAppUrl(msg, source));
      link.dataset.waMessage = msg;
    });
  }

  function initPreferenceChips() {
    document.querySelectorAll('[data-pref-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bookingState.service = btn.getAttribute('data-pref-service') || 'Bronzeamento';
        syncBookingUI();
      });
    });
    document.querySelectorAll('[data-pref-audience]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bookingState.audience = btn.getAttribute('data-pref-audience') || 'Feminino';
        syncBookingUI();
      });
    });
  }

  // Modal de prévia inteligente (ativo apenas enquanto whatsappNumber estiver vazio)
  let lastWaTrigger = null;
  function openWaPreviewModal(message, source, triggerEl) {
    const modal = document.getElementById('wa-preview-modal');
    const msgEl = document.getElementById('wa-modal-message');
    const openBtn = document.getElementById('wa-modal-open');
    const copyBtn = document.getElementById('wa-modal-copy');
    if (!modal || !msgEl || !openBtn || !copyBtn) return;

    lastWaTrigger = triggerEl || null;
    msgEl.textContent = message;
    openBtn.setAttribute('href', buildWhatsAppUrl(message, source));
    copyBtn.onclick = () => copyText(message, 'Mensagem copiada!');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('.wa-modal__close');
    if (closeBtn) closeBtn.focus();
  }

  function closeWaPreviewModal() {
    const modal = document.getElementById('wa-preview-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || lightbox.hidden) document.body.style.overflow = '';
    if (lastWaTrigger) lastWaTrigger.focus();
  }

  function initWaTracking() {
    document.querySelectorAll('[data-wa-cta]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const source = link.getAttribute('data-wa-cta') || 'unknown';
        const message = link.dataset.waMessage || buildBookingMessage(link.getAttribute('data-wa-mode') || 'default');
        trackConversionEvent(source, link.getAttribute('data-track-event') || 'Lead', message);

        if (!STUDIO_CONFIG.whatsappNumber.replace(/\D/g, '')) {
          e.preventDefault();
          openWaPreviewModal(message, source, link);
        }
      });
    });
    document.querySelectorAll('[data-wa-modal-close]').forEach((el) => {
      el.addEventListener('click', closeWaPreviewModal);
    });
  }

  function initCopyAddress() {
    const btn = document.getElementById('copy-address-btn');
    if (!btn) return;
    btn.addEventListener('click', () => copyText(STUDIO_CONFIG.addressFull, 'Endereço copiado!'));
  }

  // =========================================================================
  // INTERAÇÕES ASSINATURA: BRILHO MAGNÉTICO, TILT 3D & LUPA ÓPTICA 2.2×
  // =========================================================================
  function initMagneticButtons() {
    if (!canHoverPointer() || prefersReducedMotion()) return;
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty('--mx', `${e.clientX - r.left}px`);
        btn.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  function initHeroTilt() {
    const comp = document.getElementById('hero-composition');
    const frame = document.getElementById('hero-frame');
    if (!comp || !frame || !canHoverPointer() || prefersReducedMotion()) return;

    comp.addEventListener('pointermove', (e) => {
      if (window.innerWidth < 980) return;
      const r = frame.getBoundingClientRect();
      const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      const rx = Math.max(-2.6, Math.min(2.6, -ny * 2.4));
      const ry = Math.max(-2.6, Math.min(2.6, nx * 2.4));
      frame.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });

    comp.addEventListener('pointerleave', () => {
      frame.style.transform = '';
    });
  }

  // Lupa circular 2.2× fiel ao recorte real (object-fit: cover) no Card 01
  function initOpticalLoupe() {
    const card = document.getElementById('loupe-card');
    const lens = document.getElementById('loupe-lens');
    const trigger = card ? card.querySelector('.work-card__trigger') : null;
    const img = card ? card.querySelector('.work-card__img') : null;
    if (!card || !lens || !trigger || !img || !canHoverPointer()) return;

    const ZOOM = 2.2;

    trigger.addEventListener('pointermove', (e) => {
      const rect = trigger.getBoundingClientRect();
      const natW = img.naturalWidth || 800;
      const natH = img.naturalHeight || 1000;
      const boxRatio = rect.width / rect.height;
      const imgRatio = natW / natH;

      let renderW, renderH, offsetX, offsetY;
      if (imgRatio > boxRatio) {
        renderH = rect.height;
        renderW = renderH * imgRatio;
        offsetX = (rect.width - renderW) / 2;
        offsetY = 0;
      } else {
        renderW = rect.width;
        renderH = renderW / imgRatio;
        offsetX = 0;
        offsetY = (rect.height - renderH) / 2;
      }

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const lensSize = lens.offsetWidth || 164;
      const bgW = renderW * ZOOM;
      const bgH = renderH * ZOOM;
      const bgX = -((x - offsetX) * ZOOM - lensSize / 2);
      const bgY = -((y - offsetY) * ZOOM - lensSize / 2);

      lens.style.left = `${x}px`;
      lens.style.top = `${y}px`;
      lens.style.backgroundSize = `${bgW}px ${bgH}px`;
      lens.style.backgroundPosition = `${bgX}px ${bgY}px`;
      lens.classList.add('is-active');
    });

    trigger.addEventListener('pointerleave', () => {
      lens.classList.remove('is-active');
    });
  }

  // Barra de progresso + paralaxe sutil na placa traseira
  function initScrollEffects() {
    const bar = document.getElementById('scroll-progress-bar');
    const backplate = document.querySelector('.hero-backplate');
    let ticking = false;

    const update = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

      if (bar) {
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / maxScroll)).toFixed(4)})`;
      }
      if (backplate && !prefersReducedMotion() && window.innerWidth >= 980) {
        const shift = Math.min(24, Math.max(-10, scrollY * 0.05));
        backplate.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      } else if (backplate) {
        backplate.style.transform = '';
      }
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  function initScrollReveal() {
    const items = Array.from(document.querySelectorAll('.reveal-item'));
    if (!items.length || !('IntersectionObserver' in window) || prefersReducedMotion()) return;

    items.forEach((el) => el.classList.add('is-pending'));
    const observer = new IntersectionObserver((entries) => {
      let idx = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.style.transitionDelay = `${Math.min(idx * 55, 220)}ms`;
        el.classList.remove('is-pending');
        observer.unobserve(el);
        idx += 1;
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    items.forEach((el) => observer.observe(el));
  }

  function initFloatingButton() {
    const floatBtn = document.getElementById('floating-whatsapp');
    const hero = document.getElementById('hero');
    const closing = document.getElementById('encerramento');
    if (!floatBtn || !hero || !closing || !('IntersectionObserver' in window)) return;

    let heroVisible = true;
    let closingVisible = false;
    const sync = () => floatBtn.classList.toggle('is-visible', !heroVisible && !closingVisible);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === hero) heroVisible = entry.isIntersecting;
        if (entry.target === closing) closingVisible = entry.isIntersecting;
      });
      sync();
    }, { threshold: 0.14 });
    observer.observe(hero);
    observer.observe(closing);
  }

  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbWrap = document.getElementById('lightbox-img-wrap');
    const lbCat = document.getElementById('lightbox-cat');
    const lbTitle = document.getElementById('lightbox-title');
    const lbDesc = document.getElementById('lightbox-desc');
    const lbCounter = document.getElementById('lightbox-counter');
    const lbWa = document.getElementById('lightbox-wa');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const zoomBtn = document.getElementById('lightbox-zoom-btn');

    if (!lightbox || !lbImg || !lbWrap || !lbCat || !lbTitle || !lbDesc || !lbCounter || !lbWa) return;

    let currentIndex = 0;
    let lastTrigger = null;
    let zoomed = false;
    let touchStartX = 0;

    function setZoom(state, clientX = null, clientY = null) {
      zoomed = state;
      lbWrap.classList.toggle('is-zoomed', zoomed);
      if (zoomBtn) zoomBtn.setAttribute('aria-pressed', String(zoomed));
      if (!zoomed) {
        lbImg.style.transformOrigin = 'center center';
        lbImg.style.transform = 'scale(1)';
        return;
      }
      if (clientX !== null && clientY !== null) {
        const rect = lbImg.getBoundingClientRect();
        const xPct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
        const yPct = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
        lbImg.style.transformOrigin = `${xPct}% ${yPct}%`;
      }
      lbImg.style.transform = 'scale(1.85)';
    }

    function renderSlide(index) {
      currentIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      const item = GALLERY_ITEMS[currentIndex];
      setZoom(false);
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      lbCat.textContent = item.cat;
      lbTitle.textContent = item.title;
      lbDesc.textContent = item.desc;
      lbCounter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(GALLERY_ITEMS.length).padStart(2, '0')}`;
      const msg = buildBookingMessage('lightbox', item.waTopic);
      lbWa.dataset.waMessage = msg;
      lbWa.setAttribute('href', buildWhatsAppUrl(msg, `lightbox_${currentIndex + 1}`));
    }

    function openLightbox(index, trigger) {
      lastTrigger = trigger || null;
      renderSlide(index);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      const closeBtn = lightbox.querySelector('.lightbox__close');
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      if (lightbox.hidden) return;
      setZoom(false);
      lightbox.hidden = true;
      lbImg.src = '';
      document.body.style.overflow = '';
      if (lastTrigger) lastTrigger.focus();
    }

    document.querySelectorAll('[data-lightbox-index]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        openLightbox(parseInt(trigger.getAttribute('data-lightbox-index') || '0', 10), trigger);
      });
    });
    lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => el.addEventListener('click', closeLightbox));
    if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));
    if (zoomBtn) zoomBtn.addEventListener('click', () => setZoom(!zoomed));

    lbWrap.addEventListener('click', (e) => {
      if (e.target === lbImg || e.target === lbWrap) setZoom(!zoomed, e.clientX, e.clientY);
    });
    lbWrap.addEventListener('mousemove', (e) => {
      if (!zoomed) return;
      const rect = lbWrap.getBoundingClientRect();
      const xPct = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
      const yPct = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
      lbImg.style.transformOrigin = `${xPct}% ${yPct}%`;
    });

    lbWrap.addEventListener('touchstart', (e) => {
      if (zoomed || !e.changedTouches.length) return;
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    lbWrap.addEventListener('touchend', (e) => {
      if (zoomed || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 48) renderSlide(dx > 0 ? currentIndex - 1 : currentIndex + 1);
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      const waModal = document.getElementById('wa-preview-modal');
      if (e.key === 'Escape') {
        if (waModal && !waModal.hidden) closeWaPreviewModal();
        else if (!lightbox.hidden) closeLightbox();
      } else if (!lightbox.hidden) {
        if (e.key === 'ArrowLeft') renderSlide(currentIndex - 1);
        if (e.key === 'ArrowRight') renderSlide(currentIndex + 1);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    syncBookingUI();
    initPreferenceChips();
    initWaTracking();
    initCopyAddress();
    initMagneticButtons();
    initHeroTilt();
    initOpticalLoupe();
    initScrollEffects();
    initScrollReveal();
    initFloatingButton();
    initLightbox();
  });
})();
