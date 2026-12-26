const paragraphs = [
  "Despite substantial evidence for multiple glaciations in Britain and Scandinavia during the Quaternary, the interaction between these ice masses in eastern England and in the North Sea remains unclear. There is extensive evidence of large Scandinavian and British ice sheets in the North Sea during each of the main glacial stages (Ehlers et al. 1984; Sejrup et al. 2005; Davies et al. 2011). Coalescence of the British-Irish Ice Sheet (BIIS) and Fennoscandian Ice Sheet (FIS) have been suggested during MIS 12, MIS 6 and the Devensian (MIS 5d-2) (Catt and Penny 1966; Catt and Digby 1988; Bowen 1999; Carr et al. 2006; Catt 2007; Davies et al. 2009; 2012), with Scandinavian ice reaching the coast of eastern England during MIS 6 and MIS 12. However, recent research in north Norfolk has challenged this argument, suggesting that the North Sea Drift tills, which were traditionally thought to comprise Scandinavian and Scottish tills, have purely a Scottish provenance, and may in fact be older than MIS 12 (Lee et al. 2002; 2004; 2012).Bowen, D.Q., 1999. On the correlation and classification of Quaternary deposits and land-sea correlations, A Revised Correlation of Quaternary Deposits in the British Isles. Geological Society Special Report, Special Report 23. Geological Society of London, London, pp. 1-10.Carr, S.J., Holmes, R., van der Meer, J.J.M. and Rose, J., 2006. The Last Glacial Maximum in the North Sea: Micromorphological evidence of extensive glaciation. Journal of "
];

const totalTime = 300;

const quoteBox = document.getElementById("quote-box");
const inputBox = document.getElementById("input-box");
const timerEl = document.getElementById("timer");
const mistakesEl = document.getElementById("mistakes");
const restartBtn = document.getElementById("restart-btn");
const tryAgainBtn = document.getElementById("try-again-btn");

const resultCard = document.getElementById("result-card");
const finalWpmEl = document.getElementById("final-wpm");
const finalAccuracyEl = document.getElementById("final-accuracy");
const finalMistakesEl = document.getElementById("final-mistakes");

let currentText = "";
let timeLeft = totalTime;
let timerId = null;
let isStarted = false;
let mistakes = 0;

function loadParagraph() {
  const randomIndex = Math.floor(Math.random() * paragraphs.length);
  currentText = paragraphs[randomIndex];
  quoteBox.innerHTML = "";

  currentText.split("").forEach((char, index) => {
    const span = document.createElement("span");
    span.innerText = char;
    if (index === 0) span.classList.add("current");
    quoteBox.appendChild(span);
  });
}

function resetTest() {
  clearInterval(timerId);
  timeLeft = totalTime;
  timerId = null;
  isStarted = false;
  mistakes = 0;

  timerEl.innerText = timeLeft;
  mistakesEl.innerText = mistakes;
  inputBox.value = "";
  inputBox.disabled = false;
  resultCard.classList.add("hidden");

  loadParagraph();
  inputBox.focus();
}

function showResult() {
  clearInterval(timerId);
  inputBox.disabled = true;

  const elapsedSeconds = Math.max(totalTime - timeLeft, 1);
  const typedChars = inputBox.value.length;
  const correctChars = Math.max(typedChars - mistakes, 0);

  // मानक 1 शब्द = 5 कैरेक्टर के हिसाब से WPM
  const wpm = Math.round((correctChars / 5) / (elapsedSeconds / 300));
  const accuracy =
    typedChars > 0 ? Math.round((correctChars / typedChars) * 100) : 0;

  finalWpmEl.innerText = isNaN(wpm) ? 0 : wpm;
  finalAccuracyEl.innerText = `${accuracy}%`;
  finalMistakesEl.innerText = mistakes;

  resultCard.classList.remove("hidden");
}

function startTimer() {
  timerId = setInterval(() => {
    timeLeft--;
    timerEl.innerText = timeLeft;

    if (timeLeft <= 0) {
      showResult();
    }
  }, 1000);
}

inputBox.addEventListener("input", () => {
  if (!isStarted) {
    isStarted = true;
    startTimer();
  }

  const spans = quoteBox.querySelectorAll("span");
  const typedArr = inputBox.value.split("");
  let currentMistakes = 0;

  spans.forEach((span, idx) => {
    span.classList.remove("correct", "incorrect", "current");
    const typedChar = typedArr[idx];

    if (typedChar == null) {
      if (idx === typedArr.length) {
        span.classList.add("current");
      }
    } else if (typedChar === span.innerText) {
      span.classList.add("correct");
    } else {
      span.classList.add("incorrect");
      currentMistakes++;
    }
  });

  mistakes = currentMistakes;
  mistakesEl.innerText = mistakes;

  const textDisplay = document.getElementById('text-display');
const textInput = document.getElementById('text-input');

const paragraph = "Yahan aapka typing test ka paragraph aayega.";
// Paragraph ko words me divide karna
const words = paragraph.split(' ');
let currentWordIndex = 0;

// Har word ko <span> me daal kar screen par dikhana
function renderWords() {
  textDisplay.innerHTML = words
    .map((word, index) => `<span id="word-${index}">${word}</span>`)
    .join(' ');
  
  // Pehle word ko highlight karna
  highlightCurrentWord();
}

// Current word par highlight class lagana
function highlightCurrentWord() {
  // Purane highlight ko hatana
  document.querySelectorAll('#text-display span').forEach(span => {
    span.classList.remove('highlight');
  });

  // Naye word ko highlight karna
  const currentSpan = document.getElementById(`word-${currentWordIndex}`);
  if (currentSpan) {
    currentSpan.classList.add('highlight');
  }
}

// Jab user type kare aur Space dabaye
textInput.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    e.preventDefault(); // Input box me extra space aane se rokne ke liye
    
    // Agle word par badhna
    currentWordIndex++;
    highlightCurrentWord();
    
    // Input box ko khali karna agle word ke liye
    textInput.value = '';
  }
});

// Page load hote hi words show karna
renderWords();


  // पूरा पैराग्राफ टाइप हो जाने पर भी रिजल्ट दिखाएँ
  if (typedArr.length >= currentText.length) {
    showResult();
  }
});

restartBtn.addEventListener("click", resetTest);
tryAgainBtn.addEventListener("click", resetTest);

resetTest();