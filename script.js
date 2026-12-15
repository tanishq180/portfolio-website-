(function () {
  'use strict';

  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.panel');
  const closeBtns = document.querySelectorAll('.panel-close-btn');
  const backdrop = document.getElementById('panelBackdrop');
  const body = document.body;

  function closeAll() {
    panels.forEach((p) => p.classList.remove('active'));
    tabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-expanded', 'false');
      t.setAttribute('aria-selected', 'false');
    });
    body.classList.remove('panel-open');
  }

  function openTab(tab) {
    const targetId = tab.getAttribute('data-target');
    const isCurrentActive = tab.classList.contains('active');

    if (!isCurrentActive) {
      panels.forEach((p) => p.classList.remove('active'));
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-expanded', 'false');
        t.setAttribute('aria-selected', 'false');
      });

      const panel = document.getElementById(targetId);
      if (panel) {
        panel.scrollTop = 0;
        panel.classList.add('active');
      }

      tab.classList.add('active');
      tab.setAttribute('aria-expanded', 'true');
      tab.setAttribute('aria-selected', 'true');
      body.classList.add('panel-open');
    }
  }

  function toggleTab(tab) {
    if (tab.classList.contains('active')) {
      closeAll();
    } else {
      openTab(tab);
    }
  }

  // Bind Click and Key Events for Tabs (Click/Tap only - no hover triggers)
  tabs.forEach((tab) => {
    tab.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleTab(tab);
    });

    tab.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleTab(tab);
      }
    });
  });

  // Hero CTA to open Projects panel
  const heroProjectsBtn = document.getElementById('heroProjectsBtn');
  const projectsTab = document.getElementById('tab-projects');
  if (heroProjectsBtn && projectsTab) {
    heroProjectsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openTab(projectsTab);
    });
  }

  // Panel Close Buttons
  closeBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeAll();
    });
  });

  // Backdrop click to close
  if (backdrop) {
    backdrop.addEventListener('click', () => {
      closeAll();
    });
  }

  // Click outside to close (Hero area)
  const heroMain = document.getElementById('hero-main');
  if (heroMain) {
    heroMain.addEventListener('click', (e) => {
      if (body.classList.contains('panel-open') && !e.target.closest('.panel') && !e.target.closest('.tabs')) {
        closeAll();
      }
    });
  }

  // Touch swipe down on mobile panel handles to close
  document.querySelectorAll('.panel-handle').forEach((handle) => {
    let startY = 0;
    handle.addEventListener('touchstart', (e) => {
      startY = e.touches[0].clientY;
    }, { passive: true });

    handle.addEventListener('touchend', (e) => {
      const endY = e.changedTouches[0].clientY;
      if (endY - startY > 40) {
        closeAll();
      }
    }, { passive: true });

    handle.addEventListener('click', () => {
      closeAll();
    });
  });

  // Close open panel on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAll();
    }
  });

  // Contact form submission handling (Formspree AJAX)
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  if (form && note) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameInput = form.querySelector('#cf-name');
      const emailInput = form.querySelector('#cf-email');
      const msgInput = form.querySelector('#cf-message');
      const submitBtn = form.querySelector('button[type="submit"]');

      if (!nameInput.value.trim() || !emailInput.value.trim() || !msgInput.value.trim()) {
        note.textContent = 'Please fill out all fields.';
        note.style.color = '#ff6b6b';
        return;
      }

      // Set loading state
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';
      note.textContent = '';

      try {
        const formData = new FormData(form);
        const response = await fetch(form.action || 'https://formspree.io/f/xvkgalrl', {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          note.style.color = 'var(--cyan)';
          note.textContent = '✓ Thanks! Your message has been sent successfully.';
          form.reset();
        } else {
          const data = await response.json().catch(() => ({}));
          let errMsg = 'Oops! There was a problem submitting your form.';
          if (data && data.errors && data.errors.length) {
            errMsg = data.errors.map(err => err.message).join(', ');
          }
          note.style.color = '#ff6b6b';
          note.textContent = errMsg;
        }
      } catch (err) {
        note.style.color = '#ff6b6b';
        note.textContent = 'Network error. Please try again or email directly.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;

        setTimeout(() => {
          if (note.textContent.startsWith('✓')) {
            note.textContent = '';
          }
        }, 6000);
      }
    });
  }
})();
