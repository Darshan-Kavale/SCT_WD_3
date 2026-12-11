// QuizVerse – quiz engine in plain JavaScript
const POINTS = 10;                                   // points per correct answer
const TIME_LIMIT = { easy: 30, medium: 25, hard: 20 }; // seconds per question
const BEST_KEY = "quizverse-best";
const TYPE_LABEL = { s: "Single choice", m: "Select all that apply", f: "Fill in the blank" };
const CAT_NAME = { gk: "General Knowledge", science: "Science", tech: "Technology", cs: "Computer Science", sports: "Sports", history: "History" };

// Question bank: [category, difficulty, type, question, options, answer, explanation]
// type s = single choice (answer = index), m = multi-select (answer = indices), f = fill-in (answer = accepted words)
const BANK = [
  ["gk", "easy", "s", "Which is the largest ocean on Earth?", ["Atlantic", "Indian", "Pacific", "Arctic"], 2, "The Pacific covers about one third of Earth's surface."],
  ["gk", "easy", "f", "The capital city of Japan is ____.", null, ["tokyo"], "Tokyo has been Japan's capital since 1868."],
  ["gk", "medium", "m", "Which of these are primary colours of light?", ["Red", "Green", "Blue", "Yellow"], [0, 1, 2], "Light mixes additively: red, green and blue combine to make white."],
  ["gk", "medium", "s", "How many continents are there in the most common model?", ["5", "6", "7", "8"], 2, "The seven-continent model is the one taught most widely."],
  ["gk", "hard", "s", "Which country has the most time zones, counting its overseas territories?", ["USA", "Russia", "France", "UK"], 2, "With its territories, France spans 12 time zones."],
  ["gk", "hard", "f", "The currency of Switzerland is the Swiss ____.", null, ["franc"], "Switzerland uses the Swiss franc (CHF)."],
  ["science", "easy", "s", "Which gas do plants absorb for photosynthesis?", ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], 1, "Plants take in CO₂ and release oxygen."],
  ["science", "easy", "f", "Pure water freezes at ____ degrees Celsius.", null, ["0", "zero"], "At standard pressure, water freezes at 0 °C."],
  ["science", "medium", "m", "Which of these are noble gases?", ["Helium", "Neon", "Nitrogen", "Argon"], [0, 1, 3], "Nitrogen is in group 15; the others are group 18 noble gases."],
  ["science", "medium", "s", "What is the chemical symbol for sodium?", ["So", "Sd", "Na", "S"], 2, "Na comes from the Latin name natrium."],
  ["science", "hard", "s", "What is the approximate speed of light in a vacuum?", ["300,000 km/s", "150,000 km/s", "30,000 km/s", "3,000 km/s"], 0, "Light travels at about 299,792 km per second."],
  ["science", "hard", "f", "Cell division that makes two identical daughter cells is called ____.", null, ["mitosis"], "Mitosis produces two genetically identical cells."],
  ["tech", "easy", "s", "What does \"WWW\" stand for?", ["World Wide Web", "Wide World Web", "Web World Wide", "World Web Wide"], 0, "Tim Berners-Lee invented the World Wide Web in 1989."],
  ["tech", "easy", "f", "The \"S\" in HTTPS stands for ____.", null, ["secure"], "HTTPS is HTTP secured with TLS encryption."],
  ["tech", "medium", "m", "Which of these are web browsers?", ["Firefox", "Chrome", "Linux", "Safari"], [0, 1, 3], "Linux is an operating system kernel, not a browser."],
  ["tech", "medium", "s", "Which company maintains the Android operating system?", ["Apple", "Google", "Microsoft", "Samsung"], 1, "Google acquired Android Inc. in 2005 and leads its development."],
  ["tech", "hard", "s", "Which protocol assigns IP addresses to devices automatically?", ["DNS", "DHCP", "FTP", "SMTP"], 1, "DHCP (Dynamic Host Configuration Protocol) hands out IP addresses."],
  ["tech", "hard", "f", "An IPv6 address is ____ bits long.", null, ["128"], "IPv6 uses 128-bit addresses; IPv4 uses 32 bits."],
  ["cs", "easy", "s", "What does CPU stand for?", ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Core Processing Unit"], 0, "The CPU executes a program's instructions."],
  ["cs", "easy", "f", "The binary number system uses only the digits 0 and ____.", null, ["1", "one"], "Binary is base 2, so it has only 0 and 1."],
  ["cs", "medium", "m", "Which of these are programming languages?", ["Python", "Java", "HTML", "C"], [0, 1, 3], "HTML is a markup language: it describes content but cannot express logic."],
  ["cs", "medium", "s", "Which data structure follows Last In, First Out (LIFO)?", ["Queue", "Stack", "Array", "Tree"], 1, "A stack removes the most recently added item first."],
  ["cs", "hard", "s", "What is the time complexity of binary search on a sorted array?", ["O(n)", "O(log n)", "O(n log n)", "O(1)"], 1, "Each step halves the search space, giving O(log n)."],
  ["cs", "hard", "m", "Which sorting algorithms run in O(n log n) time on average?", ["Merge sort", "Quick sort", "Bubble sort", "Heap sort"], [0, 1, 3], "Bubble sort averages O(n²)."],
  ["sports", "easy", "s", "How many players does a football (soccer) team have on the field?", ["9", "10", "11", "12"], 2, "Each side fields 11 players, including the goalkeeper."],
  ["sports", "easy", "f", "In cricket, six legal deliveries make one ____.", null, ["over"], "An over is six legal balls bowled by one bowler."],
  ["sports", "medium", "m", "Which of these sports are played with a racket?", ["Tennis", "Badminton", "Golf", "Squash"], [0, 1, 3], "Golf uses clubs, not rackets."],
  ["sports", "medium", "s", "How often are the Summer Olympic Games normally held?", ["Every 2 years", "Every 4 years", "Every 5 years", "Every 3 years"], 1, "The Summer Olympics run on a four-year cycle."],
  ["sports", "hard", "s", "Which country won the first FIFA World Cup in 1930?", ["Brazil", "Italy", "Uruguay", "Argentina"], 2, "Uruguay hosted and won, beating Argentina 4–2 in the final."],
  ["sports", "hard", "f", "The perfect score in one game of ten-pin bowling is ____.", null, ["300"], "Twelve strikes in a row give a perfect 300."],
  ["history", "easy", "s", "Who was the first President of the United States?", ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"], 1, "George Washington served from 1789 to 1797."],
  ["history", "easy", "f", "The Great Wall is located in ____.", null, ["china"], "The Great Wall stretches across northern China."],
  ["history", "medium", "m", "Which of these were major Allied Powers in World War II?", ["United Kingdom", "United States", "Japan", "Soviet Union"], [0, 1, 3], "Japan fought with the Axis Powers."],
  ["history", "medium", "s", "In which year did India gain independence?", ["1945", "1947", "1950", "1942"], 1, "India became independent on 15 August 1947."],
  ["history", "hard", "s", "Emperor Ashoka ruled which empire?", ["Gupta", "Maurya", "Mughal", "Chola"], 1, "Ashoka was the third ruler of the Maurya Empire."],
  ["history", "hard", "f", "The Berlin Wall fell in the year ____.", null, ["1989"], "The wall opened on 9 November 1989."],
].map(([cat, diff, type, q, opts, ans, exp]) => ({ cat, diff, type, q, opts, ans, exp }));

const $ = (id) => document.getElementById(id);
let state = null;   // current game
let audioCtx = null;

/* ---------- Helpers ---------- */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
const normalize = (s) => String(s).trim().toLowerCase().replace(/\s+/g, " ");
const current = () => state.questions[state.index];
const currentAnswer = () => state.answers[state.index];
const formatTime = (ms) => { const s = Math.round(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

function showScreen(id) {
  stopTimer(); // the timer never keeps running on another screen
  document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
  window.scrollTo(0, 0);
}

/* ---------- Building a quiz ---------- */
// Picks the chosen category + difficulty first, then tops up from the same category,
// then other categories, so 15-question games are always possible.
function buildQuestions(cat, diff, count) {
  const pick = (fn) => shuffle(BANK.filter(fn));
  const pool = [
    ...pick((q) => q.cat === cat && q.diff === diff),
    ...pick((q) => q.cat === cat && q.diff !== diff),
    ...pick((q) => q.cat !== cat),
  ].slice(0, count);

  return pool.map((q) => {
    if (q.type === "f") return { ...q };
    // Shuffle options and remap the correct indices to their new positions
    const order = shuffle(q.opts.map((_, i) => i));
    const correct = [].concat(q.ans);
    return {
      ...q,
      opts: order.map((i) => q.opts[i]),
      ans: order.map((orig, newIdx) => (correct.includes(orig) ? newIdx : -1)).filter((i) => i >= 0),
    };
  });
}

function startQuiz() {
  const diff = $("difficulty").value;
  const limit = TIME_LIMIT[diff];
  const questions = buildQuestions($("category").value, diff, Number($("count").value));
  state = {
    questions, index: 0, limit, startedAt: Date.now(), timerId: null,
    // status: open | correct | wrong | timeout | skipped
    answers: questions.map(() => ({ value: null, status: "open", timeLeft: limit })),
  };
  showScreen("quiz");
  renderQuestion();
}

/* ---------- Rendering ---------- */
function renderQuestion() {
  stopTimer();
  const q = current(), a = currentAnswer(), total = state.questions.length;
  const locked = a.status !== "open";

  $("qCounter").textContent = `Question ${state.index + 1} of ${total}`;
  $("qType").textContent = TYPE_LABEL[q.type];
  $("progressBar").style.width = `${((state.index + 1) / total) * 100}%`;
  $("questionText").textContent = q.q;

  const area = $("answerArea");
  area.innerHTML = "";
  area.className = "answers" + (q.type === "m" ? " multi" : "");

  if (q.type === "f") {
    const input = document.createElement("input");
    input.className = "fill";
    input.placeholder = "Type your answer";
    input.setAttribute("aria-label", "Your answer");
    input.value = a.value || "";
    input.disabled = locked;
    input.addEventListener("input", () => { a.value = input.value; });
    area.append(input);
    if (!locked) input.focus();
  } else {
    q.opts.forEach((text, i) => {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.innerHTML = `<span class="key">${"ABCD"[i]}</span><span class="txt"></span>`;
      btn.querySelector(".txt").textContent = text;
      const picked = (a.value || []).includes(i);
      btn.classList.toggle("selected", picked);
      btn.setAttribute("aria-pressed", picked);
      if (locked) {
        btn.disabled = true;
        if (q.ans.includes(i)) btn.classList.add("correct");
        else if (picked) btn.classList.add("wrong");
      }
      btn.addEventListener("click", () => selectOption(i));
      area.append(btn);
    });
  }

  $("prevBtn").disabled = state.index === 0;
  $("nextBtn").textContent = state.index === total - 1 ? "See Results" : "Next";
  $("submitBtn").disabled = locked;
  showFeedback();

  if (locked) { $("timer").textContent = "Done"; $("timer").classList.remove("low"); $("timeBar").style.width = "0"; }
  else startTimer();
}

function selectOption(i) {
  const q = current(), a = currentAnswer();
  if (a.status !== "open" || q.type === "f" || i >= q.opts.length) return;
  const chosen = a.value || [];
  // Single choice replaces the selection; multi-select toggles the option
  a.value = q.type === "s" ? [i] : chosen.includes(i) ? chosen.filter((x) => x !== i) : [...chosen, i];
  document.querySelectorAll(".option").forEach((btn, j) => {
    btn.classList.toggle("selected", a.value.includes(j));
    btn.setAttribute("aria-pressed", a.value.includes(j));
  });
  if ($("feedback").classList.contains("warn")) showFeedback();
}

const correctText = (q) => (q.type === "f" ? q.ans[0] : q.ans.map((i) => q.opts[i]).join(", "));
function userText(q, a) {
  if (q.type === "f") return a.value && a.value.trim() ? a.value.trim() : "No answer";
  return a.value && a.value.length ? a.value.map((i) => q.opts[i]).join(", ") : "No answer";
}

function showFeedback(warning) {
  const box = $("feedback"), q = current(), a = currentAnswer();
  if (warning) { box.className = "feedback warn"; box.textContent = warning; return; }
  if (a.status === "open") { box.className = "feedback hidden"; return; }
  const title = { correct: `Correct! +${POINTS} points`, wrong: "Incorrect", timeout: "Time's up – no answer given", skipped: "Not answered" }[a.status];
  box.className = `feedback ${a.status}`;
  box.innerHTML = "<strong></strong><p class='ans'></p><p class='exp'></p>";
  box.querySelector("strong").textContent = title;
  box.querySelector(".ans").textContent = a.status === "correct" ? "" : `Correct answer: ${correctText(q)}`;
  box.querySelector(".exp").textContent = q.exp;
}

/* ---------- Timer ---------- */
// Uses a deadline timestamp so the countdown stays accurate even if the tab lags.
function startTimer() {
  const a = currentAnswer();
  const deadline = Date.now() + a.timeLeft * 1000;
  const tick = () => {
    a.timeLeft = Math.max(0, (deadline - Date.now()) / 1000);
    const secs = Math.ceil(a.timeLeft);
    $("timer").textContent = `${secs}s`;
    $("timer").classList.toggle("low", secs <= 5);
    $("timeBar").style.width = `${(a.timeLeft / state.limit) * 100}%`;
    if (a.timeLeft <= 0) { stopTimer(); submitAnswer(true); }
  };
  tick();
  state.timerId = setInterval(tick, 200);
}
function stopTimer() {
  if (state && state.timerId) { clearInterval(state.timerId); state.timerId = null; }
}

/* ---------- Answering ---------- */
function isCorrect(q, value) {
  if (q.type === "f") return q.ans.includes(normalize(value));
  // Exact match: every correct option chosen and nothing extra
  return value.length === q.ans.length && value.every((i) => q.ans.includes(i));
}

function submitAnswer(timedOut = false) {
  const q = current(), a = currentAnswer();
  if (a.status !== "open") return; // blocks repeat submissions and duplicate points
  const empty = q.type === "f" ? !(a.value || "").trim() : !(a.value || []).length;
  if (empty && !timedOut) { showFeedback(q.type === "f" ? "Type an answer before submitting." : "Select an answer before submitting."); return; }
  stopTimer();
  a.status = empty ? "timeout" : isCorrect(q, a.value) ? "correct" : "wrong";
  playSound(a.status === "correct");
  renderQuestion();
}

function move(step) {
  const next = state.index + step;
  if (next >= state.questions.length) return finishQuiz();
  if (next < 0) return;
  state.index = next;
  renderQuestion();
}

function finishQuiz() {
  const open = state.answers.filter((a) => a.status === "open").length;
  if (open && !confirm(`${open} question(s) are not submitted yet and will count as unanswered. End the quiz now?`)) return;
  stopTimer();
  state.answers.forEach((a) => { if (a.status === "open") a.status = "skipped"; });
  showResults();
}

/* ---------- Results ---------- */
function showResults() {
  const total = state.questions.length;
  const count = (s) => state.answers.filter((a) => a.status === s).length;
  const correct = count("correct"), wrong = count("wrong"), unanswered = total - correct - wrong;
  const score = correct * POINTS;
  const pct = Math.round((correct / total) * 100);
  const accuracy = correct + wrong ? Math.round((correct / (correct + wrong)) * 100) : 0;
  const level = pct >= 90 ? "Quiz Master" : pct >= 70 ? "Excellent" : pct >= 40 ? "Good" : "Beginner";
  const msg = pct >= 90 ? ["Outstanding!", "You crushed it. That's Quiz Master territory."]
    : pct >= 70 ? ["Great job!", "Excellent knowledge – a little more and you're a master."]
    : pct >= 40 ? ["Nice effort!", "Good work. Review the answers to level up."]
    : ["Keep going!", "Every quiz makes you sharper. Try again!"];

  $("resultTitle").textContent = msg[0];
  $("resultMsg").textContent = msg[1];
  $("levelText").textContent = level;
  $("sScore").textContent = `${score}/${total * POINTS}`;
  $("sCorrect").textContent = correct;
  $("sWrong").textContent = wrong;
  $("sSkip").textContent = unanswered;
  $("sAcc").textContent = `${accuracy}%`;
  $("sTime").textContent = formatTime(Date.now() - state.startedAt);
  $("review").classList.add("hidden");
  $("reviewBtn").textContent = "Review Answers";

  saveBest(pct, score, total);
  showScreen("results");
  animateRing(pct);
  buildReview();
}

function animateRing(pct) {
  const ring = $("ringFg"), circ = 339.3;
  ring.style.transition = "none";
  ring.style.strokeDashoffset = circ;
  ring.getBoundingClientRect(); // force reflow so the animation restarts
  ring.style.transition = "";
  ring.style.strokeDashoffset = circ * (1 - pct / 100);
  // Count the percentage up alongside the ring
  const start = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - start) / 1400);
    $("pctText").textContent = `${Math.round(pct * t)}%`;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function buildReview() {
  const list = $("review");
  list.innerHTML = "";
  state.questions.forEach((q, i) => {
    const a = state.answers[i];
    const item = document.createElement("div");
    item.className = `review-item ${a.status}`;
    const label = a.status === "correct" ? "✔ Correct" : a.status === "wrong" ? "✘ Incorrect" : "⏱ Unanswered";
    const lines = [`${label}`, `Your answer: ${userText(q, a)}`, `Correct answer: ${correctText(q)}`, q.exp];
    const h = document.createElement("h3");
    h.textContent = `${i + 1}. ${q.q}`;
    item.append(h);
    lines.forEach((t) => { const p = document.createElement("p"); p.textContent = t; item.append(p); });
    list.append(item);
  });
}

/* ---------- Best score (localStorage) ---------- */
function loadBest() {
  try { return JSON.parse(localStorage.getItem(BEST_KEY)); } catch { return null; }
}
function saveBest(pct, score, total) {
  const best = loadBest();
  if (!best || pct > best.pct || (pct === best.pct && score > best.score)) {
    try { localStorage.setItem(BEST_KEY, JSON.stringify({ pct, score, total, cat: CAT_NAME[$("category").value] })); } catch { /* storage unavailable */ }
  }
  showBest();
}
function showBest() {
  const best = loadBest();
  $("bestScore").textContent = best ? `${best.pct}% (${best.score}/${best.total * POINTS} pts, ${best.cat})` : "No games yet";
}

/* ---------- Sound (Web Audio, no files needed) ---------- */
function playSound(success) {
  if (!$("soundToggle").checked) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = success ? [523, 659, 784] : [220, 165];
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      const t = audioCtx.currentTime + i * 0.11;
      osc.type = success ? "sine" : "square";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.22);
    });
  } catch { /* audio not supported */ }
}
function syncSoundIcon() {
  $("soundBtn").textContent = $("soundToggle").checked ? "🔊" : "🔇";
  try { localStorage.setItem("quizverse-sound", $("soundToggle").checked ? "on" : "off"); } catch {}
}

