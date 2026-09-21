(function () {
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.panel');
  const body = document.body;

  function closeAll() {
    panels.forEach((p) => p.classList.remove('active'));
    tabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-expanded', 'false');
    });
    body.classList.remove('panel-open');
  }

  let closeTimer = null;

  function scheduleClose() {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      closeAll();
    }, 280);
  }

  function cancelClose() {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
  }

  function openTab(tab) {
    cancelClose();
    const targetId = tab.getAttribute('data-target');
    const isCurrentActive = tab.classList.contains('active');

    if (!isCurrentActive) {
      panels.forEach((p) => p.classList.remove('active'));
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-expanded', 'false');
      });

      const panel = document.getElementById(targetId);
      if (panel) {
        panel.scrollTop = 0;
        panel.classList.add('active');
      }
      tab.classList.add('active');
      tab.setAttribute('aria-expanded', 'true');
      body.classList.add('panel-open');
    }
  }

  tabs.forEach((tab) => {
    // Hover over tab to open
    tab.addEventListener('mouseenter', () => {
      openTab(tab);
    });

    tab.addEventListener('mouseleave', () => {
      scheduleClose();
    });

    // Click to open or toggle
    tab.addEventListener('click', () => {
      if (tab.classList.contains('active')) {
        closeAll();
      } else {
        openTab(tab);
      }
    });

    tab.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (tab.classList.contains('active')) {
          closeAll();
        } else {
          openTab(tab);
        }
      }
    });
  });

  // Keep panel open when user is hovering inside it
  panels.forEach((panel) => {
    panel.addEventListener('mouseenter', () => {
      cancelClose();
    });

    panel.addEventListener('mouseleave', (e) => {
      const toElem = e.relatedTarget;
      if (toElem && toElem.closest && toElem.closest('.tabs')) {
        return;
      }
      scheduleClose();
    });
  });

  const tabsContainer = document.getElementById('tabs');
  if (tabsContainer) {
    tabsContainer.addEventListener('mouseenter', () => {
      cancelClose();
    });
    tabsContainer.addEventListener('mouseleave', (e) => {
      const toElem = e.relatedTarget;
      if (toElem && toElem.closest && toElem.closest('.panel.active')) {
        return;
      }
      scheduleClose();
    });
  }

  // close open panel on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });

  // Contact form submission handling
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  if (form && note) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      note.textContent = 'Thanks — message received! (Demo submission)';
      form.reset();
    });
  }
})();
