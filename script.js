/* ═══════════════════════════════════════════
   PARALILINK - JAVASCRIPT
   ═══════════════════════════════════════════ */

// ────────── SCROLL REVEAL OBSERVER ──────────
// Triggers animations when elements scroll into view

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

// Observe all elements with reveal classes
const revealElements = document.querySelectorAll('.reveal, .card-anim, .slide-in, .pop-in');
revealElements.forEach(el => observer.observe(el));

// ────────── SMOOTH SCROLL FOR NAVIGATION ──────────
// Already handled by CSS scroll-behavior: smooth

// ────────── OPTIONAL: ACTIVE NAVIGATION STATE ──────────
// Highlights the active section in navigation as user scrolls

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (window.scrollY >= (sectionTop - 200)) {
      currentSection = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav);

// ────────── OPTIONAL: STATS COUNTER ANIMATION ──────────
// Animates numbers counting up when stats bar comes into view

function animateCounter(element, target, duration = 2000, suffix = '') {
  let current = 0;
  const increment = target / (duration / 16); // ~60fps
  
  const updateCounter = () => {
    current += increment;
    if (current < target) {
      element.textContent = Math.floor(current) + suffix;
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target + suffix;
    }
  };
  
  updateCounter();
}

// Example usage - uncomment if you want number animation
/*
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      statsObserver.disconnect();
      // Add counter animations here if needed
      // animateCounter(document.querySelector('.stat-number'), 35, 2000, 'M+');
    }
  });
}, { threshold: 0.5 });

const statsBar = document.querySelector('.stats-bar');
if (statsBar) statsObserver.observe(statsBar);
*/

// ────────── MOBILE MENU TOGGLE ──────────
// Add this if you want to create a mobile hamburger menu

function createMobileMenu() {
  const nav = document.querySelector('nav');
  const navLinks = document.querySelector('.nav-links');
  
  // Create hamburger button
  const hamburger = document.createElement('button');
  hamburger.classList.add('hamburger');
  hamburger.innerHTML = '☰';
  hamburger.style.cssText = `
    display: none;
    background: none;
    border: none;
    color: white;
    font-size: 2rem;
    cursor: pointer;
  `;
  
  // Add to nav
  nav.appendChild(hamburger);
  
  // Toggle menu on click
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
  });
  
  // Show hamburger on mobile
  const mediaQuery = window.matchMedia('(max-width: 768px)');
  const handleMediaChange = (e) => {
    if (e.matches) {
      hamburger.style.display = 'block';
    } else {
      hamburger.style.display = 'none';
      navLinks.classList.remove('mobile-open');
    }
  };
  
  mediaQuery.addListener(handleMediaChange);
  handleMediaChange(mediaQuery);
}

// Uncomment to enable mobile menu
// createMobileMenu();

// ────────── CONSOLE MESSAGE ──────────
console.log('%c🌾 ParaliLink', 'font-size: 24px; color: #2d7a4f; font-weight: bold;');
console.log('%cTurning Farm Waste into Rural Wealth', 'font-size: 14px; color: #4a6050;');
console.log('%cBuilt with sustainable code ♻️', 'font-size: 12px; color: #666;');
