/* =========================================================
   FunLearn – Interactive Kids Learning Adventure
   Modular Vanilla JavaScript
   ========================================================= */

const STORAGE_KEY = "funlearn_adventure_state_v1";

const AGE_LABELS = {
  explorers: "Little Explorers (3–5)",
  smart: "Smart Kids (6–8)",
  genius: "Young Geniuses (9–12)"
};

const ENCOURAGEMENTS = [
  "Amazing!",
  "You're a superstar!",
  "Keep going!",
  "Fantastic job!",
  "Way to go, Explorer!",
  "Brilliant thinking!"
];

const BADGES = [
  { id: "first_star", emoji: "⭐", title: "First Star", desc: "Complete your first game!" },
  { id: "quiz_whiz", emoji: "🦉", title: "Quiz Whiz", desc: "Finish Quiz Master 2 times" },
  { id: "memory_pro", emoji: "🃏", title: "Memory Pro", desc: "Win Memory Match" },
  { id: "math_hero", emoji: "🔢", title: "Math Hero", desc: "Reach Level 2 in Math Adventure" },
  { id: "word_smith", emoji: "🔤", title: "Word Smith", desc: "Build 5 words in Word Builder" },
  { id: "brainiac", emoji: "🧠", title: "Brainiac", desc: "Solve Brain Challenge" },
  { id: "streak_champ", emoji: "🔥", title: "Streak Champ", desc: "Earn 100+ XP" }
];

/* =========================================================
   1. AGE-APPROPRIATE EDUCATIONAL CONTENT
   ========================================================= */
