const paragraphs = [
  "Practice makes typing faster and more accurate every single day. Keep your fingers on the home row keys and maintain a steady rhythm.",
  "Good posture and looking at the screen instead of the keyboard help reduce common mistakes and improve long-term typing speed.",
  "Consistent speed matters more than rushing through difficult words. Focus on accuracy first and your words per minute will naturally rise.",
  "Technology connects people across the globe in seconds. Learning how to type efficiently is one of the best digital skills you can build."
];

const userNameEl = document.getElementById("userName");
const timeSelectEl = document.getElementById("timeSelect");
const customMinutesEl = document.getElementById("customMinutes");
const timeEl = document.getElementById("time");
const grossWpmEl = document.getElementById("grossWpm");
const netWpmEl = document.getElementById("netWpm");
const accuracyEl = document.getElementById("accuracy");
const errorsEl = document.getElementById("errors");

const typingBoxEl = document.getElementById("typingBox");
const quoteEl = document.getElementById("quote");
const inputEl = document.getElementById("input");
const restartBtn = document.getElementById("restartBtn");
const finishBtn = document.getElementById("finishBtn");

const resultCardEl = document.getElementById("resultCard");
const resNameEl = document.getElementById("resName");
const resDateEl = document.getElementById("resDate");
const resDurationEl = document.getElementById("resDuration");
const resGrossEl = document.getElementById("resGross");
const resNetEl = document.getElementById("resNet");
const resAccEl = document.getElementById("resAcc");
const resErrEl = document.getElementById("resErr");
const printBtn = document.getElementById("printBtn");
const downloadBtn = document.getElementById("downloadBtn");

let mode = "timed"; // "timed" or "free"
let totalSeconds = 60;
let timeLeft = 60;
let elapsedSeconds = 0;
let timer = null;
let isRunning = false;
let currentText = "";

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function getSelectedDuration() {
  const val = timeSelectEl.value;
  if (val === "free") {
    mode = "free";
    return 0;
  }
  mode = "timed";
  if (val === "custom") {
    const mins = Math.max(1, parseInt(customMinutesEl.value, 10) || 1);
    return mins * 60;
  }
  return parseInt(val, 10);
}

function buildTextPool() {
  // Repeat shuffled paragraphs so long tests (5-10 min) never run out of text
  let pool = [];
  for (let i = 0; i < 15; i++) {
    const rand = paragraphs[Math.floor(Math.random() * paragraphs.length)];
    pool.push(rand);
  }
  currentText = pool.join(" ");
  quoteEl.innerHTML = currentText
    .split("")
    .map((ch, i) => `<span class="${i === 0 ? "active" : ""}">${ch}</span>`)
    .join("");
  quoteEl.scrollTop = 0;
}

function calculateStats() {
  const typed = inputEl.value;
  const spans = quoteEl.querySelectorAll("span");
  let correctChars = 0;
  let errors = 0;

  spans.forEach((span, idx) => {
    const ch = typed[idx];
    span.classList.remove("correct", "incorrect", "active");

    if (ch == null) {
      if (idx === typed.length) {
        span.classList.add("active");
        span.scrollIntoView({ block: "nearest" });
      }
    } else if (ch === currentText[idx]) {
      span.classList.add("correct");
      correctChars++;
    } else {
      span.classList.add("incorrect");
      errors++;
    }
  });

  const activeSeconds = Math.max(elapsedSeconds, 1);
  const minutes = activeSeconds / 60;
  const grossWpm = Math.round((typed.length / 5) / minutes);
  const netWpm = Math.max(0, Math.round(((typed.length / 5) - errors) / minutes));
  const accuracy = typed.length ? Math.round((correctChars / typed.length) * 100) : 100;

  errorsEl.textContent = errors;
  grossWpmEl.textContent = isRunning || typed.length ? grossWpm : 0;
  netWpmEl.textContent = isRunning || typed.length ? netWpm : 0;
  accuracyEl.textContent = accuracy;

  return { grossWpm, netWpm, accuracy, errors };
}

function endTest() {
  clearInterval(timer);
  isRunning = false;
  inputEl.disabled = true;
  typingBoxEl.classList.remove("active-border"); // Stop border effect when timer ends
  finishBtn.classList.add("hidden");

  const stats = calculateStats();
  const candidateName = userNameEl.value.trim() || "Guest Typist";
  const today = new Date().toLocaleString();

  resNameEl.textContent = candidateName;
  resDateEl.textContent = today;
  resDurationEl.textContent =
    mode === "free" ? `${formatTime(elapsedSeconds)} (Free)` : formatTime(totalSeconds);
  resGrossEl.textContent = `${stats.grossWpm} WPM`;
  resNetEl.textContent = `${stats.netWpm} WPM`;
  resAccEl.textContent = `${stats.accuracy}%`;
  resErrEl.textContent = stats.errors;

  resultCardEl.classList.remove("hidden");
  resultCardEl.scrollIntoView({ behavior: "smooth" });
}

function startTest() {
  isRunning = true;
  typingBoxEl.classList.add("active-border"); // Start continuous border effect

  if (mode === "free") {
    finishBtn.classList.remove("hidden");
  }

  timer = setInterval(() => {
    elapsedSeconds++;

    if (mode === "timed") {
      timeLeft--;
      timeEl.textContent = formatTime(timeLeft);
      calculateStats();

      if (timeLeft <= 0) {
        endTest();
      }
    } else {
      timeEl.textContent = formatTime(elapsedSeconds);
      calculateStats();
    }
  }, 1000);
}

function resetTest() {
  clearInterval(timer);
  isRunning = false;
  elapsedSeconds = 0;
  totalSeconds = getSelectedDuration();
  timeLeft = totalSeconds;

  typingBoxEl.classList.remove("active-border");
  resultCardEl.classList.add("hidden");
  finishBtn.classList.add("hidden");

  inputEl.disabled = false;
  inputEl.value = "";
  timeEl.textContent = mode === "free" ? "00:00" : formatTime(totalSeconds);
  grossWpmEl.textContent = 0;
  netWpmEl.textContent = 0;
  accuracyEl.textContent = 100;
  errorsEl.textContent = 0;

  buildTextPool();
  inputEl.focus();
}

timeSelectEl.addEventListener("change", () => {
  if (timeSelectEl.value === "custom") {
    customMinutesEl.classList.remove("hidden");
    customMinutesEl.focus();
  } else {
    customMinutesEl.classList.add("hidden");
  }
  resetTest();
});

customMinutesEl.addEventListener("input", resetTest);

inputEl.addEventListener("input", () => {
  if (!isRunning && inputEl.value.length > 0) {
    startTest();
  }
  calculateStats();
});

restartBtn.addEventListener("click", resetTest);
finishBtn.addEventListener("click", endTest);

printBtn.addEventListener("click", () => {
  window.print();
});

downloadBtn.addEventListener("click", () => {
  const content = [
    "====================================",
    "     TYPING SPEED TEST RESULT       ",
    "====================================",
    `Name       : ${resNameEl.textContent}`,
    `Date       : ${resDateEl.textContent}`,
    `Duration   : ${resDurationEl.textContent}`,
    `Gross Speed: ${resGrossEl.textContent}`,
    `Net Speed  : ${resNetEl.textContent}`,
    `Accuracy   : ${resAccEl.textContent}`,
    `Errors     : ${resErrEl.textContent}`,
    "===================================="
  ].join("\n");

  const blob = new Blob([content], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${resNameEl.textContent.replace(/\s+/g, "_")}_Typing_Result.txt`;
  link.click();
  URL.revokeObjectURL(link.href);
});

resetTest();
