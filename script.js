const questions = [
  {
    q: "What is the capital city of Japan?",
    opts: ["Beijing", "Seoul", "Tokyo", "Bangkok"],
    ans: 2
  },
  {
    q: "How many planets are in our Solar System?",
    opts: ["7", "8", "9", "10"],
    ans: 1
  },
  {
    q: "Which element has the chemical symbol 'O'?",
    opts: ["Gold", "Oxygen", "Osmium", "Oganesson"],
    ans: 1
  },
  {
    q: "Who painted the Mona Lisa?",
    opts: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Caravaggio"],
    ans: 2
  },
  {
    q: "What is the largest ocean on Earth?",
    opts: ["Atlantic", "Indian", "Arctic", "Pacific"],
    ans: 3
  },
  {
    q: "In which year did World War II end?",
    opts: ["1943", "1944", "1945", "1946"],
    ans: 2
  },
  {
    q: "What is the smallest prime number?",
    opts: ["0", "1", "2", "3"],
    ans: 2
  },
  {
    q: "Which country is home to the Great Barrier Reef?",
    opts: ["Brazil", "Indonesia", "Australia", "Philippines"],
    ans: 2
  },
  {
    q: "What gas do plants absorb from the atmosphere during photosynthesis?",
    opts: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    ans: 2
  },
  {
    q: "How many sides does a hexagon have?",
    opts: ["5", "6", "7", "8"],
    ans: 1
  }
];

const letters = ['A', 'B', 'C', 'D'];
let current = 0;
let score = 0;
let answered = false;
let timer = null;
let timeLeft = 20;

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
    s.style.display = 'none';
  });
  const s = document.getElementById(id);
  s.style.display = 'block';
  requestAnimationFrame(() => s.classList.add('active'));
}

function startQuiz() {
  current = 0;
  score = 0;
  answered = false;
  showScreen('screen-quiz');
  loadQuestion();
}

function loadQuestion() {
  answered = false;
  const q = questions[current];

  document.getElementById('q-current').textContent = current + 1;
  document.getElementById('q-num-bg').textContent = current + 1;
  document.getElementById('live-score').textContent = score;
  document.getElementById('progress-fill').style.width = ((current + 1) / questions.length * 100) + '%';
  document.getElementById('question-text').textContent = q.q;

  const container = document.getElementById('options-container');
  container.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span>${opt}`;
    btn.onclick = () => selectOption(i);
    container.appendChild(btn);
  });

  document.getElementById('feedback').className = 'feedback';
  document.getElementById('btn-next').className = 'btn-next';

  startTimer();
}

function startTimer() {
  clearInterval(timer);
  timeLeft = 20;
  updateTimerUI();
  timer = setInterval(() => {
    timeLeft--;
    updateTimerUI();
    if (timeLeft <= 0) {
      clearInterval(timer);
      if (!answered) timeOut();
    }
  }, 1000);
}

function updateTimerUI() {
  const el = document.getElementById('timer-text');
  el.textContent = timeLeft + 's';
  el.className = 'timer-text' + (timeLeft <= 5 ? ' urgent' : '');
}

function timeOut() {
  answered = true;
  const q = questions[current];
  const btns = document.querySelectorAll('.option');
  btns.forEach(b => b.disabled = true);
  btns[q.ans].classList.add('correct');

  const fb = document.getElementById('feedback');
  fb.className = 'feedback wrong-fb show';
  document.getElementById('feedback-icon').textContent = '⏱';
  document.getElementById('feedback-text').textContent = "Time's up! The correct answer was " + q.opts[q.ans];

  document.getElementById('btn-next').className = 'btn-next show';
}

function selectOption(idx) {
  if (answered) return;
  answered = true;
  clearInterval(timer);

  const q = questions[current];
  const btns = document.querySelectorAll('.option');
  btns.forEach(b => b.disabled = true);

  const fb = document.getElementById('feedback');

  if (idx === q.ans) {
    btns[idx].classList.add('correct');
    score++;
    document.getElementById('live-score').textContent = score;
    fb.className = 'feedback correct-fb show';
    document.getElementById('feedback-icon').textContent = '✓';
    document.getElementById('feedback-text').textContent = 'Correct! Great job!';
  } else {
    btns[idx].classList.add('wrong');
    btns[q.ans].classList.add('correct');
    fb.className = 'feedback wrong-fb show';
    document.getElementById('feedback-icon').textContent = '✗';
    document.getElementById('feedback-text').textContent = 'Wrong! Correct answer: ' + q.opts[q.ans];
  }

  document.getElementById('btn-next').className = 'btn-next show';
}

function nextQuestion() {
  current++;
  if (current >= questions.length) {
    showResults();
  } else {
    loadQuestion();
  }
}

function showResults() {
  const pct = Math.round((score / questions.length) * 100);
  const wrong = questions.length - score;

  document.getElementById('r-correct').textContent = score;
  document.getElementById('r-wrong').textContent = wrong;
  document.getElementById('r-pct').textContent = pct + '%';
  document.getElementById('result-pct').textContent = pct + '%';

  let title, sub;
  if (pct === 100) { title = 'PERFECT!'; sub = "Flawless! You got every single question right!"; }
  else if (pct >= 80) { title = 'EXCELLENT!'; sub = "Outstanding performance! You really know your stuff."; }
  else if (pct >= 60) { title = 'WELL DONE!'; sub = "Good job! A bit more study and you'll be unstoppable."; }
  else if (pct >= 40) { title = 'NOT BAD!'; sub = "A decent effort. Keep practicing and you'll improve!"; }
  else { title = 'KEEP TRYING!'; sub = "Don't give up — practice makes perfect!"; }

  document.getElementById('result-title').textContent = title;
  document.getElementById('result-sub').textContent = `You answered ${score} out of ${questions.length} correctly.`;

  // determine ring color
  const ring = document.getElementById('ring-fill');
  ring.style.stroke = pct >= 80 ? 'var(--correct)' : pct >= 50 ? 'var(--accent)' : 'var(--wrong)';

  showScreen('screen-result');

  // animate ring
  requestAnimationFrame(() => {
    const circumference = 326.7;
    const offset = circumference - (pct / 100) * circumference;
    ring.style.strokeDashoffset = offset;
  });
}

function restartQuiz() {
  startQuiz();
}

function showStart() {
  showScreen('screen-start');
}