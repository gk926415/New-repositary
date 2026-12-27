// =========================================================================
// 🔐 ADMIN SETTINGS: SIRF AAP YAHAN SE ID AUR PASSWORD CHANGE KAR SAKTE HAIN
// =========================================================================
const SECRET_ID = "admin2027";       // <-- Apna pasandida ID yahan likhein
const SECRET_PASS = "happy2027";     // <-- Apna pasandida Password yahan likhein
// =========================================================================

const loginForm = document.getElementById('login-form');
const loginSection = document.getElementById('login-section');
const celebrationSection = document.getElementById('celebration-section');
const errorMsg = document.getElementById('error-msg');
const loginCard = document.getElementById('login-card');
const musicToggleBtn = document.getElementById('music-toggle-btn');

let bgMusicInterval = null;
let bgMusicStopTimeout = null;
let audioCtx = null;
let isMusicPlaying = false;

// URL se Sender ka naam check karein aur Login Countdown start karein
window.addEventListener('DOMContentLoaded', () => {
    startNewYearCountdown();

    const urlParams = new URLSearchParams(window.location.search);
    const senderName = urlParams.get('from');

    if (senderName && senderName.trim() !== "") {
        const cleanName = senderName.trim();
        
        const loginHint = document.getElementById('login-sender-hint');
        loginHint.innerHTML = `🎁 <b>${escapeHTML(cleanName)}</b> ने आपके लिए 2027 की खास शुभकामना भेजी है!`;
        loginHint.style.display = "block";

        const banner = document.getElementById('sender-banner');
        const nameSpan = document.getElementById('display-sender-name');
        nameSpan.textContent = cleanName;
        banner.style.display = "inline-block";
    }
});

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, tag => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[tag]));
}

// WhatsApp Share Function
function shareOnWhatsApp() {
    const nameInput = document.getElementById('senderNameInput').value.trim();
    if (nameInput === "") {
        alert("पहले अपना नाम लिखें ताकि शुभकामना में आपका नाम दिखे!");
        document.getElementById('senderNameInput').focus();
        return;
    }

    const baseUrl = window.location.origin + window.location.pathname;
    const shareUrl = `${baseUrl}?from=${encodeURIComponent(nameInput)}`;
    const message = `✨ *${nameInput}* ने आपको *नववर्ष 2027 (Happy New Year 2027)* की खास शुभकामना भेजी है! 🎆🥂\n\nदेखने के लिए नीचे दिए गए लिंक पर क्लिक करें 👇\n${shareUrl}`;
    const whatsappUrl = `https://whatsapp.com{encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Show/Hide Password
function togglePassword() {
    const passInput = document.getElementById('userPass');
    passInput.type = passInput.type === 'password' ? 'text' : 'password';
}

// Login Check
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const enteredId = document.getElementById('userId').value.trim();
    const enteredPass = document.getElementById('userPass').value.trim();

    if (enteredId === SECRET_ID && enteredPass === SECRET_PASS) {
        errorMsg.textContent = "";
        loginSection.style.opacity = "0";
        loginSection.style.transform = "scale(0.9)";
        
        setTimeout(() => {
            loginSection.style.display = "none";
            celebrationSection.style.display = "flex";
            startFireworks();
            startBackgroundMusic(15000);
        }, 500);
    } else {
        errorMsg.textContent = "❌ गलत ID या Password! दोबारा प्रयास करें।";
        loginCard.classList.remove('shake');
        void loginCard.offsetWidth;
        loginCard.classList.add('shake');
    }
});

// ================= NEW YEAR 2027 LIVE COUNTDOWN (BOTH PAGES) =================
function startNewYearCountdown() {
    const targetDate = new Date("January 1, 2027 00:00:00").getTime();

    function updateTimer() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance <= 0) {
            const msgHTML = `<div style="font-size:1.1rem; font-weight:800; color:#ffd700; text-shadow:0 0 12px #ff0055;">🎉 नववर्ष 2027 का स्वागत है! 🎉</div>`;
            document.getElementById('login-countdown-box').innerHTML = msgHTML;
            document.getElementById('ny-countdown-wrapper').innerHTML = msgHTML;
            return;
        }

        const days = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, '0');
        const hours = String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
        const mins = String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
        const secs = String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, '0');

        document.getElementById('login-cd-days').textContent = days;
        document.getElementById('login-cd-hours').textContent = hours;
        document.getElementById('login-cd-mins').textContent = mins;
        document.getElementById('login-cd-secs').textContent = secs;

        document.getElementById('cd-days').textContent = days;
        document.getElementById('cd-hours').textContent = hours;
        document.getElementById('cd-mins').textContent = mins;
        document.getElementById('cd-secs').textContent = secs;
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

// Manual Logout / Lock Function
function logout() {
    stopBackgroundMusic();
    stopFireworks();

    celebrationSection.style.display = "none";
    loginSection.style.display = "block";
    setTimeout(() => {
        loginSection.style.opacity = "1";
        loginSection.style.transform = "scale(1)";
    }, 50);

    document.getElementById('userId').value = "";
    document.getElementById('userPass').value = "";
}

// ================= PLAY / PAUSE MUSIC TOGGLE =================
function toggleMusic() {
    if (isMusicPlaying) {
        stopBackgroundMusic();
    } else {
        startBackgroundMusic(15000);
    }
}

// ================= 15-SECOND CELEBRATION BACKGROUND MUSIC =================
function startBackgroundMusic(durationMs = 15000) {
    stopBackgroundMusic();
    try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        isMusicPlaying = true;
        musicToggleBtn.textContent = "🔊 Pause Music";

        const melody = [
            { freq: 392.00, dur: 0.35 },
            { freq: 523.25, dur: 0.50 },
            { freq: 523.25, dur: 0.25 },
            { freq: 523.25, dur: 0.45 },
            { freq: 659.25, dur: 0.45 },
            { freq: 587.33, dur: 0.35 },
            { freq: 523.25, dur: 0.25 },
            { freq: 587.33, dur: 0.45 },
            { freq: 659.25, dur: 0.45 },
            { freq: 523.25, dur: 0.45 },
            { freq: 523.25, dur: 0.35 },
            { freq: 659.25, dur: 0.35 },
            { freq: 783.99, dur: 0.55 },
            { freq: 880.00, dur: 0.70 }
        ];

        let noteIndex = 0;

        function playNextNote() {
            if (!audioCtx || audioCtx.state === 'closed') return;
            const note = melody[noteIndex % melody.length];
            
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(note.freq, audioCtx.currentTime);
            
            gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + note.dur);
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.start();
            osc.stop(audioCtx.currentTime + note.dur);
            
            noteIndex++;
        }

        playNextNote();
        bgMusicInterval = setInterval(playNextNote, 360);

        bgMusicStopTimeout = setTimeout(() => {
            stopBackgroundMusic();
        }, durationMs);
    } catch (err) {
        console.log("Audio blocked or unsupported:", err);
        isMusicPlaying = false;
        musicToggleBtn.textContent = "🔇 Play Music";
    }
}

function stopBackgroundMusic() {
    isMusicPlaying = false;
    if (musicToggleBtn) {
        musicToggleBtn.textContent = "🔇 Play Music";
    }
    if (bgMusicStopTimeout) {
        clearTimeout(bgMusicStopTimeout);
        bgMusicStopTimeout = null;
    }
    if (bgMusicInterval) {
        clearInterval(bgMusicInterval);
        bgMusicInterval = null;
    }
    if (audioCtx && audioCtx.state !== 'closed') {
        audioCtx.close().catch(() => {});
        audioCtx = null;
    }
}

// ================= FIREWORKS & TAP-TO-BURST ANIMATION =================
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');
let fireworks = [];
let particles = [];
let animationId;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Firework {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.targetY = Math.random() * (canvas.height * 0.45) + 50;
        this.speed = Math.random() * 3 + 5;
        this.angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.2;
        this.vx = Math.cos(this.angle) * this.speed;
        this.vy = Math.sin(this.angle) * this.speed;
        this.hue = Math.floor(Math.random() * 360);
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.y <= this.targetY) {
            this.explode();
            return false;
        }
        return true;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${this.hue}, 100%, 60%)`;
        ctx.fill();
    }
    explode() {
        createBurst(this.x, this.y, this.hue, 70, 6);
    }
}

