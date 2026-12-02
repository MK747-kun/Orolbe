document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Drawer Toggle
  const menuToggle = document.getElementById('mobileMenuToggle');
  const primaryNav = document.getElementById('primaryNav');

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Interactive Dropdown Menus on the Dashboard Bar (Click + Keyboard + Outside Close)
  const dropdowns = document.querySelectorAll('.nav-dropdown');

  dropdowns.forEach((dropdown) => {
    const caretBtn = dropdown.querySelector('.dropdown-caret-btn');
    if (!caretBtn) return;

    caretBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !dropdown.classList.contains('open');

      // Close sibling dropdowns
      dropdowns.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.dropdown-caret-btn');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (willOpen) {
        dropdown.classList.add('open');
        caretBtn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Close open dropdowns when clicking outside or pressing Escape
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) {
      dropdowns.forEach((d) => {
        d.classList.remove('open');
        const btn = d.querySelector('.dropdown-caret-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdowns.forEach((d) => {
        d.classList.remove('open');
        const btn = d.querySelector('.dropdown-caret-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // 3. Dynamic Scroll-Reveal Animations Across Main & Sub-Pages
  const revealTargets = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window && revealTargets.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Live Open Day Countdown (5 December 2026 at 09:00 AM CAT / UTC+2)
  const targetDate = new Date('2026-12-05T09:00:00+02:00').getTime();
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const countdownDisplay = document.getElementById('countdownDisplay');

  function updateCountdown() {
    const now = Date.now();
    const diff = targetDate - now;

    if (!countdownDisplay) return;

    if (diff <= 0) {
      countdownDisplay.innerHTML = '<strong>Happening Today at 3833 Ngoni, Norton!</strong>';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);

    if (cdDays) cdDays.textContent = String(days).padStart(2, '0');
    if (cdHours) cdHours.textContent = String(hours).padStart(2, '0');
    if (cdMins) cdMins.textContent = String(mins).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 30000);

  // 5. Interactive Open Day RSVP & 2027 Enrollment Form Handler (on admissions.html)
  const form = document.getElementById('enrollmentForm');
  const feedback = document.getElementById('formFeedback');

  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const parentName = document.getElementById('parentName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const childName = document.getElementById('childName').value.trim();
      const gradeLevel = document.getElementById('gradeLevel').value;
      const visitOption = document.getElementById('visitOption').value;
      const notes = document.getElementById('notes').value.trim();

      if (!parentName || !phone || !childName || !gradeLevel) {
        feedback.style.color = '#b42318';
        feedback.textContent = 'Please fill in all required fields (*) before submitting.';
        return;
      }

      const subject = encodeURIComponent(`2027 Enrollment / Open Day RSVP — ${childName} (${gradeLevel})`);
      const body = encodeURIComponent(
        `Dear Orolbe Group of Schools Admissions Team,

` +
        `Parent/Guardian: ${parentName}
` +
        `Phone/WhatsApp: ${phone}
` +
        `Child's Name: ${childName}
` +
        `2027 Level: ${gradeLevel}
` +
        `Preference: ${visitOption}
` +
        `Notes: ${notes || 'None'}

` +
        `Sent via Orolbe Group of Schools Website`
      );

      feedback.style.color = '#0d4b24';
      feedback.innerHTML =
        `Thank you, <strong>${parentName}</strong>! Your Open Day &amp; 2027 inquiry for <strong>${childName}</strong> (${gradeLevel}) has been recorded. ` +
        `You can also send it directly via email: <a href="mailto:orolbegroup@gmail.com?subject=${subject}&body=${body}" style="text-decoration:underline;">orolbegroup@gmail.com</a> ` +
        `or call <strong>0790904851</strong>.`;

      form.reset();
    });
  }
});