const GAME_DATA = {
  quiz: {
    explorers: [
      { visual: "🍎", q: "Which letter does Apple start with?", opts: ["A", "B", "C", "D"], ans: "A", hint: "Say 'A-A-Apple'!", explain: "Apple starts with the letter A!" },
      { visual: "🐶", q: "What sound does a Dog make?", opts: ["Woof!", "Meow!", "Moo!", "Quack!"], ans: "Woof!", hint: "Puppies bark like this!", explain: "Dogs say Woof! Cats say Meow." },
      { visual: "🔺", q: "What shape has 3 sides?", opts: ["Triangle", "Circle", "Square", "Star"], ans: "Triangle", hint: "Tri means three!", explain: "A Triangle has 3 sides and 3 corners." },
      { visual: "🍌", q: "What color is a ripe Banana?", opts: ["Yellow", "Blue", "Purple", "Black"], ans: "Yellow", hint: "It is the same color as the Sun!", explain: "Ripe bananas are bright Yellow!" },
      { visual: "🖐️", q: "How many fingers are on one hand?", opts: ["5", "2", "10", "8"], ans: "5", hint: "Count them: 1, 2, 3, 4...", explain: "There are 5 fingers on one hand!" },
      { visual: "🐮", q: "Which animal says 'Moo'?", opts: ["Cow", "Duck", "Cat", "Frog"], ans: "Cow", hint: "It lives on a farm and gives milk!", explain: "A Cow says Moo!" }
    ],
    smart: [
      { visual: "🌍", q: "Which planet do we live on?", opts: ["Earth", "Mars", "Venus", "Jupiter"], ans: "Earth", hint: "It's the blue and green planet!", explain: "We live on planet Earth!" },
      { visual: "🐝", q: "What sweet food do bees make?", opts: ["Honey", "Butter", "Jam", "Sugar"], ans: "Honey", hint: "Bears love to eat it!", explain: "Bees collect nectar from flowers to make honey." },
      { visual: "🌱", q: "What do plants need to grow?", opts: ["Sunlight & Water", "Ice Cream", "Darkness", "Sand Only"], ans: "Sunlight & Water", hint: "Think of rain and sunshine!", explain: "Plants use sunlight, water, and air to grow." },
      { visual: "📖", q: "Which word means the opposite of 'Happy'?", opts: ["Sad", "Glad", "Fast", "Tall"], ans: "Sad", hint: "How do you feel when you lose a toy?", explain: "Sad is the opposite of Happy." },
      { visual: "🦁", q: "Which animal is known as the King of the Jungle?", opts: ["Lion", "Rabbit", "Penguin", "Turtle"], ans: "Lion", hint: "It has a big furry mane!", explain: "The Lion is called the King of the Jungle!" }
    ],
    genius: [
      { visual: "🧪", q: "What gas do humans breathe in to stay alive?", opts: ["Oxygen", "Helium", "Nitrogen", "Neon"], ans: "Oxygen", hint: "Plants release this gas!", explain: "Humans breathe in Oxygen from the air." },
      { visual: "🗺️", q: "Which is the largest ocean on Earth?", opts: ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"], ans: "Pacific Ocean", hint: "It lies between Asia and the Americas!", explain: "The Pacific Ocean is the largest and deepest ocean." },
      { visual: "📝", q: "Which word in 'The quick fox jumps' is a verb?", opts: ["jumps", "quick", "fox", "The"], ans: "jumps", hint: "A verb is an action word!", explain: "'Jumps' is the action, so it is the verb." },
      { visual: "☀️", q: "How long does Earth take to orbit the Sun once?", opts: ["1 Year", "1 Day", "1 Month", "1 Week"], ans: "1 Year", hint: "About 365 days!", explain: "Earth takes 1 year (about 365 days) to orbit the Sun." },
      { visual: "⚡", q: "Which material conducts electricity best?", opts: ["Copper", "Wood", "Plastic", "Rubber"], ans: "Copper", hint: "It's a metal used inside wires!", explain: "Copper is a metal and a great conductor of electricity." }
    ]
  },

  memory: {
    explorers: ["🍎", "🐶", "🚗", "⭐", "🐸", "🌈"],
    smart: ["🚀", "🦁", "🎸", "🌍", "🦋", "🍕"],
    genius: ["🧬", "🔭", "🧭", "⚛️", "🌋", "🏛️"]
  },

  dragdrop: {
    explorers: [
      { id: "apple", left: "🍎 Apple", right: "Red Fruit" },
      { id: "cow", left: "🐮 Cow", right: "Says Moo" },
      { id: "circle", left: "⭕ Circle", right: "Round Shape" },
      { id: "sun", left: "☀️ Sun", right: "Yellow & Bright" }
    ],
    smart: [
      { id: "hot", left: "🔥 Hot", right: "Opposite: Cold" },
      { id: "bee", left: "🐝 Bee", right: "Makes Honey" },
      { id: "book", left: "📚 Book", right: "Used to Read" },
      { id: "fish", left: "🐟 Fish", right: "Lives in Water" }
    ],
    genius: [
      { id: "triangle", left: "📐 Triangle", right: "Angles sum to 180°" },
      { id: "gravity", left: "🪐 Gravity", right: "Pulls objects down" },
      { id: "verb", left: "🏃 Verb", right: "Action word" },
      { id: "equator", left: "🌐 Equator", right: "Divides Earth N/S" }
    ]
  },

  word: {
    explorers: [
      { word: "CAT", hint: "🐱 A furry pet that says Meow!" },
      { word: "SUN", hint: "☀️ Shines bright in the sky!" },
      { word: "DOG", hint: "🐶 A friendly pet that barks!" },
      { word: "BUS", hint: "🚌 Big yellow vehicle for school!" }
    ],
    smart: [
      { word: "APPLE", hint: "🍎 A crunchy red or green fruit!" },
      { word: "TIGER", hint: "🐯 A big striped wild cat!" },
      { word: "WATER", hint: "💧 We drink this every day!" },
      { word: "CLOUD", hint: "☁️ White and fluffy in the sky!" }
    ],
    genius: [
      { word: "PLANET", hint: "🪐 Earth or Mars in space!" },
      { word: "GALAXY", hint: "🌌 A huge system of stars!" },
      { word: "ENERGY", hint: "⚡ Power needed to do work!" },
      { word: "FRACTION", hint: "🍕 A part of a whole, like 1/2!" }
    ]
  },

  brain: {
    explorers: [
      { visual: "🔴 🔵 🔴 🔵 ?", q: "What comes next in the pattern?", opts: ["🔴", "🟢", "🟡", "🟣"], ans: "🔴", hint: "Red, Blue, Red, Blue...", explain: "The pattern repeats Red then Blue, so Red comes next!" },
      { visual: "🍎 🍌 🚗 🍇", q: "Which one does NOT belong?", opts: ["🚗", "🍎", "🍌", "🍇"], ans: "🚗", hint: "Three of them are yummy fruits!", explain: "Car is a vehicle, while the others are fruits!" },
      { visual: "1, 2, 3, 4, ?", q: "Which number comes next?", opts: ["5", "7", "9", "2"], ans: "5", hint: "Count up by 1!", explain: "After 4 comes 5!" }
    ],
    smart: [
      { visual: "2, 4, 6, 8, ?", q: "What number completes the pattern?", opts: ["10", "9", "11", "12"], ans: "10", hint: "Add 2 each time!", explain: "8 + 2 = 10! These are even numbers." },
      { visual: "🐣 → 🐥 → ?", q: "What comes next in the life cycle?", opts: ["🐔 Chicken", "🐸 Frog", "🐟 Fish", "🐶 Dog"], ans: "🐔 Chicken", hint: "A baby chick grows into...", explain: "A chick grows into an adult chicken!" },
      { visual: "⬆️ ➡️ ⬇️ ?", q: "Which arrow comes next?", opts: ["⬅️", "⬆️", "⬇️", "↗️"], ans: "⬅️", hint: "It turns clockwise!", explain: "Up, Right, Down, Left completes the circle!" }
    ],
    genius: [
      { visual: "💻 IF x = 3, y = x + 4", q: "What is the value of y?", opts: ["7", "12", "1", "8"], ans: "7", hint: "Replace x with 3: 3 + 4!", explain: "Since x is 3, y = 3 + 4 = 7." },
      { visual: "🔢 1, 1, 2, 3, 5, ?", q: "What is the next Fibonacci number?", opts: ["8", "6", "7", "10"], ans: "8", hint: "Add the previous two numbers: 3 + 5!", explain: "Each number is the sum of the two before it: 3 + 5 = 8!" },
      { visual: "🔁 LOOP 3 times: Print 'Hi'", q: "How many times is 'Hi' printed?", opts: ["3", "1", "6", "0"], ans: "3", hint: "A loop repeats its action!", explain: "Looping 3 times prints 'Hi' 3 times." }
    ]
  }
};

/* =========================================================
   2. STATE & LOCALSTORAGE
   ========================================================= */
const defaultState = {
  ageGroup: null,
  xp: 0,
  stars: 0,
  streak: 1,
  lastPlayDate: new Date().toDateString(),
  dailyGoal: 5,
  dailyGamesCompleted: 0,
  wordSolvedCount: 0,
  mathMaxLevel: 1,
  stats: {
    quiz: 0,
    memory: 0,
    dragdrop: 0,
    math: 0,
    word: 0,
    brain: 0
  },
  unlockedBadges: [],
  sfxEnabled: true,
  musicEnabled: false,
  voiceEnabled: true,
  a11yMode: false
};

let state = loadState();
let activeGame = null;
let activeTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    const merged = {
      ...structuredClone(defaultState),
      ...parsed,
      stats: { ...defaultState.stats, ...(parsed.stats || {}) }
    };
    const today = new Date().toDateString();
    if (merged.lastPlayDate !== today) {
      merged.dailyGamesCompleted = 0;
      merged.streak += 1;
      merged.lastPlayDate = today;
    }
    return merged;
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* =========================================================
   3. AUDIO (WEB AUDIO API + WEB SPEECH API)
   ========================================================= */
let audioCtx = null;
let musicInterval = null;

function getAudioCtx() {
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
  }
  return audioCtx;
}

