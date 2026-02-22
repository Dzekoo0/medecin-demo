/* ============================================
   Cabinet Médical Dr. Laurent — script.js
============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ──────────────────────────────────────────
  // LOADER
  // ──────────────────────────────────────────
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 600);
    }, 1400);
  }

  // ──────────────────────────────────────────
  // CUSTOM CURSOR
  // ──────────────────────────────────────────
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursor) {
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    }
  });

  // Smooth follower
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    if (follower) {
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
    }
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover effects for interactive elements
  document.querySelectorAll('a, button, .slot.available, .testi-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (cursor) cursor.style.transform = 'translate(-50%, -50%) scale(2)';
      if (follower) follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
      if (cursor) cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      if (follower) follower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });

  // ──────────────────────────────────────────
  // NAVBAR SCROLL
  // ──────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ──────────────────────────────────────────
  // MOBILE MENU
  // ──────────────────────────────────────────
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const spans = burger.querySelectorAll('span');
      if (mobileMenu.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
        spans[1].style.transform = 'rotate(-45deg) translate(4px, -4px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.transform = '';
      }
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  // ──────────────────────────────────────────
  // SCROLL REVEAL
  // ──────────────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal, .reveal-card');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, entry.target.classList.contains('reveal-card') ? i * 80 : 0);
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObs.observe(el));

  // ──────────────────────────────────────────
  // COUNT-UP ANIMATION
  // ──────────────────────────────────────────
  const countEls = document.querySelectorAll('.stat-num[data-target]');
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const duration = 1500;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = Math.floor(current).toLocaleString('fr');
          if (current >= target) clearInterval(timer);
        }, 16);
        countObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  countEls.forEach(el => countObs.observe(el));

  // ──────────────────────────────────────────
  // TESTIMONIALS SLIDER
  // ──────────────────────────────────────────
  const track = document.getElementById('testiTrack');
  const prevBtn = document.getElementById('testiPrev');
  const nextBtn = document.getElementById('testiNext');
  if (track && prevBtn && nextBtn) {
    let currentIndex = 0;
    const cards = track.querySelectorAll('.testi-card');
    const total = cards.length;

    function goTo(index) {
      currentIndex = (index + total) % total;
      const card = cards[currentIndex];
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }

    nextBtn.addEventListener('click', () => goTo(currentIndex + 1));
    prevBtn.addEventListener('click', () => goTo(currentIndex - 1));

    // Auto-play
    setInterval(() => goTo(currentIndex + 1), 5000);
  }

  // ──────────────────────────────────────────
  // FORMULAIRE RENDEZ-VOUS
  // ──────────────────────────────────────────
  const rdvForm = document.getElementById('rdvForm');
  if (rdvForm) {
    const dateInput = document.getElementById('date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }

    rdvForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const prenom = document.getElementById('prenom').value;
      const nom = document.getElementById('nom').value;
      const date = document.getElementById('date').value;
      const heure = document.getElementById('heure').value;
      const motif = document.getElementById('motif').value;

      rdvForm.style.opacity = '0';
      rdvForm.style.transition = 'opacity 0.4s';
      setTimeout(() => {
        rdvForm.style.display = 'none';
        const msg = document.getElementById('successMsg');
        const detail = document.getElementById('successDetail');
        if (detail) {
          detail.innerHTML = `<strong>${prenom} ${nom}</strong> — ${motif}<br>${formatDate(date)} à ${heure}`;
        }
        msg.style.display = 'block';
        msg.style.opacity = '0';
        msg.style.transition = 'opacity 0.4s';
        setTimeout(() => msg.style.opacity = '1', 50);
      }, 400);
    });
  }

  // ──────────────────────────────────────────
  // FORMULAIRE CONTACT
  // ──────────────────────────────────────────
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.style.opacity = '0';
      contactForm.style.transition = 'opacity 0.4s';
      setTimeout(() => {
        contactForm.style.display = 'none';
        const msg = document.getElementById('contactSuccess');
        msg.style.display = 'block';
        msg.style.opacity = '0';
        msg.style.transition = 'opacity 0.4s';
        setTimeout(() => msg.style.opacity = '1', 50);
      }, 400);
    });
  }

  // ──────────────────────────────────────────
  // UTILS
  // ──────────────────────────────────────────
  function formatDate(dateStr) {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-');
    const months = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
    return `${parseInt(d)} ${months[parseInt(m) - 1]} ${y}`;
  }

});