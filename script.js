'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  //  CORE UI — Navbar, Tabs, Reveals, Skill Bars, Contact
  // ============================================================

  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobileMenu');
  const contactForm = document.getElementById('contactForm');
  const toast       = document.getElementById('toast');
  const toastMsg    = document.getElementById('toast-msg');
  let toastTimer    = null;

  // ----- Tab Navigation -----
  const allNavLinks = document.querySelectorAll('.nav-link');
  const allPanels   = document.querySelectorAll('.tab-panel');

  function switchTab(tabId) {
    allPanels.forEach(p => p.classList.remove('active'));
    const target = document.getElementById('tab-' + tabId);
    if (!target) return;
    target.classList.add('active');
    allNavLinks.forEach(l => l.classList.toggle('active', l.dataset.tab === tabId));
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    requestAnimationFrame(() => window.scrollTo(0, 0));
    triggerReveals(target);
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

  // ----- Skills Category Filtering -----
  const skillFilters = document.querySelectorAll('.skill-filter');
  const skillCards   = document.querySelectorAll('#skillsGrid .skill-card');
  const skillsCount  = document.getElementById('skillsCount');

  if (skillFilters.length && skillCards.length) {
    const totalSkills = skillCards.length;
    if (skillsCount) {
      skillsCount.textContent = `Showing ${totalSkills} of ${totalSkills} skills`;
    }
    skillFilters.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter || 'all';
        skillFilters.forEach(b => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', String(isActive));
        });

        let visible = 0;
        skillCards.forEach(card => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !match);
          if (match) visible += 1;
        });

        if (skillsCount) {
          skillsCount.textContent = `Showing ${visible} of ${totalSkills} skills`;
        }
      });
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
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) closeMobileMenu();
  });

  // ----- Toast Helper -----
  function showToast(msg = 'Done!', icon = 'ri-check-line', variant = 'success') {
    toastMsg.textContent = msg;
    toast.querySelector('i').className = icon;
    toast.classList.remove('toast--info', 'toast--error');
    if (variant === 'info') toast.classList.add('toast--info');
    if (variant === 'error') toast.classList.add('toast--error');
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
  }

  // ----- Mobile Resume Link Handler -----
  document.querySelectorAll('.resume-mobile').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // ----- Contact Form (Web3Forms Integration) -----
  // Replace YOUR_WEB3FORMS_ACCESS_KEY with your public Web3Forms access key.
  const WEB3FORMS_ACCESS_KEY = '63307d30-f6c1-46d4-a5db-f024dcd5d8d6';
  const WEB3FORMS_ENDPOINT   = 'https://api.web3forms.com/submit';
  const REQUEST_TIMEOUT_MS   = 15000;

  if (contactForm) {
    const sendBtn    = document.getElementById('sendBtn');
    const formStatus = document.getElementById('formStatus');
    const nameEl     = document.getElementById('fname');
    const emailEl    = document.getElementById('femail');
    const subjectEl  = document.getElementById('fsubject');
    const messageEl  = document.getElementById('fmessage');
    const botcheckEl = document.getElementById('botcheck');
    const defaultBtnHtml = sendBtn ? sendBtn.innerHTML : '';
    let isSubmitting = false;

    function setFieldError(el, msg) {
      if (!el) return;
      const errEl = document.getElementById(el.id + '-error');
      if (msg) {
        el.setAttribute('aria-invalid', 'true');
        if (errEl) errEl.textContent = msg;
      } else {
        el.removeAttribute('aria-invalid');
        if (errEl) errEl.textContent = '';
      }
    }

    function setFormStatus(msg, type) {
      if (!formStatus) return;
      formStatus.className = 'form-status';
      formStatus.textContent = msg || '';
      if (msg && type === 'success') formStatus.classList.add('is-success');
      if (msg && type === 'error') formStatus.classList.add('is-error');
    }

    [nameEl, emailEl, subjectEl, messageEl].forEach(el => {
      if (!el) return;
      el.addEventListener('input', () => {
        setFieldError(el, '');
        if (formStatus && formStatus.classList.contains('is-error')) {
          setFormStatus('', '');
        }
      });
    });

    function setLoadingState(loading) {
      if (!sendBtn) return;
      sendBtn.disabled = loading;
      sendBtn.setAttribute('aria-busy', String(loading));
      if (loading) {
        sendBtn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span><span>Sending...</span>';
      } else {
        sendBtn.innerHTML = defaultBtnHtml;
      }
    }

    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      if (isSubmitting) return;

      setFormStatus('', '');

      const nameVal    = nameEl ? nameEl.value.trim() : '';
      const emailVal   = emailEl ? emailEl.value.trim() : '';
      const subjectVal = subjectEl ? subjectEl.value.trim() : '';
      const messageVal = messageEl ? messageEl.value.trim() : '';

      let firstInvalid = null;

      if (!nameVal) {
        setFieldError(nameEl, 'Please enter your name.');
        firstInvalid = firstInvalid || nameEl;
      } else if (nameVal.length < 2) {
        setFieldError(nameEl, 'Name must be at least 2 characters.');
        firstInvalid = firstInvalid || nameEl;
      } else if (nameVal.length > 100) {
        setFieldError(nameEl, 'Name must be 100 characters or fewer.');
        firstInvalid = firstInvalid || nameEl;
      } else {
        setFieldError(nameEl, '');
      }

      const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
      if (!emailVal) {
        setFieldError(emailEl, 'Please enter your email address.');
        firstInvalid = firstInvalid || emailEl;
      } else if (!emailRegex.test(emailVal)) {
        setFieldError(emailEl, 'Please enter a valid email address.');
        firstInvalid = firstInvalid || emailEl;
      } else {
        setFieldError(emailEl, '');
      }

      if (!subjectVal) {
        setFieldError(subjectEl, 'Please enter a subject.');
        firstInvalid = firstInvalid || subjectEl;
      } else if (subjectVal.length < 3) {
        setFieldError(subjectEl, 'Subject must be at least 3 characters.');
        firstInvalid = firstInvalid || subjectEl;
      } else if (subjectVal.length > 150) {
        setFieldError(subjectEl, 'Subject must be 150 characters or fewer.');
        firstInvalid = firstInvalid || subjectEl;
      } else {
        setFieldError(subjectEl, '');
      }

      if (!messageVal) {
        setFieldError(messageEl, 'Please enter a message.');
        firstInvalid = firstInvalid || messageEl;
      } else if (messageVal.length < 10) {
        setFieldError(messageEl, 'Message must be at least 10 characters.');
        firstInvalid = firstInvalid || messageEl;
      } else if (messageVal.length > 3000) {
        setFieldError(messageEl, 'Message must be 3000 characters or fewer.');
        firstInvalid = firstInvalid || messageEl;
      } else {
        setFieldError(messageEl, '');
      }

      if (firstInvalid) {
        firstInvalid.focus();
        showToast('Please fix the highlighted form fields.', 'ri-error-warning-line', 'error');
        return;
      }

      const failMsg = 'Unable to send your message. Please try again or contact me directly by email.';

      if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        setFormStatus(failMsg, 'error');
        showToast(failMsg, 'ri-error-warning-line', 'error');
        return;
      }

      isSubmitting = true;
      setLoadingState(true);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

      try {
        const response = await fetch(WEB3FORMS_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: nameVal,
            email: emailVal,
            replyto: emailVal,
            subject: subjectVal,
            message: messageVal,
            from_name: 'Rehan.dev Portfolio',
            botcheck: Boolean(botcheckEl && botcheckEl.checked)
          }),
          signal: controller.signal
        });

        const data = await response.json().catch(() => null);

        if (response.ok && data && data.success === true) {
          const successMsg = 'Thank you! Your message has been submitted successfully.';
          setFormStatus(successMsg, 'success');
          showToast(successMsg, 'ri-check-line', 'success');
          contactForm.reset();
        } else {
          setFormStatus(failMsg, 'error');
          showToast(failMsg, 'ri-error-warning-line', 'error');
        }
      } catch (_err) {
        setFormStatus(failMsg, 'error');
        showToast(failMsg, 'ri-error-warning-line', 'error');
      } finally {
        clearTimeout(timeoutId);
        isSubmitting = false;
        setLoadingState(false);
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
  //  CONSOLE EASTER EGG
  // ============================================================
  console.log(
    '%c MD Rehan | Web Developer %c\n%c github.com/mdrehaninamdar0777-design',
    'background:#3b82f6;color:#fff;padding:8px 16px;border-radius:4px 4px 0 0;font-size:13px;font-family:monospace;font-weight:bold;',
    '',
    'color:#94a3b8;font-size:11px;font-family:monospace;'
  );

}); // end DOMContentLoaded
