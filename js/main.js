/**
 * Portfolio - Minhaj Tahir Khan
 * main.js - All interactive and animation functionality
 */

/* ============================================================
   1. NAVBAR - Scroll behavior & Active link tracking
============================================================ */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Scrolled style
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top button visibility
  const backToTop = document.getElementById('backToTop');
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }

  // Active nav link highlighting
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

/* ============================================================
   2. HAMBURGER MENU - Mobile navigation toggle
============================================================ */
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinksContainer.classList.toggle('open');
});

// Close menu when a nav link is clicked
navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinksContainer.classList.remove('open');
  });
});

/* ============================================================
   3. TYPEWRITER EFFECT
============================================================ */
const typewriterEl = document.getElementById('typewriterText');
const phrases = [
  'Customer Service Professional',
  'IT Specialist',
  'Software Engineering Student',
  'Problem Solver',
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typewriterPaused = false;

function typewrite() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 60 : 110;

  if (!isDeleting && charIndex === currentPhrase.length) {
    // Pause at end of phrase
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }

  setTimeout(typewrite, delay);
}

// Start typewriter after a small delay
setTimeout(typewrite, 800);

/* ============================================================
   4. PARTICLE CANVAS - Subtle floating dots
============================================================ */
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const particles = [];
const PARTICLE_COUNT = 60;

class Particle {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.opacity = Math.random() * 0.4 + 0.1;
    this.color = Math.random() > 0.5 ? '108, 99, 255' : '0, 212, 170';
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
      this.reset();
    }
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = `rgba(${this.color}, 1)`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// Initialize particles
for (let i = 0; i < PARTICLE_COUNT; i++) {
  particles.push(new Particle());
}

// Draw connecting lines between close particles
function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.save();
        ctx.globalAlpha = (1 - dist / 120) * 0.15;
        ctx.strokeStyle = 'rgba(108, 99, 255, 1)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ============================================================
   5. SCROLL ANIMATIONS (custom AOS-like)
============================================================ */
const aosElements = document.querySelectorAll('[data-aos]');
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };

const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Apply delay if specified
      const delay = entry.target.getAttribute('data-aos-delay') || 0;
      setTimeout(() => {
        entry.target.classList.add('aos-animate');
      }, parseInt(delay));
    }
  });
}, observerOptions);

aosElements.forEach(el => scrollObserver.observe(el));

/* ============================================================
   6. SKILL BARS ANIMATION
============================================================ */
const skillBars = document.querySelectorAll('.skill-bar');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const level = bar.getAttribute('data-level');
      const fill = bar.querySelector('.skill-fill');
      // Slight delay to let the section animate in first
      setTimeout(() => {
        fill.style.width = `${level}%`;
      }, 300);
      skillObserver.unobserve(bar);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => skillObserver.observe(bar));

/* ============================================================
   7. PROJECT FILTER TABS
============================================================ */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category.includes(filter)) {
        card.style.display = 'block';
        card.style.animation = 'fadeInCard 0.4s ease forwards';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Inject filter animation keyframes dynamically
const filterStyle = document.createElement('style');
filterStyle.textContent = `
@keyframes fadeInCard {
  from { opacity: 0; transform: scale(0.95) translateY(10px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}`;
document.head.appendChild(filterStyle);

/* ============================================================
   8. CONTACT FORM - Client-side validation + simulated send
============================================================ */
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = contactForm.name.value.trim();
    const email   = contactForm.email.value.trim();
    const subject = contactForm.subject.value.trim();
    const message = contactForm.message.value.trim();

    // Basic validation
    if (!name || !email || !subject || !message) {
      shakeForm();
      return;
    }
    if (!isValidEmail(email)) {
      highlightField(contactForm.email);
      return;
    }

    // Simulate form send with loading state
    const btnText    = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');

    btnText.classList.add('hidden');
    btnLoading.classList.remove('hidden');
    submitBtn.disabled = true;

    setTimeout(() => {
      btnText.classList.remove('hidden');
      btnLoading.classList.add('hidden');
      submitBtn.disabled = false;
      contactForm.reset();
      formSuccess.classList.remove('hidden');

      setTimeout(() => {
        formSuccess.classList.add('hidden');
      }, 5000);
    }, 1800);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeForm() {
  const wrapper = document.querySelector('.contact-form-wrapper');
  wrapper.style.animation = 'shake 0.4s ease';
  setTimeout(() => { wrapper.style.animation = ''; }, 400);
}

function highlightField(field) {
  field.style.borderColor = '#e55353';
  field.focus();
  setTimeout(() => { field.style.borderColor = ''; }, 2000);
}

// Shake keyframe
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%       { transform: translateX(-8px); }
  40%       { transform: translateX(8px); }
  60%       { transform: translateX(-4px); }
  80%       { transform: translateX(4px); }
}`;
document.head.appendChild(shakeStyle);

/* ============================================================
   9. BACK TO TOP BUTTON
============================================================ */
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   10. FOOTER YEAR
============================================================ */
const yearEl = document.getElementById('currentYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ============================================================
   11. TECH ORB HOVER - Ripple glow effect
============================================================ */
document.querySelectorAll('.tech-orb').forEach(orb => {
  orb.addEventListener('mouseenter', function () {
    this.style.boxShadow = '0 0 20px rgba(108, 99, 255, 0.5)';
  });
  orb.addEventListener('mouseleave', function () {
    this.style.boxShadow = '';
  });
});

/* ============================================================
   12. SMOOTH SCROLL for anchor links
============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ============================================================
   13. TEACH CARD hover color glow
============================================================ */
const teachCards = document.querySelectorAll('.teach-card');
const cardGlows = {
  0: 'rgba(123,127,181,0.15)',   // CPISM
  1: 'rgba(97,218,251,0.12)',    // DISM
  2: 'rgba(242,145,17,0.12)',    // HDSE-I
  3: 'rgba(77,179,61,0.12)',     // HDSE-II
  4: 'rgba(84,197,248,0.12)',    // ADSE-I
};
teachCards.forEach((card, i) => {
  card.addEventListener('mouseenter', () => {
    card.style.background = `linear-gradient(135deg, #1a2234 0%, ${cardGlows[i] || 'rgba(108,99,255,0.1)'} 100%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});

/* ============================================================
   14. NAVBAR CLOSE ON OUTSIDE CLICK (mobile)
============================================================ */
document.addEventListener('click', (e) => {
  if (
    !navbar.contains(e.target) &&
    navLinksContainer.classList.contains('open')
  ) {
    hamburger.classList.remove('active');
    navLinksContainer.classList.remove('open');
  }
});
