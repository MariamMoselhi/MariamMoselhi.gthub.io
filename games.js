
// The arcade: three small games, each a function that draws itself into
// the stage and returns a "stop" function that clears its timers.
(function () {
  "use strict";
  const stage = document.getElementById("game-stage");
  const tabs = document.getElementById("game-tabs");
  const hint = document.getElementById("game-hint");

  const shuffle = (list) => {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  /* ---------- Game 1: Neural Match ---------- */
  const PAIRS = [
    { k: "llm", e: "🧠", l: "LLM" },
    { k: "rag", e: "🔎", l: "RAG" },
    { k: "py", e: "🐍", l: "Python" },
    { k: "docker", e: "🐳", l: "Docker" },
    { k: "api", e: "⚡", l: "FastAPI" },
    { k: "graph", e: "🕸️", l: "GraphRAG" },
    { k: "agent", e: "🤖", l: "Agents" },
    { k: "redis", e: "🗄️", l: "Redis" },
  ];
  function neuralMatch(root) {
    let cards, open, done, moves, timer;
    root.innerHTML = `
      <div class="game-bar">
        <p class="game-status" aria-live="polite"></p>
        <button type="button" class="game-btn sticker-sm">Shuffle</button>
      </div>
      <div class="match-grid"></div>`;
    const status = root.querySelector(".game-status");
    const grid = root.querySelector(".match-grid");
    const render = () => {
      status.textContent = done.length === PAIRS.length
        ? `✨ Solved in ${moves} moves!`
        : `Moves: ${moves} · Pairs: ${done.length}/${PAIRS.length}`;
      grid.innerHTML = cards.map((c) => {
        const up = open.includes(c.id) || done.includes(c.k);
        return `<button type="button" data-id="${c.id}" aria-label="${up ? c.l : "Hidden card"}"
          class="match-card sticker-sm${up ? " up" : ""}${done.includes(c.k) ? " done" : ""}">
          ${up ? `<span class="e">${c.e}</span><span class="l">${c.l}</span>` : `<span class="q">?</span>`}
        </button>`;
      }).join("");
    };
    const deal = () => {
      clearTimeout(timer);
      cards = shuffle(PAIRS.concat(PAIRS)).map((p, id) => ({ id, k: p.k, e: p.e, l: p.l }));
      open = [];
      done = [];
      moves = 0;
      render();
    };
    grid.addEventListener("click", (ev) => {
      const b = ev.target.closest(".match-card");
      if (!b) return;
      const c = cards[Number(b.dataset.id)];
      if (open.length === 2 || open.includes(c.id) || done.includes(c.k)) return;
      open.push(c.id);
      if (open.length === 2) {
        moves += 1;
        if (cards[open[0]].k === c.k) {
          done.push(c.k);
          open = [];
        } else {
          timer = setTimeout(() => { open = []; render(); }, 750);
        }
      }
      render();
    });
    root.querySelector(".game-btn").addEventListener("click", deal);
    deal();
    return () => clearTimeout(timer);
  }

  /* ---------- Game 2: Bug Squash ---------- */
  function bugSquash(root) {
    let running = false, score = 0, time = 20, cell = -1, best = 0, hop, clock;
    root.innerHTML = `
      <div class="game-bar">
        <p class="game-status" aria-live="polite"></p>
        <button type="button" class="game-btn sticker-sm"></button>
      </div>
      <div class="bug-grid">${Array.from({ length: 9 }, (_, i) => `<button type="button" class="bug-cell sticker-sm" data-i="${i}"></button>`).join("")}</div>
      <p class="bug-verdict"></p>`;
    const status = root.querySelector(".game-status");
    const startBtn = root.querySelector(".game-btn");
    const cells = root.querySelectorAll(".bug-cell");
    const verdict = root.querySelector(".bug-verdict");
    const render = () => {
      status.textContent = `Squashed: ${score} · Time: ${Math.max(time, 0)}s · Best: ${best}`;
      startBtn.textContent = running ? "Restart" : time <= 0 ? "Play again" : "Start debugging";
      cells.forEach((el, i) => {
        const bug = i === cell;
        el.setAttribute("aria-label", bug ? "Bug! Squash it" : "Empty line of code");
        el.innerHTML = bug ? `<span class="bug pop-in">🐛</span>` : `<span class="code">&lt;/&gt;</span>`;
      });
      verdict.textContent = !running && time <= 0
        ? (score >= 15 ? "Senior debugger energy 🏆" : score >= 8 ? "Clean build! ✨" : "The bugs won this sprint 🐛")
        : "";
    };
    const stop = () => { clearInterval(hop); clearInterval(clock); };
    const start = () => {
      stop();
      score = 0;
      time = 20;
      cell = Math.floor(Math.random() * 9);
      running = true;
      hop = setInterval(() => { cell = Math.floor(Math.random() * 9); render(); }, 700);
      clock = setInterval(() => {
        time -= 1;
        if (time <= 0) {
          stop();
          running = false;
          cell = -1;
          best = Math.max(best, score);
        }
        render();
      }, 1000);
      render();
    };
    startBtn.addEventListener("click", start);
    cells.forEach((el, i) => el.addEventListener("click", () => {
      if (!running || i !== cell) return;
      score += 1;
      cell = (cell + 1 + Math.floor(Math.random() * 8)) % 9; // always a different cell
      render();
    }));
    render();
    return stop;
  }

  /* ---------- Game 3: Decode the Prompt ---------- */
  const WORDS = [
    { w: "EMBEDDINGS", clue: "How text becomes numbers with meaning" },
    { w: "RETRIEVAL", clue: "The R in RAG" },
    { w: "AGENT", clue: "An LLM that uses tools and takes steps" },
    { w: "TRANSFORMER", clue: "Attention is all it needs" },
    { w: "PYTHON", clue: "Mariam's favourite snake" },
    { w: "VECTOR", clue: "What ChromaDB and FAISS store" },
    { w: "PROMPT", clue: "What you whisper to a model" },
  ];
  function decode(root) {
    let idx = 0, streak = 0;
    root.innerHTML = `
      <div class="decode">
        <p class="game-status"></p>
        <div class="letters" aria-label="Scrambled letters"></div>
        <form>
          <label class="sr-only" for="decode-guess">Your guess</label>
          <input id="decode-guess" class="sticker-sm" placeholder="Unscramble the AI word…" autocomplete="off">
          <button type="submit" class="game-btn sticker-sm">Decode</button>
        </form>
        <p class="decode-msg" aria-live="polite"></p>
        <div class="decode-links">
          <button type="button" data-act="clue">Need a clue?</button>
          <button type="button" data-act="next">Next word →</button>
        </div>
      </div>`;
    const status = root.querySelector(".game-status");
    const letters = root.querySelector(".letters");
    const input = root.querySelector("input");
    const msg = root.querySelector(".decode-msg");
    const say = (kind, text) => { msg.className = `decode-msg ${kind}`; msg.textContent = text; };
    const showStreak = () => { status.textContent = `Streak: ${streak} 🔥`; };
    const load = (i) => {
      idx = i;
      const w = WORDS[i].w;
      let s = w;
      while (s === w) s = shuffle(w.split("")).join("");
      letters.innerHTML = s.split("").map((ch, n) => `<span class="sticker-sm pop-in" style="animation-delay:${n * 40}ms">${ch}</span>`).join("");
      input.value = "";
      say("", "");
    };
    root.querySelector("form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (input.value.trim().toUpperCase() === WORDS[idx].w) {
        streak += 1;
        say("right", `Decoded! ✨ It was ${WORDS[idx].w}.`);
      } else {
        streak = 0;
        say("wrong", "Not quite — the oracle shakes her head.");
      }
      showStreak();
    });
    input.addEventListener("input", () => say("", ""));
    root.querySelector('[data-act="clue"]').addEventListener("click", () => say("clue", `Clue: ${WORDS[idx].clue}`));
    root.querySelector('[data-act="next"]').addEventListener("click", () => load((idx + 1) % WORDS.length));
    showStreak();
    load(Math.floor(Math.random() * WORDS.length));
    return () => {};
  }

  /* ---------- Game picker ---------- */
  const GAMES = [
    { id: "match", name: "Neural Match", emoji: "🧩", hint: "Find the matching pairs.", run: neuralMatch },
    { id: "bugs", name: "Bug Squash", emoji: "🐛", hint: "20 seconds. Squash every bug.", run: bugSquash },
    { id: "decode", name: "Decode the Prompt", emoji: "🗝️", hint: "Unscramble the secret AI word.", run: decode },
  ];
  let stopCurrent = () => {};
  const open = (id) => {
    stopCurrent();
    const game = GAMES.find((g) => g.id === id) || GAMES[0];
    tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.game === game.id)));
    hint.textContent = game.hint;
    stopCurrent = game.run(stage);
  };
  tabs.innerHTML = GAMES.map((g) => `<button type="button" data-game="${g.id}">${g.emoji} ${g.name}</button>`).join("");
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) open(b.dataset.game);
  });
  open("match");
})();