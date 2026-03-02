/* =============================================
   NURFLIX — main.js
   ============================================= */

// ── Login Gate ─────────────────────────────────
(function initLogin() {
  const gate = document.getElementById('loginGate');
  const form = document.getElementById('loginForm');
  const nameIn = document.getElementById('loginName');
  const passIn = document.getElementById('loginPass');
  const errMsg = document.getElementById('loginError');
  const btn = document.getElementById('loginBtn');

  // Accepted credentials (case-insensitive name)
  const VALID_NAME = 'nurfaddilah';
  const VALID_PASS = 'ketikaja123';

  // Particle mini-animation on login canvas
  const lc = document.getElementById('loginParticles');
  const lcc = lc.getContext('2d');
  let lW, lH, lParts = [];
  function resizeLC() {
    lW = lc.width = window.innerWidth;
    lH = lc.height = window.innerHeight;
  }
  resizeLC();
  window.addEventListener('resize', resizeLC, { passive: true });

  for (let i = 0; i < 45; i++) {
    lParts.push({
      x: Math.random() * (lW || 1200),
      y: Math.random() * (lH || 800),
      r: Math.random() * 1.8 + 0.4,
      s: Math.random() * 0.35 + 0.08,
      d: (Math.random() - 0.5) * 0.25,
      a: Math.random() * 0.4 + 0.08,
      c: Math.random() < 0.5 ? 'r' : 'p',
    });
  }
  let loginRAF;
  (function loginLoop() {
    lcc.clearRect(0, 0, lW, lH);
    lParts.forEach(p => {
      lcc.beginPath();
      lcc.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      lcc.fillStyle = p.c === 'r'
        ? `rgba(229,9,20,${p.a})`
        : `rgba(255,107,157,${p.a})`;
      lcc.fill();
      p.y -= p.s;
      p.x += p.d;
      if (p.y < -10) { p.y = lH + 10; p.x = Math.random() * lW; }
    });
    loginRAF = requestAnimationFrame(loginLoop);
  })();

  // Toggle password visibility
  window.togglePassword = function () {
    const isPass = passIn.type === 'password';
    passIn.type = isPass ? 'text' : 'password';
    document.getElementById('togglePass').textContent = isPass ? '🙈' : '👁';
  };

  // Handle login submit
  window.handleLogin = function (e) {
    e.preventDefault();
    const name = nameIn.value.trim();
    const pass = passIn.value.trim();

    // Clear previous error
    errMsg.textContent = '';
    nameIn.classList.remove('error-shake');
    passIn.classList.remove('error-shake');

    // Fake loading for 0.8s
    btn.classList.add('loading');
    btn.disabled = true;

    setTimeout(() => {
      btn.classList.remove('loading');
      btn.disabled = false;

      if (name.toLowerCase() === VALID_NAME && pass === VALID_PASS) {
        // ✅ Correct — slide out
        errMsg.style.color = '#4ade80';
        errMsg.textContent = '✅ Selamat datang, Nurfa! 🎉';
        setTimeout(() => {
          cancelAnimationFrame(loginRAF); // stop login particles
          gate.classList.add('slide-out');
          // After slide animation, hide completely and show main site
          setTimeout(() => {
            gate.classList.add('gone');
            document.body.style.overflow = '';
            // Show splash screen then dismiss it
            const splash = document.getElementById('splash');
            if (splash) {
              splash.classList.add('visible'); // make it display:flex
              setTimeout(() => {
                splash.classList.add('hidden');  // fade out
                setTimeout(() => splash.remove(), 900);
              }, 2000);
            }
          }, 950);
        }, 700);

      } else {
        // ❌ Wrong credentials
        const wrongName = name.toLowerCase() !== VALID_NAME;
        const wrongPass = pass !== VALID_PASS;

        void nameIn.offsetWidth; // force reflow for re-animation
        void passIn.offsetWidth;
        if (wrongName) { nameIn.classList.add('error-shake'); }
        if (wrongPass) { passIn.classList.add('error-shake'); }

        if (!name && !pass) {
          errMsg.textContent = '⚠️ Isi nama dan password dulu ya!';
        } else if (wrongName && wrongPass) {
          errMsg.textContent = '❌ Nama dan password salah. Coba lagi! 😅';
        } else if (wrongName) {
          errMsg.textContent = '❌ Nama salah nih. Cek lagi ya!';
        } else {
          errMsg.textContent = '❌ Password salah. Yuk coba lagi! 🔑';
        }

        setTimeout(() => {
          nameIn.classList.remove('error-shake');
          passIn.classList.remove('error-shake');
        }, 500);
      }
    }, 800);
  };

  // Block scrolling while login is showing
  document.body.style.overflow = 'hidden';
})();

// ── Splash Screen ──────────────────────────────
// (Splash is triggered by login success, not auto-run)



// ── Navbar scroll effect ───────────────────────
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ── Photo data ─────────────────────────────────
const photoSrcs = [
  'photos/WhatsApp Image 2026-03-02 at 23.48.51.jpeg',
  'photos/WhatsApp Image 2026-03-02 at 23.48.53.jpeg',
  'photos/WhatsApp Image 2026-03-02 at 23.48.54.jpeg',
  'photos/WhatsApp Image 2026-03-02 at 23.48.52.jpeg',
  'photos/WhatsApp Image 2026-03-02 at 23.48.43.jpeg',
  'photos/WhatsApp Image 2026-03-02 at 23.48.41.jpeg',
  'photos/WhatsApp Image 2026-03-02 at 23.48.52 (1).jpeg',
  'photos/WhatsApp Image 2026-03-02 at 23.48.52 (2).jpeg',
  'photos/WhatsApp Image 2026-03-02 at 23.48.53 (1).jpeg',
  'photos/WhatsApp Image 2026-03-02 at 23.48.53 (2).jpeg',
  'photos/WhatsApp Image 2026-03-02 at 23.48.54 (1).jpeg',
  'photos/WhatsApp Image 2026-03-02 at 23.48.54 (2).jpeg',
  'photos/WhatsApp Image 2026-03-02 at 23.48.55.jpeg',
];

