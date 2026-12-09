(() => {
  'use strict';

  // Contact recipient email for the in-page message draft generator.
  const TARGET_EMAIL = 'dhobimsohan@gmail.com';

  const PROJECT_DETAILS = {
    'lab-manager': {
      kicker: 'Project 01 · Web Application',
      title: 'Digital Lab Manager',
      summary:
        'A web-based information management application created to organize and maintain laboratory-related records efficiently.',
      highlights: [
        'Developed a web-based project to manage laboratory-related information.',
        'Used PHP and MySQL for backend functionality and structured data management.',
        'Worked with XAMPP for local server development, database testing, and debugging.'
      ],
      stack: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'XAMPP', 'CRUD Operations']
    },
    'restaurant-website': {
      kicker: 'Project 02 · Hospitality Web Concept',
      title: 'Restaurant Website',
      summary:
        'A responsive website concept tailored for a restaurant business, presenting menu details, brand information, and contact touchpoints clearly across screen sizes.',
      highlights: [
        'Built a responsive website concept for a restaurant with mobile-friendly layout structure.',
        'Focused on clear presentation of business information, menu details, and contact information.',
        'Used AI tools to assist with development workflows and refine the overall user experience.'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UI/UX', 'AI-Assisted Development']
    },
    alsayyedah: {
      kicker: 'Project 03 · E-Commerce Concept',
      title: 'ALSayyedah – Modest Fashion Website',
      summary:
        'An e-commerce website concept designed for a women’s modest-fashion brand, balancing curated product presentation with accessible mobile ordering.',
      highlights: [
        'Worked on an e-commerce website concept for a women’s modest-fashion brand.',
        'Focused on visual product presentation, responsive design, and a premium shopping experience.',
        'Explored product catalog management and WhatsApp-based ordering workflows.'
      ],
      stack: ['E-Commerce UX', 'Responsive Design', 'Product Management', 'WhatsApp Ordering Flow']
    }
  };

  let lastFocusedElement = null;

  /* --------------------------------------------------------------------------
     Utility: Safe Clipboard Copy with Inline Feedback
     -------------------------------------------------------------------------- */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to textarea fallback when sandbox blocks Clipboard API.
      }
    }

    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(helper);
    return ok;
  }

  function showToast(element, message) {
    if (!element) return;
    element.textContent = message;
    element.hidden = false;
    window.clearTimeout(element._hideTimer);
    element._hideTimer = window.setTimeout(() => {
      element.hidden = true;
    }, 3200);
  }

  /* --------------------------------------------------------------------------
     Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  function initMobileMenu() {
    const toggleBtn = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggleBtn || !drawer) return;

    function closeDrawer() {
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.hidden = true;
    }

    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
      drawer.hidden = isExpanded;
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* --------------------------------------------------------------------------
     Active Section Highlight & Progressive Scroll Reveal
     -------------------------------------------------------------------------- */
  function initObservers() {
    const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    if ('IntersectionObserver' in window) {
      document.documentElement.classList.add('js-reveal');

      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );

      document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );

      sections.forEach((section) => navObserver.observe(section));
    } else {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* --------------------------------------------------------------------------
     Skill Category Filter Tabs
     -------------------------------------------------------------------------- */
  function initSkillFilters() {
    const tabs = Array.from(document.querySelectorAll('[data-skill-filter]'));
    const cards = Array.from(document.querySelectorAll('[data-skill-category]'));
    if (!tabs.length || !cards.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const selected = tab.getAttribute('data-skill-filter');

        tabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        });

        cards.forEach((card) => {
          const category = card.getAttribute('data-skill-category');
          const visible = selected === 'all' || category === selected;
          card.hidden = !visible;
          if (visible) {
            card.classList.add('is-visible');
          }
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     Accessible Modals (Project Overview & Resume Preview)
     -------------------------------------------------------------------------- */
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function initModals() {
    const projectModal = document.getElementById('project-modal');
    const resumeModal = document.getElementById('resume-modal');

    document.querySelectorAll('.project-detail-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-project');
        const info = PROJECT_DETAILS[key];
        if (!info || !projectModal) return;

        document.getElementById('project-modal-kicker').textContent = info.kicker;
        document.getElementById('project-modal-title').textContent = info.title;

        const body = document.getElementById('project-modal-body');
        body.innerHTML = '';

        const overviewHead = document.createElement('h4');
        overviewHead.textContent = 'Overview';
        const overviewText = document.createElement('p');
        overviewText.className = 'prose';
        overviewText.textContent = info.summary;

        const highlightsHead = document.createElement('h4');
        highlightsHead.textContent = 'Key Implementation Notes';
        const highlightsList = document.createElement('ul');
        info.highlights.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          highlightsList.appendChild(li);
        });

        const stackHead = document.createElement('h4');
        stackHead.textContent = 'Technologies & Focus Areas';
        const stackList = document.createElement('ul');
        stackList.className = 'tag-list tag-list-compact';
        stackList.style.listStyle = 'none';
        stackList.style.paddingLeft = '0';
        stackList.style.flexDirection = 'row';
        info.stack.forEach((tag) => {
          const li = document.createElement('li');
          li.textContent = tag;
          stackList.appendChild(li);
        });

        body.append(overviewHead, overviewText, highlightsHead, highlightsList, stackHead, stackList);
        openModal('project-modal');
      });
    });

    const openResumeBtn = document.getElementById('open-resume-btn');
    const mobileResumeBtn = document.getElementById('mobile-resume-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const menuToggle = document.getElementById('menu-toggle');

    [openResumeBtn, mobileResumeBtn].forEach((btn) => {
      if (!btn) return;
      btn.addEventListener('click', () => {
        if (mobileDrawer && !mobileDrawer.hidden) {
          mobileDrawer.hidden = true;
          if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
        }
        openModal('resume-modal');
      });
    });

    const printBtn = document.getElementById('print-portfolio-btn');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        closeModal(resumeModal);
        window.print();
      });
    }

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-close-modal');
        closeModal(document.getElementById(targetId));
      });
    });

    [projectModal, resumeModal].forEach((modal) => {
      if (!modal) return;
      modal.addEventListener('click', (event) => {
        if (event.target === modal) {
          closeModal(modal);
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeModal(projectModal);
        closeModal(resumeModal);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Copy Contact Details & Interactive Contact Form
     -------------------------------------------------------------------------- */
  function initContact() {
    const copyToast = document.getElementById('copy-toast');

    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy') || '';
        const ok = await copyText(value);
        showToast(copyToast, ok ? `Copied: ${value}` : `Value: ${value}`);
      });
    });

    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('sender-name');
    const emailInput = document.getElementById('sender-email');
    const subjectInput = document.getElementById('sender-subject');
    const messageInput = document.getElementById('sender-message');

    const errorMap = {
      name: document.getElementById('error-name'),
      email: document.getElementById('error-email'),
      subject: document.getElementById('error-subject'),
      message: document.getElementById('error-message')
    };

    const feedbackBox = document.getElementById('form-feedback');
    const feedbackText = document.getElementById('form-feedback-text');
    const mailtoLink = document.getElementById('mailto-draft-link');
    const copyDraftBtn = document.getElementById('copy-draft-btn');
    let lastFormattedDraft = '';

    function clearFieldErrors() {
      [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
        input.classList.remove('is-invalid');
      });
      Object.values(errorMap).forEach((el) => {
        if (el) el.textContent = '';
      });
    }

    function setFieldError(input, errorEl, message) {
      input.classList.add('is-invalid');
      if (errorEl) errorEl.textContent = message;
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFieldErrors();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      let valid = true;
      if (name.length < 2) {
        setFieldError(nameInput, errorMap.name, 'Please enter your name.');
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError(emailInput, errorMap.email, 'Please enter a valid email address.');
        valid = false;
      }
      if (subject.length < 3) {
        setFieldError(subjectInput, errorMap.subject, 'Please add a short subject.');
        valid = false;
      }
      if (message.length < 10) {
        setFieldError(messageInput, errorMap.message, 'Please enter a brief message (at least 10 characters).');
        valid = false;
      }

      if (!valid) {
        feedbackBox.hidden = true;
        return;
      }

      const bodyLines = [
        `Hi Sohan,`,
        ``,
        message,
        ``,
        `---`,
        `From: ${name} (${email})`
      ].join('\n');

      lastFormattedDraft = `To: ${TARGET_EMAIL}\nSubject: ${subject}\n\n${bodyLines}`;
      mailtoLink.href = `mailto:${encodeURIComponent(TARGET_EMAIL)}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyLines)}`;

      feedbackText.textContent = `Thanks, ${name}. Your message draft for ${TARGET_EMAIL} is ready—use your email client or copy the formatted text below.`;
      feedbackBox.hidden = false;
    });

    form.addEventListener('reset', () => {
      clearFieldErrors();
      feedbackBox.hidden = true;
      lastFormattedDraft = '';
    });

    if (copyDraftBtn) {
      copyDraftBtn.addEventListener('click', async () => {
        if (!lastFormattedDraft) return;
        const ok = await copyText(lastFormattedDraft);
        copyDraftBtn.textContent = ok ? 'Copied Draft!' : 'Copy Failed';
        window.setTimeout(() => {
          copyDraftBtn.textContent = 'Copy Message Text';
        }, 2200);
      });
    }
  }

  /* --------------------------------------------------------------------------
     Initialize Portfolio
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    initMobileMenu();
    initObservers();
    initSkillFilters();
    initModals();
    initContact();
  });
})();