function playTone(freq, duration, type = "sine", volume = 0.12) {
  if (!state.sfxEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  if (ctx.state === "suspended") ctx.resume();

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

function playSuccessSfx() {
  playTone(523.25, 0.12, "triangle");
  setTimeout(() => playTone(659.25, 0.14, "triangle"), 90);
  setTimeout(() => playTone(783.99, 0.22, "triangle"), 180);
}

function playGentleTryAgainSfx() {
  playTone(300, 0.16, "sine", 0.08);
  setTimeout(() => playTone(250, 0.2, "sine", 0.08), 120);
}

function toggleBackgroundMusic() {
  state.musicEnabled = !state.musicEnabled;
  if (state.musicEnabled) {
    const notes = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63];
    let step = 0;
    musicInterval = setInterval(() => {
      if (!state.musicEnabled) return;
      const ctx = getAudioCtx();
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = notes[step % notes.length];
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
      step++;
    }, 550);
  } else if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
  saveState();
  updateTopbarControls();
}

function speakText(text) {
  if (!state.voiceEnabled || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = state.ageGroup === "explorers" ? 0.88 : 0.96;
  utter.pitch = 1.1;
  window.speechSynthesis.speak(utter);
}

/* =========================================================
   4. CONFETTI ANIMATION
   ========================================================= */
function launchConfetti() {
  if (state.a11yMode) return;
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#ef4444", "#f59e0b", "#22c55e", "#3b82f6", "#ec4899", "#8b5cf6"];
  const pieces = Array.from({ length: 70 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height * 0.4,
    size: 6 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    vy: 3 + Math.random() * 4,
    vx: -2 + Math.random() * 4
  }));

  let frames = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });
    frames++;
    if (frames < 90) {
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  draw();
}

/* =========================================================
   5. REWARDS, XP, BADGES & UI UPDATES
   ========================================================= */
function getLevel() {
  return Math.floor(state.xp / 100) + 1;
}

function awardProgress(xpGain, starGain, gameKey) {
  state.xp += xpGain;
  state.stars += starGain;
  if (gameKey) {
    state.stats[gameKey] = (state.stats[gameKey] || 0) + 1;
    state.dailyGamesCompleted += 1;
  }
  checkBadges();
  saveState();
  updateDashboardUI();
}

function checkBadges() {
  const unlock = (id) => {
    if (!state.unlockedBadges.includes(id)) state.unlockedBadges.push(id);
  };
  if (state.stars >= 1) unlock("first_star");
  if (state.stats.quiz >= 2) unlock("quiz_whiz");
  if (state.stats.memory >= 1) unlock("memory_pro");
  if (state.mathMaxLevel >= 2) unlock("math_hero");
  if (state.wordSolvedCount >= 5) unlock("word_smith");
  if (state.stats.brain >= 1) unlock("brainiac");
  if (state.xp >= 100) unlock("streak_champ");
}

function randomEncouragement() {
  return ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)];
}

