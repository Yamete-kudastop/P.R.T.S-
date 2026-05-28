document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar scroll ──────────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
    // Active immédiatement si la page est déjà scrollée
    if (window.scrollY > 40) navbar.classList.add('scrolled');
  }

  // ── Mobile menu ────────────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
    mobileMenu.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => mobileMenu.classList.remove('open'))
    );
  }

  // ── Particles (hero uniquement) ────────────────────────────────
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [], W, H;
    function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
    resize();
    window.addEventListener('resize', () => { resize(); initParticles(); }, { passive: true });
    class Particle {
      constructor() { this.reset(true); }
      reset(initial) {
        this.x = Math.random() * W;
        this.y = initial ? Math.random() * H : H + 10;
        this.size = Math.random() * 2 + 0.5;
        this.speedY = -(Math.random() * 0.4 + 0.1);
        this.speedX = (Math.random() - 0.5) * 0.2;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.life = 0;
        this.maxLife = Math.random() * 400 + 200;
      }
      update() { this.x += this.speedX; this.y += this.speedY; this.life++; if (this.y < -10 || this.life > this.maxLife) this.reset(false); }
      draw() {
        const fade = Math.sin((this.life / this.maxLife) * Math.PI);
        ctx.globalAlpha = this.opacity * fade;
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = '#c4b5fd'; ctx.fill();
      }
    }
    function initParticles() { particles = Array.from({ length: 90 }, () => new Particle()); }
    initParticles();
    function drawConnections() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.globalAlpha = (1 - dist / 100) * 0.08;
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = '#818cf8'; ctx.lineWidth = 0.5; ctx.stroke();
          }
        }
      }
    }
    function animate() {
      ctx.clearRect(0, 0, W, H);
      drawConnections();
      particles.forEach(p => { p.update(); p.draw(); });
      ctx.globalAlpha = 1;
      requestAnimationFrame(animate);
    }
    animate();
  }

  // ── Scroll reveal ──────────────────────────────────────────────
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));

  // ── Contact form ───────────────────────────────────────────────
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  if (form && successMsg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.form-submit');
      btn.disabled = true;
      btn.querySelector('span').textContent = 'Envoi…';
      setTimeout(() => {
        form.querySelectorAll('input, textarea, select').forEach(el => el.value = '');
        btn.style.display = 'none';
        successMsg.classList.add('show');
        setTimeout(() => {
          successMsg.classList.remove('show');
          btn.style.display = 'inline-flex';
          btn.querySelector('span').textContent = 'Envoyer le message';
          btn.disabled = false;
        }, 5000);
      }, 1200);
    });
  }

  // ── Smooth scroll pour les ancres internes (#section) ──────────
  // Intercepte UNIQUEMENT les liens vers une ancre sur la même page
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const hash = a.getAttribute('href');
      // Ignore les ancres vides ou juste "#"
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── Si la page est chargée avec une ancre dans l'URL (#contact etc.)
  // scroll vers la bonne section après un court délai
  if (window.location.hash) {
    const hash = window.location.hash;
    setTimeout(() => {
      const target = document.querySelector(hash);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 200);
  }

});