class Particle {
    constructor(x, y, hue, maxSpeed = 6) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * maxSpeed + 1.2;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.gravity = 0.07;
        this.friction = 0.96;
        this.alpha = 1;
        this.decay = Math.random() * 0.014 + 0.009;
        this.hue = hue + (Math.random() * 40 - 20);
        this.size = Math.random() * 2 + 1.8;
    }
    update() {
        this.vx *= this.friction;
        this.vy *= this.friction;
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
        return this.alpha > 0;
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${this.hue}, 100%, 60%)`;
        ctx.fill();
        ctx.restore();
    }
}

function createBurst(x, y, hue, count = 70, maxSpeed = 6) {
    for (let i = 0; i < count; i++) {
        particles.push(new Particle(x, y, hue, maxSpeed));
    }
}

function triggerTapBurst(clientX, clientY) {
    const hue1 = Math.floor(Math.random() * 360);
    const hue2 = (hue1 + 60) % 360;
    createBurst(clientX, clientY, hue1, 80, 8.5);
    createBurst(clientX, clientY, hue2, 40, 4.5);
}

celebrationSection.addEventListener('click', function(e) {
    if (e.target.closest('button') || e.target.closest('input') || e.target.closest('.share-box')) {
        return;
    }
    triggerTapBurst(e.clientX, e.clientY);
});

celebrationSection.addEventListener('touchstart', function(e) {
    if (e.target.closest('button') || e.target.closest('input') || e.target.closest('.share-box')) {
        return;
    }
    if (e.touches && e.touches.length > 0) {
        for (let i = 0; i < e.touches.length; i++) {
            triggerTapBurst(e.touches[i].clientX, e.touches[i].clientY);
        }
    }
}, { passive: true });

function animateFireworks() {
    ctx.fillStyle = 'rgba(3, 3, 8, 0.2)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.08) {
        fireworks.push(new Firework());
    }

    fireworks = fireworks.filter(fw => {
        fw.draw();
        return fw.update();
    });

    particles = particles.filter(p => {
        p.draw();
        return p.update();
    });

    animationId = requestAnimationFrame(animateFireworks);
}

function startFireworks() {
    fireworks = [];
    particles = [];
    for(let i = 0; i < 5; i++) {
        setTimeout(() => fireworks.push(new Firework()), i * 200);
    }
    animateFireworks();
}

function stopFireworks() {
    cancelAnimationFrame(animationId);
}
