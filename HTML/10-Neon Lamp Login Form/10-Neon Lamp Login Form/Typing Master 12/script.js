// --- WEB AUDIO API SOUND EFFECTS (No external files needed) ---
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playKeyClickSound() {
    if (!document.getElementById("sound-toggle").checked) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(650, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.03);

    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.03);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.03);
}

function playWrongWordSound() {
    if (!document.getElementById("sound-toggle").checked) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, audioCtx.currentTime);
    osc.frequency.linearRampToValueAtTime(110, audioCtx.currentTime + 0.18);

    gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.18);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.18);
}

// --- VIRTUAL KEYBOARD HIGHLIGHT LOGIC ---
function highlightVirtualKey(keyChar) {
    const k = keyChar.toLowerCase();
    const keyElements = document.querySelectorAll(`.key[data-key="${CSS.escape(k)}"]`);
    keyElements.forEach(el => {
        el.classList.add('active-key');
        setTimeout(() => el.classList.remove('active-key'), 140);
    });
}

function toggleKeyboard(show) {
    document.getElementById("virtual-keyboard").style.display = show ? "block" : "none";
}

// --- TYPING ENGINE ---
const paragraphs = {
    normal: "technology has changed the way people live and work every single day computers and smartphones help students learn new skills from anywhere in the world regular typing practice builds muscle memory and increases both speed and accuracy without looking at the keyboard",
    hard: "Artificial Intelligence and Machine Learning are transforming modern software development in 2026. Developers build responsive web applications using structured logic, clean syntax, and efficient algorithms to solve complex real-world problems rapidly.",
    veryhard: "Quantum-computing & neuro-linguistic architectures require 99.8% precision! Synchronizing multi-threaded JavaScript callbacks (async/await) with zero-latency buffers optimizes throughput by ~45.6% across distributed cloud nodes."
};

let wordsList = [];
let currentWordIndex = 0;
let correctWords = 0;
let wrongWords = 0;
let timeLeft = 60;
let timerInterval = null;
let isTestRunning = false;

const paragraphDisplay = document.getElementById("paragraph-display");
const typingInput = document.getElementById("typing-input");

function switchTab(sectionId, element) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.nav-links li').forEach(li => li.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    element.classList.add('active');
    stopGame();
}

function appendWords() {
    const level = document.getElementById("level-select").value;
    const newWords = paragraphs[level].split(" ");
    newWords.forEach(word => {
        wordsList.push(word);
        const span = document.createElement("span");
        span.innerText = word;
        span.className = "word";
        if (wordsList.length === 1) span.classList.add("current");
        paragraphDisplay.appendChild(span);
    });
}

function resetTest() {
    clearInterval(timerInterval);
    isTestRunning = false;
    wordsList = [];
    currentWordIndex = 0;
    correctWords = 0;
    wrongWords = 0;
    timeLeft = parseInt(document.getElementById("time-select").value);

    paragraphDisplay.innerHTML = "";
    appendWords();

    document.getElementById("timer-display").innerText = timeLeft + "s";
    document.getElementById("wpm-display").innerText = "0";
    document.getElementById("accuracy-display").innerText = "100%";
    document.getElementById("correct-display").innerText = "0";
    document.getElementById("wrong-display").innerText = "0";

    typingInput.value = "";
    typingInput.disabled = false;
    typingInput.classList.remove("typing-active");
}

function startTimer() {
    if (isTestRunning) return;
    isTestRunning = true;
    typingInput.classList.add("typing-active");

    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById("timer-display").innerText = timeLeft + "s";
        calculateStats();

        if (timeLeft <= 0) {
            finishTest();
        }
    }, 1000);
}

function calculateStats() {
    const totalTime = parseInt(document.getElementById("time-select").value);
    const elapsedMinutes = (totalTime - timeLeft) / 60;
    const wpm = elapsedMinutes > 0 ? Math.round(correctWords / elapsedMinutes) : 0;
    const totalTyped = correctWords + wrongWords;
    const accuracy = totalTyped > 0 ? Math.round((correctWords / totalTyped) * 100) : 100;

    document.getElementById("wpm-display").innerText = wpm;
    document.getElementById("accuracy-display").innerText = accuracy + "%";
    document.getElementById("correct-display").innerText = correctWords;
    document.getElementById("wrong-display").innerText = wrongWords;
}

function finishTest() {
    clearInterval(timerInterval);
    isTestRunning = false;
    typingInput.disabled = true;
    typingInput.classList.remove("typing-active");
    calculateStats();

    document.getElementById("cert-wpm").innerText = document.getElementById("wpm-display").innerText;
    document.getElementById("cert-acc").innerText = document.getElementById("accuracy-display").innerText;
    document.getElementById("cert-correct").innerText = correctWords;

    const resultTab = document.querySelectorAll('.nav-links li')[3];
    switchTab('result-section', resultTab);
}

// Keydown Handler (Backspace + Virtual Keyboard + Key Sound)
typingInput.addEventListener("keydown", function(e) {
    highlightVirtualKey(e.key);
    playKeyClickSound();

    const allowBackspace = document.getElementById("backspace-toggle").checked;
    if (e.key === "Backspace" && !allowBackspace) {
        e.preventDefault();
    }
});

