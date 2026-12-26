// ================= WEB AUDIO API SOUND ENGINE =================
let audioCtx = null;
let isMuted = false;
let celebrationActive = false;
let musicInterval = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  updateSoundButton();
}

function updateSoundButton() {
  const btn = document.getElementById('soundBtn');
  if (audioCtx && audioCtx.state === 'running' && !isMuted) {
    btn.innerText = "🔊 Sound: ON";
  } else {
    btn.innerText = "🔇 Sound: OFF";
  }
}

function toggleSound() {
  if (!audioCtx) {
    initAudio();
    isMuted = false;
  } else {
    isMuted = !isMuted;
    if (!isMuted && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }
  updateSoundButton();
}

document.body.addEventListener('pointerdown', () => {
  if (!audioCtx) initAudio();
  else if (audioCtx.state === 'suspended' && !isMuted) audioCtx.resume();
  updateSoundButton();
}, { once: true });

// 1. Warning Siren / Beep Sound
function playWarningBeep() {
  if (!audioCtx || isMuted || audioCtx.state !== 'running') return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(880, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.22);

  gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.24);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.25);
}

// 2. Explosion / Firework Dhamaka Sound
function playExplosionSound(volume = 0.35) {
  if (!audioCtx || isMuted || audioCtx.state !== 'running') return;
  const bufferSize = audioCtx.sampleRate * 0.6;
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.14));
  }

  const noise = audioCtx.createBufferSource();
  noise.buffer = buffer;

  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(750, audioCtx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.5);

  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(volume, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.55);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  noise.start();
}

// 3. New Year Celebration Melody
function startCelebrationMusic() {
  const notes = [
    { f: 261.63, d: 0.4 },
    { f: 349.23, d: 0.6 },
    { f: 349.23, d: 0.3 },
    { f: 349.23, d: 0.4 },
    { f: 440.00, d: 0.5 },
    { f: 392.00, d: 0.6 },
    { f: 349.23, d: 0.3 },
    { f: 392.00, d: 0.4 },
    { f: 440.00, d: 0.5 },
    { f: 349.23, d: 0.4 },
    { f: 349.23, d: 0.4 },
    { f: 440.00, d: 0.4 },
    { f: 523.25, d: 0.5 },
    { f: 587.33, d: 1.0 }
  ];
  let step = 0;

  musicInterval = setInterval(() => {
    if (!audioCtx || isMuted || audioCtx.state !== 'running') return;
    const note = notes[step % notes.length];
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(note.f, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.14, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + note.d);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + note.d);
    step++;
  }, 450);
}

// ================= LIVE 2027 COUNTDOWN TIMER =================
const targetDate = new Date("January 1, 2027 00:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance <= 0) {
    document.getElementById("countdownBox").innerHTML = 
      `<div class="celebrate-live-msg">🎉 Swagat Hai Naya Saal 2027! 🎉</div>`;
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = String(days).padStart(2, '0');
  document.getElementById("hours").innerText = String(hours).padStart(2, '0');
  document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
  document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ================= URL & SHARE LOGIC =================
const urlParams = new URLSearchParams(window.location.search);
const sender = urlParams.get('from');
if (sender) {
  document.getElementById('displaySender').innerText = sender;
}

function updateName() {
  initAudio();
  const name = document.getElementById('nameInput').value.trim();
  if (name) {
    document.getElementById('displaySender').innerText = name;
    const newUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?from=' + encodeURIComponent(name);
    window.history.pushState({ path: newUrl }, '', newUrl);
    launchFirework(window.innerWidth / 2, window.innerHeight / 3, true);
  } else {
    alert("Kripya pehle apna naam likhein!");
  }
}

function shareOnWhatsApp() {
  const currentName = document.getElementById('displaySender').innerText;
  const shareUrl = window.location.href;
  const message = `🚨 *2026 Khatam! 2027 Shuru!* 🎆\n*${currentName}* ne aapke liye khaas New Year surprise bheja hai, abhi dekhein 👇\n${shareUrl}`;
  window.open(`https://whatsapp.com{encodeURIComponent(message)}`, '_blank');
}

// ================= FIREWORKS ANIMATION =================
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const particles = [];
const colors = ['#ff0043', '#14fc56', '#1e7fff', '#e60aff', '#ffbf36', '#ffffff'];

class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6 + 1.5;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.alpha = 1;
    this.decay = Math.random() * 0.02 + 0.012;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.04;
    this.alpha -= this.decay;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2.8, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  }
}

function launchFirework(x, y, withSound = true) {
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 55; i++) {
    particles.push(new Particle(x, y, color));
  }
  if (withSound) {
    playExplosionSound(0.22);
  }
}

window.addEventListener('click', (e) => {
  if (celebrationActive) {
    launchFirework(e.clientX, e.clientY, true);
  }
});

function animate() {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].draw();
    if (particles[i].alpha <= 0) {
      particles.splice(i, 1);
    }
  }
  requestAnimationFrame(animate);
}
animate();

// ================= SEQUENCE CONTROLLER =================
initAudio();

const warningBeepInterval = setInterval(() => {
  if (!celebrationActive) {
    playWarningBeep();
  } else {
    clearInterval(warningBeepInterval);
  }
}, 450);

setTimeout(() => {
  document.getElementById('warningStatus').innerText = "⚠️ 2026 SELF-DESTRUCTING...";
}, 1800);

setTimeout(() => {
  clearInterval(warningBeepInterval);
  const warningScreen = document.getElementById('warning-screen');
  const card = document.getElementById('celebrationCard');
  
  warningScreen.classList.add('expose-out');
  playExplosionSound(0.55);
  
  celebrationActive = true;
  card.classList.add('show');
  startCelebrationMusic();

  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      launchFirework(
        Math.random() * canvas.width,
        Math.random() * (canvas.height * 0.6),
        i % 2 === 0
      );
    }, i * 220);
  }

  setInterval(() => {
    const x = Math.random() * canvas.width;
    const y = Math.random() * (canvas.height * 0.6);
    launchFirework(x, y, true);
  }, 950);

  setTimeout(() => {
    warningScreen.style.display = 'none';
  }, 650);

}, 3400);
