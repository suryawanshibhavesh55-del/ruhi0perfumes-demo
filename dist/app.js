/* ==========================================================================
   RUHI PERFUMES — MASTER RESPONSIVE SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. DESKTOP CUSTOM CURSOR
     ------------------------------------------------------------------------ */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  if (cursorDot && cursorRing && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    const animateCursor = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    const hoverTargets = document.querySelectorAll('.hover-target, a, button, .product-card');
    hoverTargets.forEach((target) => {
      target.addEventListener('mouseenter', () => document.body.classList.add('hovered'));
      target.addEventListener('mouseleave', () => document.body.classList.remove('hovered'));
    });
  }

  /* ------------------------------------------------------------------------
     2. NAVBAR SCROLL EFFECT
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let currentSection = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. MOBILE DRAWER OVERLAY
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const mobileCloseBtn = document.getElementById('mobileCloseBtn');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileToggle && mobileOverlay) {
    mobileToggle.addEventListener('click', () => mobileOverlay.classList.add('open'));
  }
  if (mobileCloseBtn && mobileOverlay) {
    mobileCloseBtn.addEventListener('click', () => mobileOverlay.classList.remove('open'));
  }
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (mobileOverlay) mobileOverlay.classList.remove('open');
    });
  });

  /* ------------------------------------------------------------------------
     4. HERO DESKTOP PARALLAX & SCROLL MOTION
     ------------------------------------------------------------------------ */
  const heroBottleImg = document.getElementById('heroBottleImg');
  const heroGlow = document.getElementById('heroGlow');

  window.addEventListener('scroll', () => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight && window.innerWidth >= 1024) {
        if (heroBottleImg) {
          heroBottleImg.style.transform = `translateY(${scrollY * -0.06}px) scale(${Math.max(0.95, 1 - scrollY * 0.0003)})`;
        }
        if (heroGlow) {
          heroGlow.style.transform = `translateY(${scrollY * 0.05}px)`;
        }
      }
    }
  });

  /* ------------------------------------------------------------------------
     5. SCROLL REVEALS
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px',
    threshold: 0.12
  });

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ------------------------------------------------------------------------
     6. WHATSAPP DIRECT MESSAGE FORM
     ------------------------------------------------------------------------ */
  const customMsgInput = document.getElementById('customMsgInput');
  const sendMsgBtn = document.getElementById('sendMsgBtn');

  if (sendMsgBtn && customMsgInput) {
    sendMsgBtn.addEventListener('click', () => {
      const userText = customMsgInput.value.trim();
      const baseText = "Hello RUHI Perfumes, ";
      const finalMsg = userText ? `${baseText}${userText}` : `${baseText}I would like to inquire about your luxury perfumes.`;
      const encodedMsg = encodeURIComponent(finalMsg);
      window.open(`https://wa.me/918688202010?text=${encodedMsg}`, '_blank');
    });

    customMsgInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendMsgBtn.click();
      }
    });
  }

});
