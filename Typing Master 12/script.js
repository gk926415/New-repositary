document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("beforeunload", (e) => {
    e.preventDefault();
    e.returnValue = "";
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "F5" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "r")) {
      e.preventDefault();
    }
  });

  const DEFAULT_FALLBACK_BANK = {
    saved8: [
      {
        title: "Default Practice Paragraph",
        text: "Practice makes typing faster and more accurate every single day. Keep your fingers on the home row keys and maintain a steady rhythm."
      }
    ]
  };

  function getBank() {
    return window.PARAGRAPH_BANK || DEFAULT_FALLBACK_BANK;
  }

  const HISTORY_KEY = "typing_master_history_v2";
  const THEME_KEY = "typing_master_theme_v1";
  const CUSTOM_AUDIO_KEY = "typing_master_custom_audio_v1";
  const CUSTOM_AUDIO_NAME_KEY = "typing_master_custom_audio_name_v1";

  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const testSoundBtn = document.getElementById("testSoundBtn");
  const soundPresetSelectEl = document.getElementById("soundPresetSelect");

  const customAudioInputEl = document.getElementById("customAudioInput");
  const audioFileNameEl = document.getElementById("audioFileName");
  const resetAudioBtn = document.getElementById("resetAudioBtn");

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
  let customAudioSrc = null;

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function scrollToActiveWord() {
    const wordSpans = quoteEl.querySelectorAll(".word");
    const activeSpan = wordSpans[currentWordIndex];
    if (!activeSpan) return;
    const targetScrollTop =
      activeSpan.offsetTop - quoteEl.clientHeight / 2 + activeSpan.offsetHeight / 2;
    quoteEl.scrollTo({
      top: Math.max(0, targetScrollTop),
      behavior: "smooth"
    });
  }

  function updateLiveWordPreview(typedText) {
    const wordSpans = quoteEl.querySelectorAll(".word");
    const activeSpan = wordSpans[currentWordIndex];
    const targetWord = words[currentWordIndex];
    if (!activeSpan || !targetWord) return;

    if (!typedText) {
      activeSpan.textContent = targetWord;
      scrollToActiveWord();
      return;
    }

    let html = "";
    const maxLen = Math.max(targetWord.length, typedText.length);
    for (let i = 0; i < maxLen; i++) {
      if (i < typedText.length && i < targetWord.length) {
        if (typedText[i] === targetWord[i]) {
          html += `<span class="char-ok">${escapeHtml(typedText[i])}</span>`;
        } else {
          html += `<span class="char-err">${escapeHtml(typedText[i])}</span>`;
        }
      } else if (i >= targetWord.length) {
        html += `<span class="char-extra">${escapeHtml(typedText[i])}</span>`;
      } else {
        html += escapeHtml(targetWord[i]);
      }
    }
    activeSpan.innerHTML = html;
    scrollToActiveWord();
  }

  function loadSavedCustomAudio() {
    try {
      const savedData = localStorage.getItem(CUSTOM_AUDIO_KEY);
      const savedName = localStorage.getItem(CUSTOM_AUDIO_NAME_KEY);
      if (savedData) {
        customAudioSrc = savedData;
        if (audioFileNameEl) audioFileNameEl.textContent = savedName || "Custom MP3";
        if (resetAudioBtn) resetAudioBtn.classList.remove("hidden");
        if (soundPresetSelectEl) {
          const customOpt = soundPresetSelectEl.querySelector('option[value="custom"]');
          if (customOpt) {
            customOpt.classList.remove("hidden");
            soundPresetSelectEl.value = "custom";
          }
        }
      }
    } catch (e) {}
  }

  if (customAudioInputEl) {
    customAudioInputEl.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        customAudioSrc = reader.result;
        if (audioFileNameEl) audioFileNameEl.textContent = file.name;
        if (resetAudioBtn) resetAudioBtn.classList.remove("hidden");
        if (soundPresetSelectEl) {
          const customOpt = soundPresetSelectEl.querySelector('option[value="custom"]');
          if (customOpt) {
            customOpt.classList.remove("hidden");
            soundPresetSelectEl.value = "custom";
          }
        }
        try {
          localStorage.setItem(CUSTOM_AUDIO_KEY, reader.result);
          localStorage.setItem(CUSTOM_AUDIO_NAME_KEY, file.name);
        } catch (err) {}
        playErrorSound();
      };
      reader.readAsDataURL(file);
    });
  }

  if (resetAudioBtn) {
    resetAudioBtn.addEventListener("click", () => {
      customAudioSrc = null;
      if (customAudioInputEl) customAudioInputEl.value = "";
      if (audioFileNameEl) audioFileNameEl.textContent = "";
      resetAudioBtn.classList.add("hidden");
      if (soundPresetSelectEl) {
        const customOpt = soundPresetSelectEl.querySelector('option[value="custom"]');
        if (customOpt) customOpt.classList.add("hidden");
        soundPresetSelectEl.value = "bonk";
      }
      localStorage.removeItem(CUSTOM_AUDIO_KEY);
      localStorage.removeItem(CUSTOM_AUDIO_NAME_KEY);
      playErrorSound();
    });
  }

  function unlockAudioContext() {
    try {
      if (!audioCtx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) audioCtx = new AudioCtx();
      }
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    } catch (e) {}
  }

  document.addEventListener("pointerdown", unlockAudioContext, { passive: true });
  document.addEventListener("keydown", unlockAudioContext, { passive: true });

  function playDefaultErrorTone() {
    unlockAudioContext();
    if (!audioCtx) return;

    const preset = soundPresetSelectEl ? soundPresetSelectEl.value : "bonk";
    const now = audioCtx.currentTime;

    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      if (preset === "beep") {
        osc.type = "square";
        osc.frequency.setValueAtTime(520, now);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (preset === "thud") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.18);
        gain.gain.setValueAtTime(0.6, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (preset === "pop") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(180, now + 0.08);
        gain.gain.setValueAtTime(0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.095);
      } else {
        [0, 0.1].forEach((offset, idx) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = "triangle";
          o.frequency.setValueAtTime(idx === 0 ? 320 : 220, now + offset);
          o.frequency.exponentialRampToValueAtTime(idx === 0 ? 210 : 140, now + offset + 0.085);
          g.gain.setValueAtTime(0.001, now + offset);
          g.gain.linearRampToValueAtTime(0.55, now + offset + 0.012);
          g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.09);
          o.connect(g);
          g.connect(audioCtx.destination);
          o.start(now + offset);
          o.stop(now + offset + 0.095);
        });
      }
    } catch (e) {}
  }

  function playErrorSound() {
    if (!errorSoundEnabled) return;
    if (customAudioSrc && (!soundPresetSelectEl || soundPresetSelectEl.value === "custom")) {
      try {
        const audio = new Audio(customAudioSrc);
        audio.currentTime = 0;
        audio.play().catch(() => playDefaultErrorTone());
        return;
      } catch (e) {}
    }
    playDefaultErrorTone();
  }

  if (soundPresetSelectEl) {
    soundPresetSelectEl.addEventListener("change", playErrorSound);
  }

  if (testSoundBtn) {
    testSoundBtn.addEventListener("click", playErrorSound);
  }

  if (localStorage.getItem(THEME_KEY) === "light") {
    document.body.classList.add("light-theme");
    if (themeToggleBtn) themeToggleBtn.textContent = "Dark Mode";
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("light-theme");
      const isLight = document.body.classList.contains("light-theme");
      themeToggleBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
      localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
    });
  }

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      errorSoundEnabled = !errorSoundEnabled;
      soundToggleBtn.textContent = errorSoundEnabled ? "Error Sound: ON" : "Error Sound: OFF";
      if (errorSoundEnabled) playErrorSound();
    });
  }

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
    const bank = getBank();
    const level = difficultySelectEl.value;
    paragraphSelectEl.innerHTML = "";

    if (level === "custom") {
      paragraphSelectEl.classList.add("hidden");
      return;
    }

    paragraphSelectEl.classList.remove("hidden");
    const list = bank[level] || bank.saved8;

    list.forEach((item, index) => {
      const opt = document.createElement("option");
      opt.value = String(index);
      opt.textContent = item.title;
      paragraphSelectEl.appendChild(opt);
    });

    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = "All Paragraphs (Mixed Loop)";
    paragraphSelectEl.appendChild(allOpt);
  }

  function renderWordsFromText(text) {
    currentSessionText = text.trim();
    words = currentSessionText.split(/\s+/);
    quoteEl.innerHTML = words
      .map((w, i) => `<span class="word ${i === 0 ? "active" : ""}">${escapeHtml(w)}</span>`)
      .join(" ");
    quoteEl.scrollTop = 0;
  }

  function buildWordPool() {
    const bank = getBank();
    const level = difficultySelectEl.value;

    if (level === "custom") {
      const customText = customParaInputEl.value.trim();
      renderWordsFromText(
        customText ||
          "Type or paste your custom paragraph above and click Load Custom Paragraph to begin practicing."
      );
      return;
    }

    const list = bank[level] || bank.saved8;
    const chosen = paragraphSelectEl.value;

    if (chosen !== "all") {
      const idx = parseInt(chosen, 10);
      const selectedObj = list[idx] || list[0];
      const wordCount = selectedObj.text.split(/\s+/).length;
      const repeated =
        mode === "timed" && wordCount < 150
          ? Array(6).fill(selectedObj.text).join(" ")
          : selectedObj.text;
      renderWordsFromText(repeated);
    } else {
      const pool = [];
      for (let i = 0; i < 12; i++) {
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
      chip.innerHTML = `<span class="typed-bad">${escapeHtml(item.typed)}</span> &rarr; <span class="expected-good">${escapeHtml(item.expected)}</span>`;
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
      const safeTitle = paraText.replace(/"/g, "'");

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${item.date}</td>
        <td>${escapeHtml(item.name)}</td>
        <td>${escapeHtml(item.level)}</td>
        <td class="para-snippet" title="${escapeHtml(safeTitle)}">${escapeHtml(preview || "-")}</td>
        <td><strong>${item.netWpm} WPM</strong></td>
        <td>${item.accuracy}%</td>
        <td>${item.errors}</td>
        <td><button type="button" class="mini-btn retype" data-history-index="${index}">Type Again</button></td>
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

  historyBodyEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-history-index]");
    if (!btn) return;
    const idx = parseInt(btn.getAttribute("data-history-index"), 10);
    const records = getHistoryRecords();
    const item = records[idx];
    if (!item || !item.paragraphText) return;
    difficultySelectEl.value = "custom";
    populateParagraphDropdown();
    customParaAreaEl.classList.remove("hidden");
    customParaInputEl.value = item.paragraphText;
    resetTest();
    typingBoxEl.scrollIntoView({ behavior: "smooth", block: "center" });
    inputEl.focus();
  });

  function runTimerInterval() {
    clearInterval(timer);
    timer = setInterval(() => {
      elapsedSeconds++;
      if (mode === "timed") {
        timeLeft--;
        timeEl.textContent = formatTime(timeLeft);
        updateStats();
        if (timeLeft <= 0) endTest();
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
    const levelText = difficultySelectEl.options[difficultySelectEl.selectedIndex].text;
    const paraTextTitle =
      difficultySelectEl.value !== "custom" && paragraphSelectEl.selectedIndex >= 0
        ? ` (${paragraphSelectEl.options[paragraphSelectEl.selectedIndex].text})`
        : "";
    const levelLabel = `${levelText}${paraTextTitle}`;
    const durationLabel =
      mode === "free" ? `${formatTime(elapsedSeconds)} (Free)` : formatTime(elapsedSeconds);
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
      updateLiveWordPreview("");
      return;
    }
    const wordSpans = quoteEl.querySelectorAll(".word");
    const targetWord = words[currentWordIndex];
    const currentSpan = wordSpans[currentWordIndex];
    currentSpan.classList.remove("active");

    if (typedWord === targetWord) {
      currentSpan.textContent = typedWord;
      currentSpan.classList.add("correct");
      correctWords++;
    } else {
      currentSpan.innerHTML = `<span class="typed-wrong">${escapeHtml(typedWord)}</span> <span class="expected-bracket">(${escapeHtml(targetWord)})</span>`;
      currentSpan.classList.add("incorrect");
      wrongWords++;
      wrongWordRecords.push({ typed: typedWord, expected: targetWord });
      playErrorSound();
    }

    lockedHistory.push(typedWord);
    lockedPreviewEl.textContent = lockedHistory.slice(-3).join(" ");
    inputEl.value = "";
    lastValidInput = "";
    currentWordIndex++;
    if (currentWordIndex < wordSpans.length) {
      const nextSpan = wordSpans[currentWordIndex];
      nextSpan.classList.add("active");
      scrollToActiveWord();
    } else {
      endTest();
    }
    updateStats();
  }

  inputEl.addEventListener("focus", () => {
    setTimeout(() => {
      typingBoxEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      scrollToActiveWord();
    }, 250);
  });

  fontSizeSliderEl.addEventListener("input", () => {
    const size = fontSizeSliderEl.value;
    fontSizeValEl.textContent = `${size}px`;
    quoteEl.style.fontSize = `${size}px`;
    scrollToActiveWord();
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
    if (!backspaceToggleEl.checked && e.inputType && e.inputType.startsWith("delete")) {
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
    if (!isRunning && val.trim().length > 0) startTest();
    if (val.endsWith(" ")) {
      evaluateCurrentWord();
    } else {
      lastValidInput = inputEl.value;
      updateLiveWordPreview(val);
    }
  });

  pauseBtn.addEventListener("click", togglePause);
  finishBtn.addEventListener("click", endTest);
  restartBtn.addEventListener("click", () => {
    resetTest();
    inputEl.focus();
  });
  printBtn.addEventListener("click", () => window.print());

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

  loadSavedCustomAudio();
  populateParagraphDropdown();
  loadHistory();
  resetTest();
});