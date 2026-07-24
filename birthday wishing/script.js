const loader = document.getElementById('loader');
const countdown = document.getElementById('countdown');
const openSurpriseBtn = document.getElementById('openSurpriseBtn');
const giftBox = document.getElementById('giftBox');
const cakeWrap = document.getElementById('cakeWrap');
const blowCandlesBtn = document.getElementById('blowCandlesBtn');
const wishMessage = document.getElementById('wishMessage');
const celebrateBtn = document.getElementById('celebrateBtn');
const finalMessage = document.getElementById('finalMessage');
const musicToggle = document.getElementById('musicToggle');
const muteToggle = document.getElementById('muteToggle');
const volumeRange = document.getElementById('volumeRange');
const birthdayMusic = document.getElementById('birthdayMusic');
const fireworksCanvas = document.getElementById('fireworksCanvas');
const confettiCanvas = document.getElementById('confettiCanvas');
const revealTexts = document.querySelectorAll('.reveal-text');
const revealSections = document.querySelectorAll('.reveal');

function startLoader() {
  let count = 3;
  countdown.textContent = count;
  const interval = setInterval(() => {
    count -= 1;
    countdown.textContent = count;
    if (count <= 0) {
      clearInterval(interval);
      loader.classList.add('hidden');
    }
  }, 700);
}

function typeWriter() {
  const text = 'May your life always be filled with happiness, success, peace, and endless smiles.';
  const typewriter = document.getElementById('typewriter');
  let index = 0;

  function tick() {
    typewriter.textContent = text.slice(0, index);
    index += 1;
    if (index <= text.length) {
      setTimeout(tick, 55);
    }
  }

  tick();
}

function setMusicState() {
  birthdayMusic.volume = Number(volumeRange.value);
  if (birthdayMusic.paused) {
    musicToggle.textContent = '▶ Play';
  } else {
    musicToggle.textContent = '❚❚ Pause';
  }
}

function activateMusic() {
  birthdayMusic.volume = Number(volumeRange.value);
  birthdayMusic.play().catch(() => {
    console.log('Autoplay is blocked until the user interacts more.');
  });
  setMusicState();
}

function openGiftSurprise() {
  giftBox.classList.add('opened');
  cakeWrap.classList.add('show');
  activateMusic();
  launchBurst('confetti', 120);
  launchBurst('fireworks', 16);
}

function extinguishCandles() {
  document.querySelector('.cake').classList.add('off');
  blowCandlesBtn.classList.add('hidden');
  wishMessage.classList.remove('hidden');
  launchBurst('fireworks', 25);
  launchBurst('confetti', 160);
  birthdayMusic.play().catch(() => {});
}

function revealOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.14 });

  revealSections.forEach((section) => observer.observe(section));

  const textObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });

  revealTexts.forEach((text) => textObserver.observe(text));
}

function launchBurst(kind, count) {
  const canvas = kind === 'fireworks' ? fireworksCanvas : confettiCanvas;
  const ctx = canvas.getContext('2d');
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;

  const particles = [];
  for (let i = 0; i < count; i += 1) {
    const color = kind === 'fireworks'
      ? `hsl(${Math.random() * 360}, 100%, 70%)`
      : ['#ff8dc4', '#ffd166', '#ffffff', '#b59eff'][Math.floor(Math.random() * 4)];

    particles.push({
      x: width * Math.random(),
      y: height * (0.35 + Math.random() * 0.4),
      vx: (Math.random() - 0.5) * (kind === 'fireworks' ? 8 : 6),
      vy: (Math.random() - 0.5) * (kind === 'fireworks' ? 8 : 6),
      size: kind === 'fireworks' ? 3 + Math.random() * 3 : 3 + Math.random() * 4,
      color,
      life: 40 + Math.random() * 35,
      opacity: 1
    });
  }

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += kind === 'fireworks' ? 0.015 : 0.02;
      particle.life -= 1;
      particle.opacity *= 0.98;

      ctx.beginPath();
      ctx.fillStyle = particle.color;
      ctx.globalAlpha = particle.opacity;
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();

      if (particle.life <= 0) {
        particles.splice(index, 1);
      }
    });

    if (particles.length > 0) {
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, width, height);
    }
  };

  draw();
}

function celebrate() {
  finalMessage.classList.remove('hidden');
  launchBurst('fireworks', 40);
  launchBurst('confetti', 220);
  activateMusic();
}

window.addEventListener('load', () => {
  startLoader();
  typeWriter();
  revealOnScroll();
  setMusicState();
});

openSurpriseBtn.addEventListener('click', openGiftSurprise);
giftBox.addEventListener('click', openGiftSurprise);
giftBox.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openGiftSurprise();
  }
});
blowCandlesBtn.addEventListener('click', extinguishCandles);
celebrateBtn.addEventListener('click', celebrate);
musicToggle.addEventListener('click', () => {
  if (birthdayMusic.paused) {
    birthdayMusic.play().catch(() => {});
  } else {
    birthdayMusic.pause();
  }
  setMusicState();
});
muteToggle.addEventListener('click', () => {
  birthdayMusic.muted = !birthdayMusic.muted;
  muteToggle.textContent = birthdayMusic.muted ? 'Unmute' : 'Mute';
});
volumeRange.addEventListener('input', () => {
  birthdayMusic.volume = Number(volumeRange.value);
});

window.addEventListener('resize', () => {
  fireworksCanvas.width = window.innerWidth;
  fireworksCanvas.height = window.innerHeight;
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
});
