document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. DARK / LIGHT THEME TOGGLE (WITH LOCAL STORAGE PERSISTENCE)
     ======================================================================== */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('portfolio-theme');

  if (savedTheme) {
    htmlEl.setAttribute('data-theme', savedTheme);
  }

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
  });

  /* ========================================================================
     2. MOBILE HAMBURGER MENU
     ======================================================================== */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ========================================================================
     3. ACTIVE NAVIGATION LINK HIGHLIGHT ON SCROLL
     ======================================================================== */
  const sections = document.querySelectorAll('section[id]');

  const highlightNavOnScroll = () => {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

  /* ========================================================================
     4. INTERACTIVE PROJECT CATEGORY FILTERING
     ======================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Update active button state
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const selectedCategory = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  /* ========================================================================
     5. SCROLL-REVEAL ANIMATIONS (INTERSECTION OBSERVER)
     ======================================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ========================================================================
     6. ONE-CLICK COPY EMAIL BUTTON
     ======================================================================== */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyBtnText = document.getElementById('copy-btn-text');
  const emailText = document.getElementById('email-address').textContent.trim();

  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailText);
      copyBtnText.textContent = 'Copied!';
      setTimeout(() => {
        copyBtnText.textContent = 'Copy';
      }, 2000);
    } catch {
      // Fallback for older browsers
      const tempInput = document.createElement('input');
      tempInput.value = emailText;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      copyBtnText.textContent = 'Copied!';
      setTimeout(() => {
        copyBtnText.textContent = 'Copy';
      }, 2000);
    }
  });

  /* ========================================================================
     7. CONTACT FORM HANDLER (WEB3FORMS / FORMSPREE READY)
     ======================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const accessKeyInput = contactForm.querySelector('input[name="access_key"]');

    // Friendly local fallback if Web3Forms key hasn't been configured yet
    if (accessKeyInput && accessKeyInput.value === 'YOUR_ACCESS_KEY_HERE') {
      const subject = encodeURIComponent(document.getElementById('subject').value);
      const body = encodeURIComponent(
        `Name: ${document.getElementById('name').value}\nEmail: ${document.getElementById('email').value}\n\n${document.getElementById('message').value}`
      );
      formStatus.textContent = 'Opening your default email client...';
      window.location.href = `mailto:mdsabitabir@gmail.com?subject=${subject}&body=${body}`;
      return;
    }

    formStatus.textContent = 'Sending message...';
    const formData = new FormData(contactForm);

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        formStatus.textContent = 'Thank you! Your message has been sent successfully.';
        contactForm.reset();
      } else {
        formStatus.textContent = 'Something went wrong. Please email mdsabitabir@gmail.com directly.';
      }
    } catch {
      formStatus.textContent = 'Network error. Please try again or email mdsabitabir@gmail.com directly.';
    }
  });

  /* ========================================================================
     8. DYNAMIC FOOTER YEAR
     ======================================================================== */
  document.getElementById('current-year').textContent = new Date().getFullYear();
});