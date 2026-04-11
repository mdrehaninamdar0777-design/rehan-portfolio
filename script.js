'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  //  CORE UI — Navbar, Tabs, Reveals, Skill Bars, Contact
  // ============================================================

  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const sendBtn    = document.getElementById('sendBtn');
  const toast      = document.getElementById('toast');
  const toastMsg   = document.getElementById('toast-msg');

  // ----- Tab Navigation -----
  const allNavLinks = document.querySelectorAll('.nav-link');
  const allPanels   = document.querySelectorAll('.tab-panel');

  function switchTab(tabId) {
    allPanels.forEach(p => p.classList.remove('active'));
    const target = document.getElementById('tab-' + tabId);
    if (!target) return;
    target.classList.add('active');
    allNavLinks.forEach(l => l.classList.toggle('active', l.dataset.tab === tabId));
    window.scrollTo({ top: 0, behavior: 'instant' });
    triggerReveals(target);
    if (tabId === 'skills') animateSkillBars();
  }

  document.querySelectorAll('[data-tab]').forEach(el => {
    el.addEventListener('click', e => {
      const tab = el.dataset.tab;
      if (!tab) return;
      e.preventDefault();
      switchTab(tab);
      closeMobileMenu();
    });
  });

  // ----- Reveal Animations -----
  function triggerReveals(panel) {
    const reveals = panel.querySelectorAll('.reveal');
    if (!reveals.length) return;
    reveals.forEach(el => el.classList.remove('visible'));
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
      reveals.forEach(el => observer.observe(el));
      setTimeout(() => reveals.forEach(el => el.classList.add('visible')), 300);
    } else {
      reveals.forEach(el => el.classList.add('visible'));
    }
  }

  const initialPanel = document.querySelector('.tab-panel.active');
  if (initialPanel) triggerReveals(initialPanel);

  // ----- Skill Bars -----
  function animateSkillBars() {
    document.querySelectorAll('.skill-fill').forEach(fill => {
      const w = fill.getAttribute('data-width');
      if (w) fill.style.width = w + '%';
    });
  }

  // ----- Sticky Navbar -----
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
  navbar.classList.add('scrolled');

  // ----- Hamburger -----
  function closeMobileMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) closeMobileMenu();
  });

  // ----- Toast Helper -----
  function showToast(msg = 'Done!', icon = 'ri-check-line') {
    toastMsg.textContent = msg;
    toast.querySelector('i').className = icon;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  // ----- Contact Form -----
  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      const fields = ['fname', 'femail', 'fsubject', 'fmessage'].map(id => document.getElementById(id));
      let valid = true;
      fields.forEach(field => {
        if (!field || !field.value.trim()) {
          valid = false;
          if (field) {
            field.style.borderColor = '#ef4444';
            setTimeout(() => { field.style.borderColor = ''; }, 2000);
          }
        }
      });
      if (valid) {
        showToast('Message sent! (UI Demo)');
        fields.forEach(f => { if (f) f.value = ''; });
      }
    });
  }

  // ----- Tagline Cursor -----
  const tagline = document.querySelector('.hero-tagline');
  if (tagline) {
    const cursor = document.createElement('span');
    cursor.textContent = '_';
    cursor.style.cssText = 'color:#3b82f6;font-family:"Fira Code",monospace;animation:blink_ 1.2s step-end infinite;margin-left:2px;';
    tagline.appendChild(cursor);
    if (!document.getElementById('blink-kf')) {
      const s = document.createElement('style');
      s.id = 'blink-kf';
      s.textContent = '@keyframes blink_{0%,100%{opacity:1}50%{opacity:0}}';
      document.head.appendChild(s);
    }
  }

  // ============================================================
  //  UTILITY
  // ============================================================
  function highlightError(el) {
    if (!el) return;
    el.style.borderColor = '#ef4444';
    el.focus();
    setTimeout(() => { el.style.borderColor = ''; }, 2000);
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ============================================================
  //  CONSOLE EASTER EGG
  // ============================================================
  console.log(
    '%c MD Rehan | Frontend Developer %c\n%c github.com/mdrehaninamdar0777-design',
    'background:#3b82f6;color:#fff;padding:8px 16px;border-radius:4px 4px 0 0;font-size:13px;font-family:monospace;font-weight:bold;',
    '',
    'color:#94a3b8;font-size:11px;font-family:monospace;'
  );

}); // end DOMContentLoaded
