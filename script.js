/* ================================================================
   朱文硕 · Portfolio  |  Interactions
   所有动效仅使用 transform / opacity，兼容 prefers-reduced-motion
   ================================================================ */
(function () {
  'use strict';
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- 通用：Toast ---------------- */
  const toast = $('#toast');
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-show'), 2200);
  }

  /* ---------------- 弹层基础：滚动锁定 + 焦点管理 ---------------- */
  let openModalEl = null;
  let lastFocused = null;
  function lockScroll(lock) { document.body.style.overflow = lock ? 'hidden' : ''; }
  function showModal(el, focusTarget) {
    lastFocused = document.activeElement;
    el.hidden = false;
    lockScroll(true);
    openModalEl = el;
    (focusTarget || $('.modal__close', el) || el).focus?.();
  }
  function hideModal(el) {
    el.hidden = true;
    lockScroll(false);
    openModalEl = null;
    lastFocused?.focus?.();
  }
  $$('.modal, .lightbox').forEach(el => {
    if (el.id === 'videoModal' || el.id === 'biliModal') return; // 各自有专属关闭逻辑
    el.addEventListener('click', e => { if (e.target.closest('[data-close]')) hideModal(el); });
  });

  /* ---------------- 导航 ---------------- */
  const navToggle = $('#navToggle');
  const navMenu = $('#navMenu');
  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
  });
  $$('.nav__link').forEach(link => link.addEventListener('click', () => {
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }));

  const progressBar = $('#progressBar');
  const toTop = $('#toTop');
  const sections = $$('main section[id]');
  const navLinks = $$('.nav__link');

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    toTop.hidden = window.scrollY < 500;
    // scrollspy
    const pos = window.scrollY + window.innerHeight * 0.32;
    let current = sections[0]?.id;
    sections.forEach(sec => {
      if (sec.offsetTop <= pos && navLinks.some(a => a.getAttribute('href') === '#' + sec.id)) current = sec.id;
    });
    navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* ---------------- 滚动揭示 ---------------- */
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------------- 数字动画 ---------------- */
  const statObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      $$('.counter', entry.target).forEach(el => {
        const target = parseFloat(el.dataset.target);
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const suffix = el.dataset.suffix || '';
        if (reduceMotion) { el.textContent = target.toFixed(decimals) + suffix; return; }
        const duration = 1400, start = performance.now();
        function tick(now) {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * eased).toFixed(decimals) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.4 });
  statObserver.observe($('#stats'));

  /* ---------------- Hero 轮播 ---------------- */
  const slides = $$('.slide');
  const dots = $$('.dot');
  const slideIndex = $('#slideIndex');
  let cur = 0, slideTimer;
  function goSlide(n) {
    cur = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === cur));
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === cur);
      d.setAttribute('aria-selected', String(i === cur));
    });
    slideIndex.textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
  }
  function startSlides() { clearInterval(slideTimer); if (!reduceMotion) slideTimer = setInterval(() => goSlide(cur + 1), 5200); }
  function stopSlides() { clearInterval(slideTimer); }
  function manualSlide(n) { goSlide(n); startSlides(); }
  dots.forEach(d => d.addEventListener('click', () => manualSlide(+d.dataset.slide)));
  $('#slidePrev').addEventListener('click', () => manualSlide(cur - 1));
  $('#slideNext').addEventListener('click', () => manualSlide(cur + 1));
  const heroFrame = $('#heroSlides').parentElement;
  heroFrame.addEventListener('mouseenter', stopSlides);
  heroFrame.addEventListener('mouseleave', startSlides);
  heroFrame.addEventListener('focusin', stopSlides);
  heroFrame.addEventListener('focusout', startSlides);
  startSlides();

  /* ---------------- 时间线标签 ---------------- */
  const panels = { edu: $('#timelineEdu'), intern: $('#timelineIntern'), campus: $('#timelineCampus') };
  $$('.tab[data-tab]').forEach(tab => tab.addEventListener('click', () => {
    $$('.tab[data-tab]').forEach(t => { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
    tab.classList.add('is-active'); tab.setAttribute('aria-selected', 'true');
    Object.entries(panels).forEach(([key, panel]) => { panel.hidden = key !== tab.dataset.tab; });
  }));

  /* ---------------- 作品筛选 ---------------- */
  const cards = $$('.work-card');
  $$('.filter').forEach(btn => btn.addEventListener('click', () => {
    $$('.filter').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const f = btn.dataset.filter;
    cards.forEach(card => {
      const show = f === 'all' || card.dataset.cat === f;
      card.classList.toggle('is-hidden', !show);
      if (show) { card.style.animation = 'none'; void card.offsetWidth; card.style.animation = ''; }
    });
  }));

  /* ---------------- 视频播放弹窗 ---------------- */
  const videoModal = $('#videoModal');
  const modalVideo = $('#modalVideo');
  function openVideo(card) {
    $('#videoModalTitle').textContent = card.dataset.title;
    $('#videoModalMeta').textContent = card.dataset.meta;
    $('#videoModalDesc').textContent = card.dataset.desc;
    modalVideo.src = card.dataset.video;
    modalVideo.poster = $('img', card)?.src || '';
    showModal(videoModal);
    modalVideo.play().catch(() => {});
  }
  function closeVideo() {
    modalVideo.pause();
    modalVideo.removeAttribute('src');
    modalVideo.load();
    hideModal(videoModal);
  }
  videoModal.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeVideo));
  cards.forEach(card => {
    card.addEventListener('click', () => openVideo(card));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openVideo(card); }
    });
  });

  /* ---------------- B站播放器弹窗 ---------------- */
  const biliModal = $('#biliModal');
  const biliFrame = $('#biliFrame');
  const biliFallback = $('#biliFallback');
  $$('.js-bili').forEach(btn => btn.addEventListener('click', () => {
    const bv = btn.dataset.bvid;
    $('#biliModalTitle').textContent = btn.dataset.name;
    biliFrame.src = 'https://player.bilibili.com/player.html?bvid=' + encodeURIComponent(bv) + '&autoplay=0&high_quality=1&danmaku=0';
    biliFallback.href = 'https://www.bilibili.com/video/' + bv;
    showModal(biliModal);
    const rec = btn.closest('.record');
    $$('.record').forEach(r => r.classList.remove('is-playing'));
    rec?.classList.add('is-playing');
  }));
  function closeBili() {
    biliFrame.src = '';
    $$('.record').forEach(r => r.classList.remove('is-playing'));
    hideModal(biliModal);
  }
  biliModal.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeBili));

  /* ---------------- 歌词展开 ---------------- */
  $$('.js-lyrics').forEach(btn => btn.addEventListener('click', () => {
    const panel = document.getElementById(btn.dataset.target);
    const open = !panel.hidden;
    panel.hidden = open;
    btn.textContent = open ? '读几句歌词' : '收起歌词';
  }));

  /* ---------------- 幕后画廊 ---------------- */
  const galleryData = {
    portraits: {
      label: '剧照',
      files: ['1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','setting-makeup1','setting-makeup2']
        .map(n => `assets/images/portraits/${n}.jpg`)
    },
    locations: {
      label: '勘景',
      files: Array.from({ length: 7 }, (_, i) => `assets/images/locations/location-scouting${i + 1}.jpg`)
    },
    storyboard: {
      label: '分镜 / 制作',
      files: [
        ...Array.from({ length: 10 }, (_, i) => `assets/images/storyboard-production/${i + 1}.jpg`),
        ...['1','2','3','4','5','6','7','8','9','10','11','12-pic']
          .map(n => `assets/images/storyboard-spring1918/${n}.jpg`)
      ]
    }
  };
  const galleryGrid = $('#galleryGrid');
  let galleryKey = 'portraits', lightboxIdx = 0;
  function renderGallery(key) {
    galleryKey = key;
    const set = galleryData[key];
    galleryGrid.innerHTML = '';
    set.files.forEach((src, i) => {
      const item = document.createElement('figure');
      item.className = 'gallery-item';
      item.dataset.caption = `${set.label} · ${String(i + 1).padStart(2, '0')}`;
      item.setAttribute('role', 'button');
      item.setAttribute('tabindex', '0');
      item.setAttribute('aria-label', `查看${set.label}第 ${i + 1} 张`);
      const img = document.createElement('img');
      img.src = src; img.alt = `${set.label} 第 ${i + 1} 张`; img.loading = 'lazy';
      item.appendChild(img);
      item.addEventListener('click', () => openLightbox(i));
      item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(i); } });
      galleryGrid.appendChild(item);
    });
    galleryGrid.style.animation = 'none'; void galleryGrid.offsetWidth; galleryGrid.style.animation = '';
  }
  $$('.tab[data-gallery]').forEach(tab => tab.addEventListener('click', () => {
    $$('.tab[data-gallery]').forEach(t => { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
    tab.classList.add('is-active'); tab.setAttribute('aria-selected', 'true');
    renderGallery(tab.dataset.gallery);
  }));
  renderGallery('portraits');

  /* ---------------- 灯箱 ---------------- */
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxCaption = $('#lightboxCaption');
  function openLightbox(i) {
    lightboxIdx = i;
    updateLightbox();
    showModal(lightbox, $('#lightboxClose'));
  }
  function updateLightbox() {
    const set = galleryData[galleryKey];
    const total = set.files.length;
    lightboxIdx = (lightboxIdx + total) % total;
    lightboxImg.src = set.files[lightboxIdx];
    lightboxImg.alt = `${set.label} 第 ${lightboxIdx + 1} 张`;
    lightboxCaption.textContent = `${set.label} · ${String(lightboxIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}　（← → 切换，Esc 关闭）`;
  }
  function moveLightbox(d) { lightboxIdx += d; updateLightbox(); }
  $('#lightboxClose').addEventListener('click', () => hideModal(lightbox));
  $('#lightboxPrev').addEventListener('click', () => moveLightbox(-1));
  $('#lightboxNext').addEventListener('click', () => moveLightbox(1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) hideModal(lightbox); });
  let touchX = null;
  lightbox.addEventListener('touchstart', e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) moveLightbox(dx > 0 ? -1 : 1);
    touchX = null;
  }, { passive: true });

  /* ---------------- 复制邮箱 ---------------- */
  $('#copyEmail').addEventListener('click', async () => {
    const email = $('#emailText').textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      showToast('✓ 邮箱已复制：' + email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = email; document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); ta.remove();
      showToast('✓ 邮箱已复制：' + email);
    }
  });

  /* ---------------- 全局键盘 ---------------- */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (!videoModal.hidden) closeVideo();
      else if (!biliModal.hidden) closeBili();
      else if (!lightbox.hidden) hideModal(lightbox);
      else if (navMenu.classList.contains('is-open')) { navMenu.classList.remove('is-open'); navToggle.setAttribute('aria-expanded', 'false'); }
    }
    if (!lightbox.hidden) {
      if (e.key === 'ArrowLeft') moveLightbox(-1);
      if (e.key === 'ArrowRight') moveLightbox(1);
    }
    // 弹层内焦点循环
    if (openModalEl && e.key === 'Tab') {
      const focusables = $$('button, a[href], video, iframe, [tabindex="0"]', openModalEl)
        .filter(el => !el.disabled && el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
