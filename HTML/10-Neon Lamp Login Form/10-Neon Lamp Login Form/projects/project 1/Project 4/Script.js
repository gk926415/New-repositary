const paragraphs = [
  "Despite substantial evidence for multiple glaciations in Britain and Scandinavia during the Quaternary, the interaction between these ice masses in eastern England and in the North Sea remains unclear. There is extensive evidence of large Scandinavian and British ice sheets in the North Sea during each of the main glacial stages (Ehlers et al. 1984; Sejrup et al. 2005; Davies et al. 2011). Coalescence of the British-Irish Ice Sheet (BIIS) and Fennoscandian Ice Sheet (FIS) have been suggested during MIS 12, MIS 6 and the Devensian (MIS 5d-2) (Catt and Penny 1966; Catt and Digby 1988; Bowen 1999; Carr et al. 2006; Catt 2007; Davies et al. 2009; 2012), with Scandinavian ice reaching the coast of eastern England during MIS 6 and MIS 12. However, recent research in north Norfolk has challenged this argument, suggesting that the North Sea Drift tills, which were traditionally thought to comprise Scandinavian and Scottish tills, have purely a Scottish provenance, and may in fact be older than MIS 12 (Lee et al. 2002; 2004; 2012).Bowen, D.Q., 1999. On the correlation and classification of Quaternary deposits and land-sea correlations, A Revised Correlation of Quaternary Deposits in the British Isles. Geological Society Special Report, Special Report 23. Geological Society of London, London, pp. 1-10 Carr, S.J., Holmes, R., van der Meer, J.J.M. and Rose, J., 2006. The Last Glacial Maximum in the North Sea: Micromorphological evidence of extensive glaciation. Journal of "
];

const durationSelect = document.getElementById("duration");
const timeEl = document.getElementById("time");
const restartBtn = document.getElementById("restart-btn");
const textDisplay = document.getElementById("text-display");
const inputBox = document.getElementById("input-box");
const resultBox = document.getElementById("result-box");
const wpmEl = document.getElementById("wpm");
const errorsEl = document.getElementById("errors");
const accuracyEl = document.getElementById("accuracy");

let totalSeconds = 60;
let remainingSeconds = 60;
let timerInterval = null;
let isRunning = false;
let currentWordIndex = 0;
let totalErrors = 0;
let correctChars = 0;
let typedChars = 0;

function formatTime(sec) {
  const mins = Math.floor(sec / 60);
  const secs = sec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function loadText() {
  const randomPara = paragraphs[Math.floor(Math.random() * paragraphs.length)];
  const words = randomPara.split(" ");
  textDisplay.innerHTML = "";

  words.forEach((word, wIdx) => {
    const wordSpan = document.createElement("span");
    wordSpan.classList.add("word");
    if (wIdx === 0) wordSpan.classList.add("active");

    for (const ch of word) {
      const charSpan = document.createElement("span");
      charSpan.classList.add("char");
      charSpan.textContent = ch;
      wordSpan.appendChild(charSpan);
    }

    textDisplay.appendChild(wordSpan);
  });
}

function resetTest() {
  clearInterval(timerInterval);
  isRunning = false;
  currentWordIndex = 0;
  totalErrors = 0;
  correctChars = 0;
  typedChars = 0;

  const minutes = parseInt(durationSelect.value, 10);
  totalSeconds = minutes * 60;
  remainingSeconds = totalSeconds;
  timeEl.textContent = formatTime(remainingSeconds);

  inputBox.value = "";
  inputBox.disabled = false;
  resultBox.classList.add("hidden");
  loadText();
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;

  timerInterval = setInterval(() => {
    remainingSeconds--;
    timeEl.textContent = formatTime(remainingSeconds);

    if (remainingSeconds <= 0) {
      finishTest();
    }
  }, 1000);
}

function finishTest() {
  clearInterval(timerInterval);
  isRunning = false;
  inputBox.disabled = true;

  const elapsedMinutes = Math.max((totalSeconds - remainingSeconds) / 60, 1 / 60);
  const wpm = Math.round((correctChars / 5) / elapsedMinutes);
  const accuracy = typedChars > 0 ? Math.max(0, Math.round(((typedChars - totalErrors) / typedChars) * 100)) : 0;

  wpmEl.textContent = wpm;
  errorsEl.textContent = totalErrors;
  accuracyEl.textContent = `${accuracy}%`;
  resultBox.classList.remove("hidden");
}

function updateHighlight() {
  const wordSpans = textDisplay.querySelectorAll(".word");
  const typedValue = inputBox.value;
  const typedWords = typedValue.split(" ");
  currentWordIndex = Math.min(typedWords.length - 1, wordSpans.length - 1);

  wordSpans.forEach((wSpan, idx) => {
    wSpan.classList.toggle("active", idx === currentWordIndex);
  });

  const activeWord = typedWords[currentWordIndex] || "";
  const activeWordSpan = wordSpans[currentWordIndex];
  if (!activeWordSpan) return;

  const charSpans = activeWordSpan.querySelectorAll(".char");
  let wordErrors = 0;

  charSpans.forEach((cSpan, cIdx) => {
    cSpan.classList.remove("correct", "wrong");
    if (cIdx < activeWord.length) {
      if (activeWord[cIdx] === cSpan.textContent) {
        cSpan.classList.add("correct");
      } else {
        cSpan.classList.add("wrong");
        wordErrors++;
      }
    }
  });

  totalErrors = wordErrors;
  typedChars = typedValue.replace(/\s+/g, "").length;
  correctChars = Math.max(0, typedChars - totalErrors);
}

inputBox.addEventListener("input", () => {
  if (!isRunning && inputBox.value.trim().length > 0) {
    startTimer();
  }
  updateHighlight();
});

durationSelect.addEventListener("change", resetTest);
restartBtn.addEventListener("click", resetTest);

resetTest();