function showScreen(screenId) {
  clearGameTimer();
  document.querySelectorAll(".screen").forEach((el) => el.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
}

function updateTopbarControls() {
  const sfxBtn = document.getElementById("sfxToggleBtn");
  const musicBtn = document.getElementById("musicToggleBtn");
  const voiceBtn = document.getElementById("voiceToggleBtn");
  const a11yBtn = document.getElementById("a11yToggleBtn");

  sfxBtn.setAttribute("aria-pressed", String(state.sfxEnabled));
  sfxBtn.textContent = state.sfxEnabled ? "🔊 SFX" : "🔇 SFX";

  musicBtn.setAttribute("aria-pressed", String(state.musicEnabled));
  musicBtn.textContent = state.musicEnabled ? "🎵 Music On" : "🎵 Music";

  voiceBtn.setAttribute("aria-pressed", String(state.voiceEnabled));
  voiceBtn.textContent = state.voiceEnabled ? "🗣️ Voice" : "🤐 Voice Off";

  a11yBtn.setAttribute("aria-pressed", String(state.a11yMode));
  document.body.classList.toggle("a11y-mode", state.a11yMode);
}

function updateDashboardUI() {
  const statsBar = document.getElementById("topbarStats");
  if (!state.ageGroup) {
    statsBar.hidden = true;
    return;
  }
  statsBar.hidden = false;

  const level = getLevel();
  const xpInLevel = state.xp % 100;

  document.getElementById("navAgeBadge").textContent = AGE_LABELS[state.ageGroup];
  document.getElementById("navLevelBadge").textContent = `Lvl ${level}`;
  document.getElementById("navXp").textContent = state.xp;
  document.getElementById("navStars").textContent = state.stars;
  document.getElementById("navStreak").textContent = state.streak;

  document.getElementById("dashWelcomeTitle").textContent = `Welcome, ${AGE_LABELS[state.ageGroup]}!`;
  document.getElementById("ageFocusHint").textContent = `Activities customized for ${AGE_LABELS[state.ageGroup]}`;

  // Daily goal
  const goalPct = Math.min(100, Math.round((state.dailyGamesCompleted / state.dailyGoal) * 100));
  document.getElementById("dailyGoalText").textContent = `${state.dailyGamesCompleted} / ${state.dailyGoal} Games`;
  document.getElementById("dailyGoalBar").style.width = `${goalPct}%`;

  document.getElementById("xpLevelText").textContent = `Level ${level} • ${xpInLevel} / 100 XP to Level ${level + 1}`;
  document.getElementById("xpProgressBar").style.width = `${xpInLevel}%`;

  // Daily Challenges
  const challenges = [
    { label: "Play 1 Quiz Master round", done: state.stats.quiz >= 1 },
    { label: "Win a Memory Match game", done: state.stats.memory >= 1 },
    { label: "Complete 3 games today", done: state.dailyGamesCompleted >= 3 }
  ];
  const challengeList = document.getElementById("dailyChallengeList");
  challengeList.innerHTML = challenges
    .map((c) => `<li class="challenge-item ${c.done ? "done" : ""}"><span>${c.label}</span><span>${c.done ? "✅" : "⏳"}</span></li>`)
    .join("");

  // Mini-game played badges
  Object.keys(state.stats).forEach((key) => {
    const el = document.getElementById(`badge-${key}`);
    if (el) el.textContent = state.stats[key] > 0 ? `Played ${state.stats[key]}×` : "Play!";
  });

  // Achievements
  const achGrid = document.getElementById("achievementsGrid");
  achGrid.innerHTML = BADGES.map((b) => {
    const unlocked = state.unlockedBadges.includes(b.id);
    return `
      <div class="badge-card ${unlocked ? "unlocked" : ""}">
        <span class="badge-emoji">${b.emoji}</span>
        <div class="badge-title">${b.title}</div>
        <div class="badge-desc">${b.desc}</div>
      </div>
    `;
  }).join("");
}

/* =========================================================
   6. GAME LAUNCHER & FEEDBACK HELPERS
   ========================================================= */
function clearGameTimer() {
  if (activeTimer) {
    clearInterval(activeTimer);
    activeTimer = null;
  }
  document.getElementById("gameTimerPill").hidden = true;
}

function setFeedback(message, type = "success") {
  const fb = document.getElementById("gameFeedback");
  fb.hidden = false;
  fb.className = `game-feedback ${type}`;
  fb.textContent = message;
}

function hideFeedback() {
  const fb = document.getElementById("gameFeedback");
  fb.hidden = true;
  fb.textContent = "";
}

function launchGame(gameKey) {
  activeGame = gameKey;
  clearGameTimer();
  hideFeedback();
  showScreen("gameScreen");

  const titles = {
    quiz: "❓ Quiz Master",
    memory: "🃏 Memory Match",
    dragdrop: "🧩 Drag & Drop",
    math: "🔢 Math Adventure",
    word: "🔤 Word Builder",
    brain: "💡 Brain Challenge"
  };

  document.getElementById("activeGameTitle").textContent = titles[gameKey];
  if (gameKey === "quiz") startQuizGame();
  if (gameKey === "memory") startMemoryGame();
  if (gameKey === "dragdrop") startDragDropGame();
  if (gameKey === "math") startMathGame();
  if (gameKey === "word") startWordBuilderGame();
  if (gameKey === "brain") startBrainGame();
}

/* =========================================================
   MINI-GAME 1: QUIZ MASTER
   ========================================================= */
function startQuizGame() {
  const pool = [...GAME_DATA.quiz[state.ageGroup]].sort(() => Math.random() - 0.5);
  let idx = 0;
  let score = 0;
  const total = Math.min(4, pool.length);

  function renderQuestion() {
    hideFeedback();
    document.getElementById("gameLevelPill").textContent = `Question ${idx + 1}/${total}`;
    document.getElementById("gameScorePill").textContent = `Score: ${score}`;

    const item = pool[idx];
    const shuffledOpts = [...item.opts].sort(() => Math.random() - 0.5);
    const board = document.getElementById("gameBoard");
    board.innerHTML = `
      <div class="question-box">
        <div class="question-visual">${item.visual}</div>
        <div class="question-text">${item.q}</div>
        <button id="quizSpeakBtn" class="mini-speak-btn">🔊 Read Question</button>
      </div>
      <div class="options-grid">
        ${shuffledOpts.map((o) => `<button class="option-btn" data-opt="${o}">${o}</button>`).join("")}
      </div>
      <div class="game-action-row">
        <button id="quizHintBtn" class="secondary-btn">💡 Need a Hint?</button>
      </div>
    `;

    document.getElementById("quizSpeakBtn").onclick = () => speakText(item.q);
    document.getElementById("quizHintBtn").onclick = () => setFeedback(`Hint: ${item.hint}`, "hint");

    if (state.ageGroup === "explorers") speakText(item.q);

    board.querySelectorAll(".option-btn").forEach((btn) => {
      btn.onclick = () => {
        if (btn.dataset.opt === item.ans) {
          btn.classList.add("correct");
          score += 10;
          playSuccessSfx();
          setFeedback(`${randomEncouragement()} ${item.explain}`, "success");
          board.querySelectorAll(".option-btn").forEach((b) => (b.disabled = true));
          setTimeout(() => {
            idx++;
            if (idx < total) {
              renderQuestion();
            } else {
              finishQuiz();
            }
          }, 1200);
        } else {
          btn.classList.add("wrong");
          playGentleTryAgainSfx();
          setFeedback(`Not quite! Hint: ${item.hint}`, "hint");
        }
      };
    });
  }

  function finishQuiz() {
    launchConfetti();
    awardProgress(30, 2, "quiz");
    document.getElementById("gameScorePill").textContent = `Score: ${score}`;
    document.getElementById("gameBoard").innerHTML = `
      <div class="question-box">
        <div class="question-visual">🎉🏆🎉</div>
        <div class="question-text">Quiz Complete! You earned +30 XP and 2 ⭐!</div>
        <button id="playAgainQuiz" class="primary-btn">Play Again</button>
      </div>
    `;
    document.getElementById("playAgainQuiz").onclick = startQuizGame;
  }

  renderQuestion();
}

/* =========================================================
   MINI-GAME 2: MEMORY MATCH
   ========================================================= */
function startMemoryGame() {
  const symbols = GAME_DATA.memory[state.ageGroup];
  const cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
  let flipped = [];
  let matchedCount = 0;
  let moves = 0;
  let locked = false;

  document.getElementById("gameLevelPill").textContent = "Find All Pairs";
  document.getElementById("gameScorePill").textContent = "Moves: 0";

  const board = document.getElementById("gameBoard");
  board.innerHTML = `
    <div class="question-box">
      <div class="question-text">Tap two cards to find matching pairs!</div>
    </div>
    <div class="memory-grid">
      ${cards.map((_, i) => `<button class="memory-card" data-idx="${i}">❓</button>`).join("")}
    </div>
  `;

  const cardBtns = board.querySelectorAll(".memory-card");
  cardBtns.forEach((btn) => {
    btn.onclick = () => {
      const i = Number(btn.dataset.idx);
      if (locked || btn.classList.contains("flipped") || btn.classList.contains("matched")) return;

      btn.classList.add("flipped");
      btn.textContent = cards[i];
      flipped.push({ idx: i, btn });

      if (flipped.length === 2) {
        moves++;
        document.getElementById("gameScorePill").textContent = `Moves: ${moves}`;
        const [a, b] = flipped;
        if (cards[a.idx] === cards[b.idx]) {
          a.btn.classList.add("matched");
          b.btn.classList.add("matched");
          matchedCount++;
          flipped = [];
          playSuccessSfx();
          setFeedback(`${randomEncouragement()} You found a match!`, "success");

          if (matchedCount === symbols.length) {
            launchConfetti();
            awardProgress(35, 2, "memory");
            setFeedback(`Amazing! You matched all pairs in ${moves} moves! +35 XP & 2 ⭐`, "success");
          }
        } else {
          locked = true;
          playGentleTryAgainSfx();
          setTimeout(() => {
            a.btn.classList.remove("flipped");
            b.btn.classList.remove("flipped");
            a.btn.textContent = "❓";
            b.btn.textContent = "❓";
            flipped = [];
            locked = false;
          }, 700);
        }
      }
    };
  });
}

/* =========================================================
   MINI-GAME 3: DRAG & DROP (Supports Drag + Tap-to-Match)
   ========================================================= */
function startDragDropGame() {
  const pairs = [...GAME_DATA.dragdrop[state.ageGroup]];
  const leftItems = [...pairs].sort(() => Math.random() - 0.5);
  const rightItems = [...pairs].sort(() => Math.random() - 0.5);

  let selectedId = null;
  let matched = 0;

  document.getElementById("gameLevelPill").textContent = `0 / ${pairs.length} Matched`;
  document.getElementById("gameScorePill").textContent = "Score: 0";

  const board = document.getElementById("gameBoard");
  board.innerHTML = `
    <div class="question-box">
      <div class="question-text">Drag a card on the left onto its match on the right (or tap both)!</div>
    </div>
    <div class="drag-container">
      <div class="drag-column" id="dragLeft">
        ${leftItems.map((p) => `<div class="drag-item" draggable="true" data-id="${p.id}">${p.left}</div>`).join("")}
      </div>
      <div class="drag-column" id="dragRight">
        ${rightItems.map((p) => `<div class="drop-zone" data-id="${p.id}"><span>${p.right}</span><span>⬇️</span></div>`).join("")}
      </div>
    </div>
  `;

  function tryMatch(dragId, dropEl) {
    const dragEl = board.querySelector(`.drag-item[data-id="${dragId}"]`);
    if (!dragEl || dragEl.classList.contains("matched") || dropEl.classList.contains("matched")) return;

    if (dragId === dropEl.dataset.id) {
      dragEl.classList.add("matched");
      dragEl.classList.remove("selected");
      dragEl.draggable = false;
      dropEl.classList.add("matched");
      dropEl.innerHTML = `<span>${dragEl.textContent} = ${dropEl.querySelector("span").textContent}</span><span>✅</span>`;
      matched++;
      selectedId = null;
      playSuccessSfx();
      document.getElementById("gameLevelPill").textContent = `${matched} / ${pairs.length} Matched`;
      document.getElementById("gameScorePill").textContent = `Score: ${matched * 10}`;
      setFeedback(`${randomEncouragement()} Great match!`, "success");

      if (matched === pairs.length) {
        launchConfetti();
        awardProgress(35, 2, "dragdrop");
        setFeedback("You matched everything! +35 XP and 2 ⭐!", "success");
      }
    } else {
      playGentleTryAgainSfx();
      setFeedback("Almost! Try matching that card with a different partner.", "hint");
    }
  }

  board.querySelectorAll(".drag-item").forEach((item) => {
    item.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", item.dataset.id);
    });
    item.addEventListener("click", () => {
      if (item.classList.contains("matched")) return;
      board.querySelectorAll(".drag-item").forEach((el) => el.classList.remove("selected"));
      item.classList.add("selected");
      selectedId = item.dataset.id;
    });
  });

  board.querySelectorAll(".drop-zone").forEach((zone) => {
    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      zone.classList.add("drag-over");
    });
    zone.addEventListener("dragleave", () => zone.classList.remove("drag-over"));
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("drag-over");
      const dragId = e.dataTransfer.getData("text/plain");
      tryMatch(dragId, zone);
    });
    zone.addEventListener("click", () => {
      if (selectedId) tryMatch(selectedId, zone);
    });
  });
}

