// ============================================
//  PARTICLES (Background Animation)
// ============================================
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

for (let i = 0; i < 80; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.5,
    dx: (Math.random() - 0.5) * 0.4,
    dy: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.6 + 0.2,
    color: Math.random() > 0.5 ? '#a855f7' : '#22d3ee'
  });
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.fill();

    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });

  // Draw lines between close particles
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = '#a855f7';
        ctx.globalAlpha = (1 - dist / 120) * 0.15;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(drawParticles);
}

drawParticles();

// Update canvas size on window resize
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// ============================================
//  TYPING EFFECT
// ============================================
const words = ['MERN Stack Apps.', 'React Frontends.', 'Node.js Backends.', 'WordPress Sites.'];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;
const typedEl = document.getElementById('typed');

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!deleting) {
    typedEl.textContent = currentWord.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      deleting = true;
      setTimeout(typeEffect, 1800);
      return;
    }
  } else {
    typedEl.textContent = currentWord.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, deleting ? 60 : 100);
}

typeEffect();

// ============================================
//  SCROLL REVEAL ANIMATION
// ============================================
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 100);
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => revealObserver.observe(el));

// ============================================
//  SKILL BARS
// ============================================
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.width + '%';
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(el => skillObserver.observe(el));

// ============================================
//  VIDEO MODAL
// ============================================
function openModal(title, driveId, liveUrl, githubUrl) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalVideo').src = 'https://drive.google.com/file/d/' + driveId + '/preview';
  document.getElementById('modalLive').href = liveUrl;
  document.getElementById('modalGithub').href = githubUrl;
  document.getElementById('videoModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('videoModal').classList.remove('active');
  document.getElementById('modalVideo').src = '';
  document.body.style.overflow = '';
}

// Close modal when clicking outside
document.getElementById('videoModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
});

// ============================================
//  CONTACT FORM (Formspree)
// ============================================
async function sendMessage() {
  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const subject = document.getElementById('fsubject').value.trim();
  const message = document.getElementById('fmessage').value.trim();

  if (!name || !email || !message) {
    alert('Please fill in Name, Email and Message!');
    return;
  }

  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.textContent = 'Sending... ⏳';

  try {
    const res = await fetch('https://formspree.io/f/mjgqroon', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ name, email, subject, message })
    });

    if (res.ok) {
      btn.style.display = 'none';
      document.getElementById('formSuccess').style.display = 'block';
      document.getElementById('fname').value = '';
      document.getElementById('femail').value = '';
      document.getElementById('fsubject').value = '';
      document.getElementById('fmessage').value = '';
    } else {
      btn.disabled = false;
      btn.textContent = 'Send Message ✉️';
      alert('Something went wrong. Please email directly: kaneezfatima15078@gmail.com');
    }
  } catch (e) {
    btn.disabled = false;
    btn.textContent = 'Send Message ✉️';
    alert('Network error. Please email directly: kaneezfatima15078@gmail.com');
  }
}