// Word-by-Word Validation on Space
typingInput.addEventListener("input", function(e) {
    if (e.data) {
        highlightVirtualKey(e.data);
        playKeyClickSound();
    }

    if (!isTestRunning && typingInput.value.trim().length > 0) {
        startTimer();
    }

    const val = typingInput.value;
    if (val.endsWith(" ")) {
        const typedWord = val.trim();
        if (typedWord.length === 0) {
            typingInput.value = "";
            return;
        }

        const wordSpans = paragraphDisplay.querySelectorAll(".word");
        const targetWord = wordsList[currentWordIndex];

        wordSpans[currentWordIndex].classList.remove("current");
        if (typedWord === targetWord) {
            wordSpans[currentWordIndex].classList.add("correct");
            correctWords++;
        } else {
            wordSpans[currentWordIndex].classList.add("wrong");
            wrongWords++;
            playWrongWordSound();
        }

        currentWordIndex++;

        if (currentWordIndex >= wordsList.length - 10) {
            appendWords();
        }

        const updatedSpans = paragraphDisplay.querySelectorAll(".word");
        updatedSpans[currentWordIndex].classList.add("current");
        updatedSpans[currentWordIndex].scrollIntoView({ behavior: "smooth", block: "center" });

        typingInput.value = "";
        calculateStats();
    }
});

function changeFontSize(size) {
    paragraphDisplay.style.fontSize = size + "px";
}

// Touch Typing Course Logic
let lessonWords = [];
let lessonIdx = 0;
const lessonDisplay = document.getElementById("lesson-display");
const lessonInput = document.getElementById("lesson-input");

function loadLesson(text) {
    lessonWords = text.split(" ");
    lessonIdx = 0;
    lessonDisplay.innerHTML = lessonWords.map((w, i) => 
        `<span class="word ${i === 0 ? 'current' : ''}">${w}</span>`
    ).join(" ");
    lessonInput.disabled = false;
    lessonInput.value = "";
    lessonInput.focus();
}

lessonInput.addEventListener("keydown", () => playKeyClickSound());

lessonInput.addEventListener("input", function() {
    if (lessonInput.value.endsWith(" ")) {
        const typed = lessonInput.value.trim();
        const spans = lessonDisplay.querySelectorAll(".word");
        spans[lessonIdx].classList.remove("current");
        if (typed === lessonWords[lessonIdx]) {
            spans[lessonIdx].classList.add("correct");
        } else {
            spans[lessonIdx].classList.add("wrong");
            playWrongWordSound();
        }
        lessonIdx++;
        if (lessonIdx < lessonWords.length) {
            spans[lessonIdx].classList.add("current");
        } else {
            lessonDisplay.innerHTML = "<strong>🎉 Lesson Completed! Choose another lesson above.</strong>";
            lessonInput.disabled = true;
        }
        lessonInput.value = "";
    }
});

// Word Drop Game Logic
let gameInterval = null;
let spawnInterval = null;
let gameScore = 0;
const gameWordsBank = ["code", "speed", "master", "keyboard", "typing", "screen", "fast", "logic", "cloud", "india", "mobile", "script"];
const gameCanvas = document.getElementById("game-canvas");
const gameInput = document.getElementById("game-input");

function startGame() {
    stopGame();
    gameScore = 0;
    document.getElementById("game-score").innerText = gameScore;
    gameCanvas.innerHTML = "";
    gameInput.value = "";
    gameInput.focus();

    spawnInterval = setInterval(() => {
        const wordEl = document.createElement("div");
        wordEl.className = "falling-word";
        wordEl.innerText = gameWordsBank[Math.floor(Math.random() * gameWordsBank.length)];
        wordEl.style.left = Math.floor(Math.random() * 75 + 5) + "%";
        wordEl.style.top = "0px";
        gameCanvas.appendChild(wordEl);
    }, 1800);

    gameInterval = setInterval(() => {
        document.querySelectorAll(".falling-word").forEach(el => {
            let top = parseInt(el.style.top);
            if (top > 260) {
                el.remove();
                playWrongWordSound();
            } else {
                el.style.top = (top + 3) + "px";
            }
        });
    }, 50);
}

function stopGame() {
    clearInterval(gameInterval);
    clearInterval(spawnInterval);
}

gameInput.addEventListener("keydown", () => playKeyClickSound());

gameInput.addEventListener("input", function() {
    const val = gameInput.value.trim().toLowerCase();
    document.querySelectorAll(".falling-word").forEach(el => {
        if (el.innerText.toLowerCase() === val) {
            el.remove();
            gameScore += 10;
            document.getElementById("game-score").innerText = gameScore;
            gameInput.value = "";
        }
    });
});

// Certificate Update
function updateCertificate() {
    const name = document.getElementById("student-name").value;
    const date = document.getElementById("cert-date").value;
    document.getElementById("cert-name-display").innerText = name || "[Student Name]";
    document.getElementById("cert-date-display").innerText = date || "Today";
}

document.getElementById("cert-date").valueAsDate = new Date();
updateCertificate();
resetTest();