/* =========================================================
   MINI-GAME 4: MATH ADVENTURE (Progressive Levels)
   ========================================================= */
function startMathGame() {
  let level = 1;
  let score = 0;
  let questionCount = 0;

  function generateProblem() {
    let a, b, ans, promptText, hint;
    if (state.ageGroup === "explorers") {
      a = Math.floor(Math.random() * 5) + 1;
      b = Math.floor(Math.random() * 5) + 1;
      ans = a + b;
      promptText = `${"🍎".repeat(a)} + ${"🍎".repeat(b)} = ?`;
      hint = `Count all the apples together!`;
    } else if (state.ageGroup === "smart") {
      const useSub = Math.random() > 0.5;
      a = Math.floor(Math.random() * (10 * level)) + 5;
      b = Math.floor(Math.random() * 9) + 1;
      if (useSub) {
        if (b > a) [a, b] = [b, a];
        ans = a - b;
        promptText = `${a} − ${b} = ?`;
        hint = `Start at ${a} and count backward ${b} steps.`;
      } else {
        ans = a + b;
        promptText = `${a} + ${b} = ?`;
        hint = `Start at ${a} and count up ${b} steps.`;
      }
    } else {
      const mode = level % 2 === 0 ? "mul" : "div";
      a = Math.floor(Math.random() * 11) + 2;
      b = Math.floor(Math.random() * 10) + 2;
      if (mode === "mul") {
        ans = a * b;
        promptText = `${a} × ${b} = ?`;
        hint = `Add ${a} together ${b} times!`;
      } else {
        const product = a * b;
        ans = a;
        promptText = `${product} ÷ ${b} = ?`;
        hint = `What number times ${b} equals ${product}?`;
      }
    }

    const choices = new Set([ans]);
    while (choices.size < 4) {
      const offset = Math.floor(Math.random() * 7) - 3;
      const candidate = Math.max(0, ans + offset);
      choices.add(candidate);
    }
    return { promptText, ans, hint, opts: [...choices].sort(() => Math.random() - 0.5) };
  }

  function renderMath() {
    hideFeedback();
    clearGameTimer();
    document.getElementById("gameLevelPill").textContent = `Level ${level}`;
    document.getElementById("gameScorePill").textContent = `Score: ${score}`;

    if (state.ageGroup === "genius") {
      let timeLeft = 20;
      const timerPill = document.getElementById("gameTimerPill");
      timerPill.hidden = false;
      timerPill.textContent = `⏱️ ${timeLeft}s`;
      activeTimer = setInterval(() => {
        timeLeft--;
        timerPill.textContent = `⏱️ ${timeLeft}s`;
        if (timeLeft <= 0) {
          clearGameTimer();
          setFeedback("Time's up! Take your time and try the next question!", "hint");
        }
      }, 1000);
    }

    const prob = generateProblem();
    const board = document.getElementById("gameBoard");
    board.innerHTML = `
      <div class="question-box">
        <div class="question-text">${prob.promptText}</div>
      </div>
      <div class="options-grid">
        ${prob.opts.map((o) => `<button class="option-btn" data-val="${o}">${o}</button>`).join("")}
      </div>
      <div class="game-action-row">
        <button id="mathHintBtn" class="secondary-btn">💡 Hint</button>
      </div>
    `;

    document.getElementById("mathHintBtn").onclick = () => setFeedback(`Hint: ${prob.hint}`, "hint");

    board.querySelectorAll(".option-btn").forEach((btn) => {
      btn.onclick = () => {
        if (Number(btn.dataset.val) === prob.ans) {
          clearGameTimer();
          btn.classList.add("correct");
          score += 10;
          questionCount++;
          playSuccessSfx();

          if (questionCount % 3 === 0) {
            level++;
            if (level > state.mathMaxLevel) state.mathMaxLevel = level;
            launchConfetti();
            awardProgress(30, 2, "math");
            setFeedback(`Level Up! Welcome to Level ${level}! +30 XP & 2 ⭐`, "success");
          } else {
            setFeedback(`${randomEncouragement()} ${prob.promptText.replace("?", prob.ans)}`, "success");
          }
          setTimeout(renderMath, 1100);
        } else {
          btn.classList.add("wrong");
          playGentleTryAgainSfx();
          setFeedback(`Not quite! Hint: ${prob.hint}`, "hint");
        }
      };
    });
  }

  renderMath();
}

