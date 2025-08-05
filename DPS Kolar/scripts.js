// scripts.js

// ========== Preloader ==========
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  preloader.style.opacity = '0';
  setTimeout(() => preloader.style.display = 'none', 500);
});

// ========== GSAP Animations ==========
gsap.registerPlugin(ScrollTrigger);

// Hero text animation
gsap.from('.animated-text', {
  duration: 1.5,
  y: -50,
  opacity: 0,
  ease: 'power3.out',
});

// Reveal sections on scroll
document.querySelectorAll('section').forEach(section => {
  gsap.from(section, {
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power2.out'
  });
});

// Hover effect for academic blocks
document.querySelectorAll('.level').forEach(level => {
  level.addEventListener('mouseenter', () => {
    gsap.to(level, { scale: 1.05, duration: 0.3 });
  });
  level.addEventListener('mouseleave', () => {
    gsap.to(level, { scale: 1.0, duration: 0.3 });
  });
});

// ========== Animated Counters ==========
const counters = document.querySelectorAll('.counter');
const speed = 200;

counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-count');
    const count = +counter.innerText;
    const inc = Math.ceil(target / speed);
    if (count < target) {
      counter.innerText = count + inc;
      setTimeout(updateCount, 10);
    } else {
      counter.innerText = target;
    }
  };
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      updateCount();
      observer.disconnect();
    }
  }, { threshold: 1 });
  observer.observe(counter);
});

// ========== Typewriter Effect ==========
const motto = document.getElementById('motto');
if (motto) {
  const typewriter = new Typewriter(motto, {
    loop: true,
    delay: 75
  });
  typewriter
    .typeString('Excellence in Education')
    .pauseFor(1000)
    .deleteAll()
    .typeString('Holistic Student Development')
    .pauseFor(1000)
    .start();
}

// ========== Filterable Gallery ==========
const filterButtons = document.querySelectorAll('.filters button');
const images = document.querySelectorAll('.image-grid img');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');
    images.forEach(img => {
      const category = img.getAttribute('data-category');
      if (filter === 'all' || filter === category) {
        img.style.display = 'block';
      } else {
        img.style.display = 'none';
      }
    });
  });
});

// ========== Back to Top Button ==========
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTop.style.display = 'block';
  } else {
    backToTop.style.display = 'none';
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== Contact Form Validation ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    alert('Thank you! Your message has been sent.');
    contactForm.reset();
  });
}

document.querySelectorAll('.image-grid img').forEach(img => {
  img.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.id = 'lightbox';
    overlay.innerHTML = `<img src="${img.src}" alt="${img.alt}"><span id="close">&times;</span>`;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', () => overlay.remove());
  });
});