/* ---------- Events ---------- */
$("startBtn").addEventListener("click", startQuiz);
$("submitBtn").addEventListener("click", () => submitAnswer());
$("prevBtn").addEventListener("click", () => move(-1));
$("nextBtn").addEventListener("click", () => move(1));
$("finishBtn").addEventListener("click", finishQuiz);
$("restartBtn").addEventListener("click", () => { if (confirm("Restart with new questions? Your current progress will be lost.")) startQuiz(); });
$("quitBtn").addEventListener("click", () => { if (confirm("Leave this quiz and return home? Progress will be lost.")) showScreen("home"); });
$("againBtn").addEventListener("click", startQuiz);
$("homeBtn").addEventListener("click", () => showScreen("home"));
$("reviewBtn").addEventListener("click", () => {
  const hidden = $("review").classList.toggle("hidden");
  $("reviewBtn").textContent = hidden ? "Review Answers" : "Hide Review";
});
$("soundToggle").addEventListener("change", syncSoundIcon);
$("soundBtn").addEventListener("click", () => { $("soundToggle").checked = !$("soundToggle").checked; syncSoundIcon(); });

// Keyboard: Enter submits / moves on, arrows navigate, 1-4 or A-D pick options
document.addEventListener("keydown", (e) => {
  if (!$("quiz").classList.contains("active")) return;
  const typing = e.target.tagName === "INPUT";
  if (e.key === "Enter") {
    e.preventDefault();
    currentAnswer().status === "open" ? submitAnswer() : move(1);
  } else if (!typing && e.key === "ArrowRight") move(1);
  else if (!typing && e.key === "ArrowLeft") move(-1);
  else if (!typing && !e.ctrlKey && !e.metaKey) {
    const idx = "1234".indexOf(e.key) >= 0 ? "1234".indexOf(e.key) : "abcd".indexOf(e.key.toLowerCase());
    if (e.key.length === 1 && idx >= 0) selectOption(idx);
  }
});

// Initial setup
try { if (localStorage.getItem("quizverse-sound") === "off") $("soundToggle").checked = false; } catch {}
syncSoundIcon();
showBest();