/* =========================================================
   MINI-GAME 5: WORD BUILDER
   ========================================================= */
function startWordBuilderGame() {
  const words = [...GAME_DATA.word[state.ageGroup]].sort(() => Math.random() - 0.5);
  let idx = 0;
  let score = 0;

  function renderWord() {
    hideFeedback();
    const item = words[idx];
    const target = item.word;
    const scrambled = target.split("").sort(() => Math.random() - 0.5);
    let built = [];

    document.getElementById("gameLevelPill").textContent = `Word ${idx + 1}/${words.length}`;
    document.getElementById("gameScorePill").textContent = `Score: ${score}`;

    const board = document.getElementById("gameBoard");
    board.innerHTML = `
      <div class="question-box">
        <div class="question-text">${item.hint}</div>
        <button id="wordSpeakBtn" class="mini-speak-btn">🔊 Hear Clue</button>
      </div>
      <div class="word-slots" id="wordSlots">
        ${target.split("").map(() => `<div class="word-slot"></div>`).join("")}
      </div>
      <div class="letter-bank" id="letterBank">
        ${scrambled.map((ch, i) => `<button class="letter-tile" data-idx="${i}" data-ch="${ch}">${ch}</button>`).join("")}
      </div>
      <div class="game-action-row">
        <button id="clearWordBtn" class="secondary-btn">🧹 Clear Letters</button>
      </div>
    `;

    document.getElementById("wordSpeakBtn").onclick = () => speakText(item.hint);

    const slots = board.querySelectorAll(".word-slot");
    const tiles = board.querySelectorAll(".letter-tile");

    function resetTiles() {
      built = [];
      slots.forEach((s) => (s.textContent = ""));
      tiles.forEach((t) => (t.disabled = false));
    }

    document.getElementById("clearWordBtn").onclick = resetTiles;

    tiles.forEach((tile) => {
      tile.onclick = () => {
        if (built.length >= target.length) return;
        tile.disabled = true;
        built.push(tile.dataset.ch);
        slots[built.length - 1].textContent = tile.dataset.ch;

        if (built.length === target.length) {
          const attempt = built.join("");
          if (attempt === target) {
            score += 15;
            state.wordSolvedCount += 1;
            playSuccessSfx();
            speakText(target);
            setFeedback(`${randomEncouragement()} You spelled ${target}!`, "success");
            setTimeout(() => {
              idx++;
              if (idx < words.length) {
                renderWord();
              } else {
                launchConfetti();
                awardProgress(35, 2, "word");
                board.innerHTML = `
                  <div class="question-box">
                    <div class="question-visual">🔤🌟🔤</div>
                    <div class="question-text">Word Master! +35 XP and 2 ⭐!</div>
                    <button id="playAgainWord" class="primary-btn">Play Again</button>
                  </div>
                `;
                document.getElementById("playAgainWord").onclick = startWordBuilderGame;
              }
            }, 1200);
          } else {
            playGentleTryAgainSfx();
            setFeedback(`Almost! "${attempt}" isn't quite right. Try clearing and reordering!`, "hint");
          }
        }
      };
    });
  }

  renderWord();
}

