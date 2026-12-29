document.addEventListener("DOMContentLoaded", () => {
  const paragraphBank = {
    easy: [
      {
        title: "Paragraph 1: Sun & Nature",
        text: "the sun rises in the east and sets in the west every single day bright light fills the sky and warms the green earth"
      },
      {
        title: "Paragraph 2: Park & Play",
        text: "cats and dogs love to play in the green park near our small home children run on the soft grass and laugh all afternoon"
      },
      {
        title: "Paragraph 3: Good Habits",
        text: "read good books and drink fresh water to stay fit and very happy sleep early at night and wake up fresh every morning"
      },
      {
        title: "Paragraph 4: Quick Brown Fox",
        text: "a quick brown fox jumps over the lazy dog in the quiet sunny yard small birds watch from the tall oak tree nearby"
      },
      {
        title: "Paragraph 5: Morning Market",
        text: "she walks to the local market to buy fresh apples and sweet milk the shopkeeper smiles and packs everything in a paper bag"
      }
    ],
    medium: [
      {
        title: "Paragraph 1: Daily Typing Practice",
        text: "Practice makes typing faster and more accurate every single day. Keep your fingers on the home row keys and maintain a steady rhythm."
      },
      {
        title: "Paragraph 2: Good Posture",
        text: "Good posture and looking at the screen instead of the keyboard help reduce common mistakes and improve long-term typing speed."
      },
      {
        title: "Paragraph 3: Accuracy First",
        text: "Consistent speed matters more than rushing through difficult words. Focus on accuracy first and your words per minute will naturally rise."
      },
      {
        title: "Paragraph 4: Digital Skills",
        text: "Technology connects people across the globe in seconds. Learning how to type efficiently is one of the best digital skills you can build."
      },
      {
        title: "Paragraph 5: Morning Routine",
        text: "Morning routines set a positive tone for the entire day. Starting with clear goals helps you stay productive and avoid unnecessary stress."
      }
    ],
    hard: [
      {
        title: "Paragraph 1: Numbers & Punctuation",
        text: "Extraordinary precision requires unwavering concentration, especially when navigating complex punctuation, numbers (12345), and unfamiliar vocabulary!"
      },
      {
        title: "Paragraph 2: Exam Transcription",
        text: "Synchronizing cognitive processing with rapid finger dexterity minimizes typographical anomalies during high-pressure examinations & transcription tasks."
      },
      {
        title: "Paragraph 3: Software & Algorithms",
        text: "Quantum computing algorithms, cryptographic protocols, and asynchronous JavaScript architectures demand meticulous syntax accuracy (99.8% reliability)."
      },
      {
        title: "Paragraph 4: Rhythmic Conditioning",
        text: "Notwithstanding occasional fatigue, disciplined typists systematically eliminate repetitive errors through deliberate, rhythmic keystroke conditioning."
      },
      {
        title: "Paragraph 5: Analytical Scrutiny",
        text: "Juxtaposing theoretical frameworks against empirical observations often reveals subtle discrepancies requiring rigorous analytical scrutiny."
      }
    ]
  };

  const HISTORY_KEY = "typing_master_history_v2";
  const THEME_KEY = "typing_master_theme_v1";

  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const testSoundBtn = document.getElementById("testSoundBtn");

  const userNameEl = document.getElementById("userName");
  const timeSelectEl = document.getElementById("timeSelect");
  const customMinutesEl = document.getElementById("customMinutes");
  const difficultySelectEl = document.getElementById("difficultySelect");
  const paragraphSelectEl = document.getElementById("paragraphSelect");
  const fontSizeSliderEl = document.getElementById("fontSizeSlider");
  const fontSizeValEl = document.getElementById("fontSizeVal");
  const backspaceToggleEl = document.getElementById("backspaceToggle");
  const backspaceStatusEl = document.getElementById("backspaceStatus");

  const customParaAreaEl = document.getElementById("customParaArea");
  const customParaInputEl = document.getElementById("customParaInput");
  const applyCustomParaBtn = document.getElementById("applyCustomParaBtn");

  const timeEl = document.getElementById("time");
  const grossWpmEl = document.getElementById("grossWpm");
  const netWpmEl = document.getElementById("netWpm");
  const accuracyEl = document.getElementById("accuracy");
  const errorsEl = document.getElementById("errors");

  const typingBoxEl = document.getElementById("typingBox");
  const quoteEl = document.getElementById("quote");
  const pauseBannerEl = document.getElementById("pauseBanner");
  const lockedPreviewEl = document.getElementById("lockedPreview");
  const inputEl = document.getElementById("input");

  const pauseBtn = document.getElementById("pauseBtn");
  const finishBtn = document.getElementById("finishBtn");
  const restartBtn = document.getElementById("restartBtn");

  const resultCardEl = document.getElementById("resultCard");
  const resNameEl = document.getElementById("resName");
  const resLevelEl = document.getElementById("resLevel");
  const resDateEl = document.getElementById("resDate");
  const resDurationEl = document.getElementById("resDuration");
  const resGrossEl = document.getElementById("resGross");
  const resNetEl = document.getElementById("resNet");
  const resAccEl = document.getElementById("resAcc");
  const resErrEl = document.getElementById("resErr");
  const wrongWordsListEl = document.getElementById("wrongWordsList");
  const printBtn = document.getElementById("printBtn");
  const downloadBtn = document.getElementById("downloadBtn");

  const historyBodyEl = document.getElementById("historyBody");
  const emptyHistoryMsgEl = document.getElementById("emptyHistoryMsg");
  const clearHistoryBtn = document.getElementById("clearHistoryBtn");

  let mode = "timed";
  let totalSeconds = 60;
  let timeLeft = 60;
  let elapsedSeconds = 0;
  let timer = null;
  let isRunning = false;
  let isPaused = false;
  let isFinished = false;

  let words = [];
  let currentSessionText = "";
  let currentWordIndex = 0;
  let correctWords = 0;
  let wrongWords = 0;
  let wrongWordRecords = [];
  let lockedHistory = [];
  let lastValidInput = "";

  let errorSoundEnabled = true;
  let audioCtx = null;

  function unlockAudioContext() {
    try {
      if (!audioCtx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          audioCtx = new AudioCtx();
        }
      }
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume();
      }
    } catch (e) {}
  }

  // Unlock audio on first user interaction anywhere on page
  document.addEventListener("pointerdown", unlockAudioContext, { passive: true });
  document.addEventListener("keydown", unlockAudioContext, { passive: true });

  // Clear TypingMaster 12 style double-bonk error sound (ONLY on wrong word)
  function playTypingMasterErrorSound() {
    if (!errorSoundEnabled) return;
    unlockAudioContext();
    if (!audioCtx) return;

    try {
      const now = audioCtx.currentTime;

      [0, 0.1].forEach((offset, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = "triangle";
        const startFreq = idx === 0 ? 320 : 220;
        const endFreq = idx === 0 ? 210 : 140;

        osc.frequency.setValueAtTime(startFreq, now + offset);
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + offset + 0.085);

        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.linearRampToValueAtTime(0.55, now + offset + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.09);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now + offset);
        osc.stop(now + offset + 0.095);
      });
    } catch (e) {}
  }

  testSoundBtn.addEventListener("click", () => {
    playTypingMasterErrorSound();
  });

  if (localStorage.getItem(THEME_KEY) === "light") {
    document.body.classList.add("light-theme");
    themeToggleBtn.textContent = "Dark Mode";
  }

  themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    themeToggleBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
    localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
  });

  soundToggleBtn.addEventListener("click", () => {
    errorSoundEnabled = !errorSoundEnabled;
    soundToggleBtn.textContent = errorSoundEnabled
      ? "Error Sound: ON"
      : "Error Sound: OFF";
    if (errorSoundEnabled) playTypingMasterErrorSound();
  });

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

  function populateParagraphDropdown() {
    const level = difficultySelectEl.value;
    paragraphSelectEl.innerHTML = "";

    if (level === "custom") {
      paragraphSelectEl.classList.add("hidden");
      return;
    }

    paragraphSelectEl.classList.remove("hidden");
    const list = paragraphBank[level] || paragraphBank.medium;

    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = "All Paragraphs (Mixed Loop)";
    paragraphSelectEl.appendChild(allOpt);

    list.forEach((item, index) => {
      const opt = document.createElement("option");
      opt.value = String(index);
      opt.textContent = item.title;
      paragraphSelectEl.appendChild(opt);
    });
  }

  function renderWordsFromText(text) {
    currentSessionText = text.trim();
    words = currentSessionText.split(/\s+/);
    quoteEl.innerHTML = words
      .map((w, i) => `<span class="word ${i === 0 ? "active" : ""}">${w}</span>`)
      .join(" ");
    quoteEl.scrollTop = 0;
  }

  function buildWordPool() {
    const level = difficultySelectEl.value;

    if (level === "custom") {
      const customText = customParaInputEl.value.trim();
      const source =
        customText ||
        "Type or paste your custom paragraph above and click Load Custom Paragraph to begin practicing.";
      renderWordsFromText(source);
      return;
    }

    const list = paragraphBank[level] || paragraphBank.medium;
    const chosen = paragraphSelectEl.value;

    if (chosen !== "all") {
      const idx = parseInt(chosen, 10);
      const selectedObj = list[idx] || list[0];
      // Repeat selected paragraph if timed test is long so words don't end early
      const repeated = mode === "timed" ? Array(8).fill(selectedObj.text).join(" ") : selectedObj.text;
      renderWordsFromText(repeated);
    } else {
      const pool = [];
      for (let i = 0; i < 20; i++) {
        const rand = list[Math.floor(Math.random() * list.length)];
        pool.push(rand.text);
      }
      renderWordsFromText(pool.join(" "));
    }
  }

  function updateStats() {
    const totalSubmitted = correctWords + wrongWords;
    const activeSeconds = Math.max(elapsedSeconds, 1);
    const minutes = activeSeconds / 60;

    const grossWpm = Math.round(totalSubmitted / minutes);
    const netWpm = Math.max(0, Math.round(correctWords / minutes));
    const accuracy = totalSubmitted
      ? Math.round((correctWords / totalSubmitted) * 100)
      : 100;

    errorsEl.textContent = wrongWords;
    grossWpmEl.textContent = isRunning || totalSubmitted ? grossWpm : 0;
    netWpmEl.textContent = isRunning || totalSubmitted ? netWpm : 0;
    accuracyEl.textContent = accuracy;

    return { grossWpm, netWpm, accuracy, wrongWords };
  }

  function renderWrongWordsList() {
    wrongWordsListEl.innerHTML = "";
    if (wrongWordRecords.length === 0) {
      wrongWordsListEl.innerHTML =
        '<p class="no-mistakes">Shabash! Koi bhi word galat nahi hua (0 Errors).</p>';
      return;
    }

    wrongWordRecords.forEach((item) => {
      const chip = document.createElement("span");
      chip.className = "wrong-chip";
      chip.innerHTML = `<span class="typed-bad">${item.typed}</span> &rarr; <span class="expected-good">${item.expected}</span>`;
      wrongWordsListEl.appendChild(chip);
    });
  }

  function getHistoryRecords() {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function loadHistory() {
    const records = getHistoryRecords();
    historyBodyEl.innerHTML = "";

    if (records.length === 0) {
      emptyHistoryMsgEl.classList.remove("hidden");
      return;
    }

    emptyHistoryMsgEl.classList.add("hidden");
    records.forEach((item, index) => {
      const paraText = item.paragraphText || "";
      const preview = paraText.length > 42 ? paraText.slice(0, 42) + "..." : paraText;

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${item.date}</td>
        <td>${item.name}</td>
        <td>${item.level}</td>
        <td class="para-snippet" title="${paraText.replace(/"/g, "&quot;")}">${preview || "-"}</td>
        <td><strong>${item.netWpm} WPM</strong></td>
        <td>${item.accuracy}%</td>
        <td>${item.errors}</td>
        <td>
          <button type="button" class="mini-btn retype" data-history-index="${index}">
            Type Again
          </button>
        </td>
      `;
      historyBodyEl.appendChild(tr);
    });
  }

  function saveToHistory(entry) {
    const records = getHistoryRecords();
    records.unshift(entry);
    if (records.length > 40) records.pop();
    localStorage.setItem(HISTORY_KEY, JSON.stringify(records));
    loadHistory();
  }

  function practiceHistoryParagraph(index) {
    const records = getHistoryRecords();
    const item = records[index];
    if (!item || !item.paragraphText) return;

    difficultySelectEl.value = "custom";
    populateParagraphDropdown();
    customParaAreaEl.classList.remove("hidden");
    customParaInputEl.value = item.paragraphText;

    resetTest();
    typingBoxEl.scrollIntoView({ behavior: "smooth", block: "center" });
    inputEl.focus();
  }

  historyBodyEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-history-index]");
    if (!btn) return;
    const idx = parseInt(btn.getAttribute("data-history-index"), 10);
    practiceHistoryParagraph(idx);
  });

  function runTimerInterval() {
    clearInterval(timer);
    timer = setInterval(() => {
      elapsedSeconds++;

      if (mode === "timed") {
        timeLeft--;
        timeEl.textContent = formatTime(timeLeft);
        updateStats();

        if (timeLeft <= 0) {
          endTest();
        }
      } else {
        timeEl.textContent = formatTime(elapsedSeconds);
        updateStats();
      }
    }, 1000);
  }

  function startTest() {
    if (isRunning || isFinished) return;
    isRunning = true;
    isPaused = false;
    typingBoxEl.classList.add("active-border");
    pauseBtn.disabled = false;
    finishBtn.disabled = false;
    runTimerInterval();
  }

  function togglePause() {
    if (!isRunning || isFinished) return;

    if (!isPaused) {
      isPaused = true;
      clearInterval(timer);
      typingBoxEl.classList.remove("active-border");
      pauseBannerEl.classList.remove("hidden");
      inputEl.disabled = true;
      pauseBtn.textContent = "Resume Test";
      pauseBtn.classList.remove("warning");
      pauseBtn.classList.add("secondary");
    } else {
      isPaused = false;
      typingBoxEl.classList.add("active-border");
      pauseBannerEl.classList.add("hidden");
      inputEl.disabled = false;
      inputEl.focus();
      pauseBtn.textContent = "Pause Test";
      pauseBtn.classList.remove("secondary");
      pauseBtn.classList.add("warning");
      runTimerInterval();
    }
  }

  function endTest() {
    if (isFinished) return;
    clearInterval(timer);
    isRunning = false;
    isPaused = false;
    isFinished = true;

    inputEl.disabled = true;
    pauseBtn.disabled = true;
    finishBtn.disabled = true;
    pauseBannerEl.classList.add("hidden");
    typingBoxEl.classList.remove("active-border");

    const stats = updateStats();
    const candidateName = userNameEl.value.trim() || "Guest Typist";
    const levelText =
      difficultySelectEl.options[difficultySelectEl.selectedIndex].text;
    const paraTextTitle =
      difficultySelectEl.value !== "custom" && paragraphSelectEl.selectedIndex >= 0
        ? ` (${paragraphSelectEl.options[paragraphSelectEl.selectedIndex].text})`
        : "";
    const levelLabel = `${levelText}${paraTextTitle}`;

    const durationLabel =
      mode === "free"
        ? `${formatTime(elapsedSeconds)} (Free)`
        : formatTime(elapsedSeconds);
    const nowStr = new Date().toLocaleString();

    const practicedCount = Math.max(currentWordIndex + 1, Math.min(words.length, 40));
    const savedParagraphText =
      difficultySelectEl.value === "custom"
        ? currentSessionText
        : words.slice(0, practicedCount).join(" ");

    resNameEl.textContent = candidateName;
    resLevelEl.textContent = levelLabel;
    resDateEl.textContent = nowStr;
    resDurationEl.textContent = durationLabel;
    resGrossEl.textContent = `${stats.grossWpm} WPM`;
    resNetEl.textContent = `${stats.netWpm} WPM`;
    resAccEl.textContent = `${stats.accuracy}%`;
    resErrEl.textContent = stats.wrongWords;

    renderWrongWordsList();
    resultCardEl.classList.remove("hidden");
    resultCardEl.scrollIntoView({ behavior: "smooth" });

    saveToHistory({
      date: nowStr,
      name: candidateName,
      level: levelLabel,
      duration: durationLabel,
      netWpm: stats.netWpm,
      accuracy: stats.accuracy,
      errors: stats.wrongWords,
      paragraphText: savedParagraphText
    });
  }

  function resetTest() {
    clearInterval(timer);
    isRunning = false;
    isPaused = false;
    isFinished = false;
    elapsedSeconds = 0;
    totalSeconds = getSelectedDuration();
    timeLeft = totalSeconds;

    currentWordIndex = 0;
    correctWords = 0;
    wrongWords = 0;
    wrongWordRecords = [];
    lockedHistory = [];
    lastValidInput = "";
    lockedPreviewEl.textContent = "";

    typingBoxEl.classList.remove("active-border");
    pauseBannerEl.classList.add("hidden");
    resultCardEl.classList.add("hidden");

    pauseBtn.disabled = true;
    pauseBtn.textContent = "Pause Test";
    pauseBtn.classList.remove("secondary");
    pauseBtn.classList.add("warning");
    finishBtn.disabled = true;

    inputEl.disabled = false;
    inputEl.value = "";
    timeEl.textContent = mode === "free" ? "00:00" : formatTime(totalSeconds);
    grossWpmEl.textContent = 0;
    netWpmEl.textContent = 0;
    accuracyEl.textContent = 100;
    errorsEl.textContent = 0;

    buildWordPool();
  }

  function evaluateCurrentWord() {
    const typedWord = inputEl.value.trim();
    if (!typedWord) {
      inputEl.value = "";
      lastValidInput = "";
      return;
    }

    const wordSpans = quoteEl.querySelectorAll(".word");
    const targetWord = words[currentWordIndex];
    const currentSpan = wordSpans[currentWordIndex];

    currentSpan.classList.remove("active");

    if (typedWord === targetWord) {
      currentSpan.classList.add("correct");
      correctWords++;
    } else {
      currentSpan.classList.add("incorrect");
      wrongWords++;
      wrongWordRecords.push({ typed: typedWord, expected: targetWord });
      playTypingMasterErrorSound();
    }

    lockedHistory.push(typedWord);
    lockedPreviewEl.textContent = lockedHistory.slice(-3).join(" ");
    inputEl.value = "";
    lastValidInput = "";

    currentWordIndex++;
    if (currentWordIndex < wordSpans.length) {
      const nextSpan = wordSpans[currentWordIndex];
      nextSpan.classList.add("active");
      quoteEl.scrollTop = nextSpan.offsetTop - 45;
    } else {
      endTest();
    }

    updateStats();
  }

  fontSizeSliderEl.addEventListener("input", () => {
    const size = fontSizeSliderEl.value;
    fontSizeValEl.textContent = `${size}px`;
    quoteEl.style.fontSize = `${size}px`;
  });

  backspaceToggleEl.addEventListener("change", () => {
    backspaceStatusEl.textContent = backspaceToggleEl.checked ? "ON" : "OFF";
  });

  inputEl.addEventListener("keydown", (e) => {
    if (!backspaceToggleEl.checked && (e.key === "Backspace" || e.key === "Delete")) {
      e.preventDefault();
    }
  });

  inputEl.addEventListener("beforeinput", (e) => {
    if (
      !backspaceToggleEl.checked &&
      e.inputType &&
      e.inputType.startsWith("delete")
    ) {
      e.preventDefault();
    }
  });

  difficultySelectEl.addEventListener("change", () => {
    populateParagraphDropdown();
    if (difficultySelectEl.value === "custom") {
      customParaAreaEl.classList.remove("hidden");
      customParaInputEl.focus();
    } else {
      customParaAreaEl.classList.add("hidden");
    }
    resetTest();
  });

  paragraphSelectEl.addEventListener("change", () => {
    resetTest();
    inputEl.focus();
  });

  applyCustomParaBtn.addEventListener("click", () => {
    resetTest();
    inputEl.focus();
  });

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
    if (isPaused || isFinished) return;

    if (!backspaceToggleEl.checked && inputEl.value.length < lastValidInput.length) {
      inputEl.value = lastValidInput;
      return;
    }

    const val = inputEl.value;

    if (!isRunning && val.trim().length > 0) {
      startTest();
    }

    if (val.endsWith(" ")) {
      evaluateCurrentWord();
    } else {
      lastValidInput = inputEl.value;
    }
  });

  pauseBtn.addEventListener("click", togglePause);
  finishBtn.addEventListener("click", endTest);

  restartBtn.addEventListener("click", () => {
    resetTest();
    inputEl.focus();
  });

  printBtn.addEventListener("click", () => {
    window.print();
  });

  downloadBtn.addEventListener("click", () => {
    const wrongSummary =
      wrongWordRecords.length === 0
        ? "None (0 Errors)"
        : wrongWordRecords
            .map((w, idx) => `${idx + 1}. Typed: "${w.typed}" | Correct: "${w.expected}"`)
            .join("\n");
    
    const content = [
      "====================================",
      "     TYPING SPEED TEST RESULT       ",
      "====================================",
      `Name        : ${resNameEl.textContent}`,
      `Level       : ${resLevelEl.textContent}`,
      `Date        : ${resDateEl.textContent}`,
      `Duration    : ${resDurationEl.textContent}`,
      `Gross Speed : ${resGrossEl.textContent}`,
      `Net Speed   : ${resNetEl.textContent}`,
      `Accuracy    : ${resAccEl.textContent}`,
      `Wrong Words : ${resErrEl.textContent}`,
      "------------------------------------",
      "Wrong Words Review:",
      wrongSummary,
      "===================================="
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${resNameEl.textContent.replace(/\s+/g, "_")}_Typing_Result.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  });

  clearHistoryBtn.addEventListener("click", () => {
    localStorage.removeItem(HISTORY_KEY);
    loadHistory();
  });

  populateParagraphDropdown();
  loadHistory();
  resetTest();
});