// ── Lightbox ───────────────────────────────────
let currentPhotoIndex = 0;
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lbCounter = document.getElementById('lbCounter');

function openPhoto(index) {
  currentPhotoIndex = index;
  updateLightbox();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function updateLightbox() {
  const src = photoSrcs[currentPhotoIndex];
  lightboxImg.src = src;
  lbCounter.textContent = `${currentPhotoIndex + 1} / ${photoSrcs.length}`;
}

function closeLightbox(e) {
  if (e && e.target !== lightbox) return;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function lightboxNav(dir, e) {
  if (e) e.stopPropagation();
  currentPhotoIndex = (currentPhotoIndex + dir + photoSrcs.length) % photoSrcs.length;
  updateLightbox();
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'ArrowLeft') lightboxNav(-1, null);
  if (e.key === 'ArrowRight') lightboxNav(1, null);
  if (e.key === 'Escape') closeLightbox(null);
});

// ── Birthday Message Modal ─────────────────────
const messageModal = document.getElementById('messageModal');

function openMessage() {
  messageModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  launchConfetti();
}

function closeMessage(e) {
  if (e && e.target !== messageModal) return;
  messageModal.classList.remove('open');
  document.body.style.overflow = '';
  document.getElementById('confettiArea').innerHTML = '';
}

// ── Confetti ───────────────────────────────────
function launchConfetti() {
  const area = document.getElementById('confettiArea');
  area.innerHTML = '';
  const colors = ['#e50914', '#f5c518', '#ff6b9d', '#ffffff', '#ff9de2', '#ffb347'];
  const emojis = ['🎉', '🎊', '🎈', '⭐', '🌸', '💕', '✨', '🎂'];

  for (let i = 0; i < 50; i++) {
    const piece = document.createElement('div');
    const isEmoji = Math.random() < 0.3;

    if (isEmoji) {
      piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      piece.style.cssText = `
        position: absolute;
        left: ${Math.random() * 100}%;
        top: -30px;
        font-size: ${10 + Math.random() * 16}px;
        animation: confettiFall ${2 + Math.random() * 3}s linear ${Math.random() * 2}s forwards;
        pointer-events: none;
      `;
    } else {
      piece.style.cssText = `
        position: absolute;
        left: ${Math.random() * 100}%;
        top: -10px;
        width: ${6 + Math.random() * 8}px;
        height: ${6 + Math.random() * 8}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        animation: confettiFall ${2 + Math.random() * 3}s linear ${Math.random() * 2}s forwards;
        pointer-events: none;
        opacity: 0.9;
      `;
    }
    area.appendChild(piece);
  }

  // Inject keyframes once
  if (!document.getElementById('confettiStyles')) {
    const style = document.createElement('style');
    style.id = 'confettiStyles';
    style.textContent = `
      @keyframes confettiFall {
        0%   { transform: translateY(0) rotate(0deg) translateX(0); opacity: 1; }
        50%  { transform: translateY(200px) rotate(180deg) translateX(${Math.random() > 0.5 ? '' : '-'}20px); opacity: 0.8; }
        100% { transform: translateY(500px) rotate(360deg) translateX(${Math.random() > 0.5 ? '' : '-'}40px); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}

// ── Trending Row Scroll ────────────────────────
function scrollRow(dir) {
  const track = document.getElementById('rowTrack');
  track.scrollBy({ left: dir * 680, behavior: 'smooth' });
}

// ── Particle System ────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H + H;
      this.size = Math.random() * 2 + 0.5;
      this.speed = Math.random() * 0.4 + 0.1;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.drift = (Math.random() - 0.5) * 0.3;
      const r = Math.random();
      if (r < 0.5) this.color = `rgba(229,9,20,${this.alpha})`;
      else if (r < 0.75) this.color = `rgba(255,107,157,${this.alpha})`;
      else this.color = `rgba(255,255,255,${this.alpha * 0.4})`;
    }
    update() {
      this.y -= this.speed;
      this.x += this.drift;
      if (this.y < -10) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }

  for (let i = 0; i < 70; i++) {
    const p = new Particle();
    p.y = Math.random() * H; // spread initial positions
    particles.push(p);
  }

  let raf;
  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    raf = requestAnimationFrame(loop);
  }
  loop();

  // Pause particles when tab hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else loop();
  });
})();

// ── Scroll reveal for wish cards ───────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.animationPlayState = 'running';
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.wish-card').forEach(card => {
  card.style.animationPlayState = 'paused';
  observer.observe(card);
});

// ── Easter egg: heart cursor trail ─────────────
const hearts = [];
document.addEventListener('mousemove', (e) => {
  if (Math.random() > 0.15) return;
  const heart = document.createElement('div');
  heart.textContent = ['💕', '✨', '🌸', '⭐', '💖'][Math.floor(Math.random() * 5)];
  heart.style.cssText = `
    position:fixed;left:${e.clientX}px;top:${e.clientY}px;
    font-size:${10 + Math.random() * 10}px;pointer-events:none;
    z-index:9999;transition:all 1.2s ease;transform:translateY(0);opacity:1;
  `;
  document.body.appendChild(heart);
  requestAnimationFrame(() => {
    heart.style.transform = `translateY(-${40 + Math.random() * 30}px) scale(0)`;
    heart.style.opacity = '0';
  });
  setTimeout(() => heart.remove(), 1300);
});