/* =========================================================
   MINI-GAME 6: BRAIN CHALLENGE
   ========================================================= */
function startBrainGame() {
  const puzzles = [...GAME_DATA.brain[state.ageGroup]];
  let idx = 0;
  let score = 0;

  function renderPuzzle() {
    hideFeedback();
    document.getElementById("gameLevelPill").textContent = `Puzzle ${idx + 1}/${puzzles.length}`;
    document.getElementById("gameScorePill").textContent = `Score: ${score}`;

    const item = puzzles[idx];
    const opts = [...item.opts].sort(() => Math.random() - 0.5);
    const board = document.getElementById("gameBoard");
    board.innerHTML = `
      <div class="question-box">
        <div class="question-visual">${item.visual}</div>
        <div class="question-text">${item.q}</div>
      </div>
      <div class="options-grid">
        ${opts.map((o) => `<button class="option-btn" data-opt="${o}">${o}</button>`).join("")}
      </div>
      <div class="game-action-row">
        <button id="brainHintBtn" class="secondary-btn">💡 Hint</button>
      </div>
    `;

    document.getElementById("brainHintBtn").onclick = () => setFeedback(`Hint: ${item.hint}`, "hint");

    board.querySelectorAll(".option-btn").forEach((btn) => {
      btn.onclick = () => {
        if (btn.dataset.opt === item.ans) {
          btn.classList.add("correct");
          score += 15;
          playSuccessSfx();
          setFeedback(`${randomEncouragement()} ${item.explain}`, "success");
          board.querySelectorAll(".option-btn").forEach((b) => (b.disabled = true));
          setTimeout(() => {
            idx++;
            if (idx < puzzles.length) {
              renderPuzzle();
            } else {
              launchConfetti();
              awardProgress(40, 2, "brain");
              board.innerHTML = `
                <div class="question-box">
                  <div class="question-visual">🧠✨🧠</div>
                  <div class="question-text">Brain Challenge Complete! +40 XP & 2 ⭐!</div>
                  <button id="playAgainBrain" class="primary-btn">Play Again</button>
                </div>
              `;
              document.getElementById("playAgainBrain").onclick = startBrainGame;
            }
          }, 1200);
        } else {
          btn.classList.add("wrong");
          playGentleTryAgainSfx();
          setFeedback(`Good try! Hint: ${item.hint}`, "hint");
        }
      };
    });
  }

  renderPuzzle();
}

