// === ELEMENTS ===
const loadingScreen = document.getElementById('loadingScreen');
const nextBtn       = document.getElementById('nextBtn');
const landing       = document.getElementById('landing');
const mainContent   = document.getElementById('mainContent');

const bgMusic       = document.getElementById('bg-music');
const voiceNote     = document.getElementById('voice-note');
const playMusicBtn  = document.getElementById('playMusic');
const playVoiceBtn  = document.getElementById('playVoice');

// Popup & Secret
const unlockBtn   = document.getElementById('unlockBtn');
const secretInput = document.getElementById('secretInput');
const lovePopup   = document.getElementById('lovePopup');
const wrongCode   = document.getElementById('wrongCode');
const retryBtn    = document.getElementById('retryBtn');
const secretBox   = document.getElementById('secretBox');
const closePopup  = document.getElementById('closePopup');

// Canvas (hearts)
const canvas = document.getElementById('love-canvas');
const ctx    = canvas.getContext('2d');

// ===== TYPED.JS – helper agar tidak dobel & aman urutan load =====
let typedInstance = null;
function startTypedOnce() {
  const target = document.getElementById('typed-text');
  if (!target) return; // elemen belum ada

  // kalau sudah pernah dibuat, destroy dulu biar tidak dobel
  if (typedInstance && typeof typedInstance.destroy === 'function') {
    typedInstance.destroy();
    typedInstance = null;
  }

  // jika library belum kebaca, kasih fallback text
  if (typeof window.Typed === 'undefined') {
    target.textContent = "Semoga hari-harimu penuh cinta dan kebahagiaan 💖";
    return;
  }

  // jalankan di frame berikutnya setelah mainContent kelihatan
  requestAnimationFrame(() => {
    typedInstance = new Typed('#typed-text', {
      strings: [
        "Semoga hari-harimu penuh cinta dan kebahagiaan 💖",
        "Terima kasih telah hadir di dunia ini 🌍",
        "Selamat ulang tahun yang ke-23! 🎂",
        "I love youu kakk 💖",
        "Semoga semua impianmu menjadi kenyataan! 🌟",
        "Kamu adalah bintang yang bersinar di hidupku ⭐",
        "Dari Linda Cantik💖",
        "Special for you! 🎁"
      ],
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 900,
      smartBackspace: true,
      loop: true
    });
  });
}

// === 0) LOADING → LANDING (2s) ===
window.addEventListener('load', () => {
  // show loading for ~2s then reveal landing
  setTimeout(() => {
    loadingScreen.style.display = 'none';
    landing.classList.remove('hidden');
  }, 2000);
});

// === 1) LANDING → MAIN (button) ===
nextBtn.addEventListener('click', async () => {
  landing.classList.add('hidden');
  mainContent.classList.remove('hidden');

  // coba mulai bgMusic (user gesture)
  try {
    await bgMusic.play();
    playMusicBtn.textContent = '⏸ Pause Music';
    playMusicBtn.setAttribute('aria-pressed', 'true');
  } catch (_) {
    playMusicBtn.textContent = '▶ Play Music';
  }

  // MULAI TYPED setelah main tampil (panggil SEKALI saja)
  startTypedOnce();
});

// === MUSIC CONTROLS ===
playMusicBtn.addEventListener('click', async () => {
  if (bgMusic.paused) {
    try { await bgMusic.play(); } catch(_) {}
    playMusicBtn.textContent = '⏸ Pause Music';
    playMusicBtn.setAttribute('aria-pressed', 'true');
  } else {
    bgMusic.pause();
    playMusicBtn.textContent = '▶ Play Music';
    playMusicBtn.setAttribute('aria-pressed', 'false');
  }
});

playVoiceBtn.addEventListener('click', async () => {
  if (voiceNote.paused) {
    try { await voiceNote.play(); } catch(_) {}
    playVoiceBtn.textContent = '⏸ Pause Voice Note';
    playVoiceBtn.setAttribute('aria-pressed', 'true');
  } else {
    voiceNote.pause();
    voiceNote.currentTime = 0; // restart on next play
    playVoiceBtn.textContent = '▶ Play Voice Note';
    playVoiceBtn.setAttribute('aria-pressed', 'false');
  }
});

// === COUNTDOWN (to Aug 24) ===
function updateCountdown() {
  const birthday = new Date(new Date().getFullYear(), 7, 24); // Aug = 7
  const now = new Date();
  if (now > birthday) birthday.setFullYear(birthday.getFullYear() + 1);
  const diff = birthday - now;

  const days    = Math.floor(diff / (1000*60*60*24));
  const hours   = Math.floor((diff / (1000*60*60)) % 24);
  const minutes = Math.floor((diff / (1000*60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  document.getElementById('countdown-timer').innerText =
    `${days}d ${hours}h ${minutes}m ${seconds}s`;
}
setInterval(updateCountdown, 1000);
updateCountdown();

// === SECRET CODE ===
unlockBtn.addEventListener('click', () => {
  const code = secretInput.value.trim();
  if (code === '191219') {
    lovePopup.classList.remove('hidden');
    secretBox.classList.add('hidden');
    wrongCode.classList.add('hidden');
  } else {
    wrongCode.classList.remove('hidden');
    secretBox.classList.add('hidden');
  }
});

retryBtn.addEventListener('click', () => {
  secretBox.classList.remove('hidden');
  wrongCode.classList.add('hidden');
  secretInput.value = '';
  secretInput.focus();
});

closePopup.addEventListener('click', () => {
  lovePopup.classList.add('hidden');
  secretBox.classList.remove('hidden');
});

// === PARTICLES.JS (roses) — visible from the start ===
particlesJS('particles-js', {
  particles: {
    number: { value: 80 },
    color: { value: "#ff4f87" },
    shape: { type: "image", image: { src: "assets/rose.png", width: 100, height: 100 } },
    size: { value: 18, random: true },
    move: { direction: "bottom", speed: 1.6 },
    opacity: { value: 0.6 }
  },
  retina_detect: true
});

// === LOVE HEARTS CANVAS ===
function resizeCanvas(){
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

let hearts = [];
function createHeart() {
  return {
    x: Math.random() * canvas.width,
    y: -10,
    size: 10 + Math.random() * 10,
    speed: 0.8 + Math.random() * 1.8,
    alpha: 0.5 + Math.random() * 0.5,
    swing: Math.random() * 2,
    offset: Math.random() * 100,
  };
}
function drawHeart(x, y, size, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 30, size / 30);
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.moveTo(15, 15);
  ctx.bezierCurveTo(15, 0, 0, 0, 0, 15);
  ctx.bezierCurveTo(0, 30, 30, 30, 30, 15);
  ctx.bezierCurveTo(30, 0, 15, 0, 15, 15);
  ctx.fillStyle = "#ff4f87";
  ctx.fill();
  ctx.restore();
}
function animateHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hearts.forEach((heart, i) => {
    heart.y += heart.speed;
    heart.x += Math.sin((heart.y + heart.offset) * 0.02) * heart.swing;
    drawHeart(heart.x, heart.y, heart.size, heart.alpha);
    if (heart.y > canvas.height + 30) hearts[i] = createHeart();
  });
  requestAnimationFrame(animateHearts);
}
for (let i = 0; i < 24; i++) hearts.push(createHeart());
animateHearts();
