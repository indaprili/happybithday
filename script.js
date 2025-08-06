// script.js

// Landing Page - Next button
const nextBtn = document.getElementById("nextBtn");
const landing = document.getElementById("landing");
const mainContent = document.getElementById("mainContent");

nextBtn.addEventListener("click", () => {
  landing.classList.add("hidden");
  mainContent.classList.remove("hidden");
});

// Countdown to next birthday (24 August)
function updateCountdown() {
  const birthday = new Date(new Date().getFullYear(), 7, 24); // 7 = August
  const now = new Date();
  if (now > birthday) birthday.setFullYear(birthday.getFullYear() + 1);
  const diff = birthday - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  document.getElementById("countdown-timer").innerText = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}
setInterval(updateCountdown, 1000);
updateCountdown();

// Secret Code Logic
const unlockBtn = document.getElementById("unlockBtn");
const secretInput = document.getElementById("secretInput");
const lovePopup = document.getElementById("lovePopup");
const wrongCode = document.getElementById("wrongCode");
const retryBtn = document.getElementById("retryBtn");
const secretBox = document.getElementById("secretBox");

unlockBtn.addEventListener("click", () => {
  const code = secretInput.value.trim();
  if (code === "191219") {
    lovePopup.classList.remove("hidden");
    secretBox.classList.add("hidden");
    wrongCode.classList.add("hidden");
  } else {
    wrongCode.classList.remove("hidden");
    secretBox.classList.add("hidden");
  }
});

retryBtn.addEventListener("click", () => {
  secretBox.classList.remove("hidden");
  wrongCode.classList.add("hidden");
  secretInput.value = "";
});

// Close popup
const closePopup = document.getElementById("closePopup");
closePopup.addEventListener("click", () => {
  lovePopup.classList.add("hidden");
  secretBox.classList.remove("hidden");
});

// === TYPED.JS - Ucapan Ketik ===
new Typed('#typed-text', {
  strings: [
    "Semoga hari-harimu penuh cinta dan kebahagiaan 💖",
    "Terima kasih telah hadir di dunia ini 🌍",
    "Selamat ulang tahun yang ke-23! 🎂"
  ],
  typeSpeed: 50,
  backSpeed: 30,
  loop: true
});

// === PARTICLES.JS - Mawar Merah ===
particlesJS('particles-js', {
  particles: {
    number: { value: 80 },
    color: { value: "#ff4f87" },
    shape: {
      type: "image",
      image: {
        src: "assets/rose.png",
        width: 100,
        height: 100
      }
    },
    size: { value: 20, random: true },
    move: {
      direction: "bottom",
      speed: 2
    },
    opacity: { value: 0.6 }
  },
  retina_detect: true
});

// === LOVE FALLING ANIMATION 💕 ===
const canvas = document.getElementById('love-canvas');
const ctx = canvas.getContext('2d');
let hearts = [];

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

function createHeart() {
  return {
    x: Math.random() * canvas.width,
    y: -10,
    size: 10 + Math.random() * 10,
    speed: 1 + Math.random() * 2,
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

for (let i = 0; i < 20; i++) hearts.push(createHeart());
animateHearts();