/* =========================================================
   7. PARENT DASHBOARD & GLOBAL NAVIGATION
   ========================================================= */
function openParentModal() {
  document.getElementById("parentAgeLabel").textContent = state.ageGroup ? AGE_LABELS[state.ageGroup] : "Not Selected";
  document.getElementById("parentXpLabel").textContent = state.xp;
  document.getElementById("parentStarsLabel").textContent = state.stars;
  const totalGames = Object.values(state.stats).reduce((sum, n) => sum + n, 0);
  document.getElementById("parentGamesLabel").textContent = totalGames;
  document.getElementById("dailyGoalSelect").value = String(state.dailyGoal);

  const reportNames = {
    quiz: "Quiz Master (Trivia & Basics)",
    memory: "Memory Match (Focus & Recall)",
    dragdrop: "Drag & Drop (Matching Skills)",
    math: "Math Adventure (Numeracy)",
    word: "Word Builder (Spelling & Vocab)",
    brain: "Brain Challenge (Logic & Patterns)"
  };

  document.getElementById("parentReportList").innerHTML = Object.keys(reportNames)
    .map((k) => `<div class="report-row"><span>${reportNames[k]}</span><strong>${state.stats[k]} completed</strong></div>`)
    .join("");

  document.getElementById("parentModal").hidden = false;
}

function initApp() {
  updateTopbarControls();

  // Age selection buttons
  document.querySelectorAll(".age-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.ageGroup = card.dataset.age;
      saveState();
      playSuccessSfx();
      updateDashboardUI();
      showScreen("dashboardScreen");
      speakText(`Welcome to ${AGE_LABELS[state.ageGroup]}!`);
    });
  });

  // Mini-game tiles
  document.querySelectorAll(".game-tile").forEach((tile) => {
    tile.addEventListener("click", () => launchGame(tile.dataset.game));
  });

  // Navigation buttons
  document.getElementById("homeLogoBtn").addEventListener("click", () => {
    if (state.ageGroup) {
      updateDashboardUI();
      showScreen("dashboardScreen");
    } else {
      showScreen("welcomeScreen");
    }
  });

  document.getElementById("changeAgeBtn").addEventListener("click", () => showScreen("welcomeScreen"));
  document.getElementById("backToDashBtn").addEventListener("click", () => {
    updateDashboardUI();
    showScreen("dashboardScreen");
  });
  document.getElementById("restartGameBtn").addEventListener("click", () => {
    if (activeGame) launchGame(activeGame);
  });

  // Speech buttons
  document.getElementById("welcomeSpeakBtn").addEventListener("click", () => {
    speakText("Hi Explorer! I'm Sparky! Pick your age group to begin our learning adventure!");
  });
  document.getElementById("dashSpeakBtn").addEventListener("click", () => {
    speakText("Welcome back! Pick any game below to earn stars and level up!");
  });

  // Topbar toggles
  document.getElementById("sfxToggleBtn").addEventListener("click", () => {
    state.sfxEnabled = !state.sfxEnabled;
    saveState();
    updateTopbarControls();
  });

  document.getElementById("musicToggleBtn").addEventListener("click", toggleBackgroundMusic);

  document.getElementById("voiceToggleBtn").addEventListener("click", () => {
    state.voiceEnabled = !state.voiceEnabled;
    if (!state.voiceEnabled && "speechSynthesis" in window) window.speechSynthesis.cancel();
    saveState();
    updateTopbarControls();
  });

  document.getElementById("a11yToggleBtn").addEventListener("click", () => {
    state.a11yMode = !state.a11yMode;
    saveState();
    updateTopbarControls();
  });

  // Parent modal
  document.getElementById("parentBtn").addEventListener("click", openParentModal);
  document.getElementById("closeParentModalBtn").addEventListener("click", () => {
    document.getElementById("parentModal").hidden = true;
  });

  document.getElementById("dailyGoalSelect").addEventListener("change", (e) => {
    state.dailyGoal = Number(e.target.value);
    saveState();
    updateDashboardUI();
  });

  document.getElementById("parentChangeAgeBtn").addEventListener("click", () => {
    document.getElementById("parentModal").hidden = true;
    showScreen("welcomeScreen");
  });

  document.getElementById("resetProgressBtn").addEventListener("click", () => {
    if (confirm("Are you sure you want to reset all XP, stars, badges, and progress?")) {
      state = structuredClone(defaultState);
      saveState();
      document.getElementById("parentModal").hidden = true;
      updateTopbarControls();
      updateDashboardUI();
      showScreen("welcomeScreen");
    }
  });

  // Restore saved session if age group was already chosen
  if (state.ageGroup) {
    updateDashboardUI();
    showScreen("dashboardScreen");
  } else {
    showScreen("welcomeScreen");
  }
}

document.addEventListener("DOMContentLoaded", initApp);
