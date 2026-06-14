const STORAGE_KEY = "tokiPonaKnownWords.clean.v1";
const POS_ORDER = {
  pronoun: 1,
  particle: 2,
  preposition: 3,
  prep: 3,
  noun: 4,
  verb: 5,
  modifier: 6,
  word: 7
};

let deck = [];
let hideKnown = false;

const deckEl = document.getElementById("deck");
const progressEl = document.getElementById("progress");

function readKnown() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
  } catch {
    return new Set();
  }
}

function saveKnown(known) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...known].sort()));
}

function normalizePos(pos) {
  return String(pos || "word").split("/")[0].trim().toLowerCase();
}

function escapeText(value) {
  return String(value ?? "");
}

function renderDeck() {
  const known = readKnown();

  deckEl.innerHTML = "";
  deck.forEach((card, index) => {
    const screen = document.createElement("section");
    screen.className = "card-screen";
    screen.dataset.word = card.word;
    screen.dataset.pos = normalizePos(card.pos);
    screen.classList.toggle("known", known.has(card.word));
    screen.classList.toggle("hidden", hideKnown && known.has(card.word));

    const examples = (card.examples || []).map(ex => `
      <div class="example">
        <b>${escapeText(ex.tp)}</b>
        <span>${escapeText(ex.en)}</span>
      </div>
    `).join("");

    screen.innerHTML = `
      <article class="card" role="button" aria-label="${escapeText(card.word)} flashcard">
        <button class="known-star" type="button" aria-label="${known.has(card.word) ? "Mark as learning" : "Mark as known"}" aria-pressed="${known.has(card.word) ? "true" : "false"}">☆</button>
        <div class="face front">
          <div class="word">${escapeText(card.word)}</div>
        </div>
        <div class="face back">
          <div class="back-top">
            <div class="pos">${escapeText(card.pos)}</div>
            <div class="word-pron">
              <div class="small-word">${escapeText(card.word)}</div>
              <div class="pron">${escapeText(card.pron)}</div>
            </div>
          </div>
          <div class="meaning">${escapeText(card.meaning)}</div>
          <div class="examples">${examples}</div>
        </div>
      </article>
    `;

    deckEl.appendChild(screen);
  });

  bindCardEvents();
  updateProgress();
  requestAnimationFrame(fitAllWords);
}

function bindCardEvents() {
  deckEl.querySelectorAll(".card").forEach(cardEl => {
    cardEl.addEventListener("click", event => {
      if (event.target.closest(".known-star")) return;
      const screen = cardEl.closest(".card-screen");
      screen.classList.toggle("flipped");
    });
  });

  deckEl.querySelectorAll(".known-star").forEach(star => {
    star.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      const screen = star.closest(".card-screen");
      const known = readKnown();
      if (known.has(screen.dataset.word)) known.delete(screen.dataset.word);
      else known.add(screen.dataset.word);
      saveKnown(known);
      screen.classList.toggle("known", known.has(screen.dataset.word));
      star.setAttribute("aria-pressed", known.has(screen.dataset.word) ? "true" : "false");
      star.setAttribute("aria-label", known.has(screen.dataset.word) ? "Mark as learning" : "Mark as known");
      updateProgress();
      if (hideKnown && known.has(screen.dataset.word)) {
        screen.classList.add("hidden");
        snapToNearest();
      }
    });
  });
}

function updateProgress() {
  const known = readKnown();
  progressEl.textContent = `${known.size} / ${CARDS.length} known`;
}

function resetFlipsExcept(current) {
  deckEl.querySelectorAll(".card-screen").forEach(screen => {
    if (screen !== current) screen.classList.remove("flipped");
  });
}

function currentCard() {
  const visible = [...deckEl.querySelectorAll(".card-screen:not(.hidden)")];
  if (!visible.length) return null;
  const mid = deckEl.scrollLeft + deckEl.clientWidth / 2;
  let best = visible[0];
  let bestDist = Infinity;
  visible.forEach(screen => {
    const center = screen.offsetLeft + screen.offsetWidth / 2;
    const dist = Math.abs(center - mid);
    if (dist < bestDist) {
      best = screen;
      bestDist = dist;
    }
  });
  return best;
}

function snapToNearest() {
  const card = currentCard();
  if (!card) return;
  deckEl.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
}

function fitWord(el) {
  const card = el.closest(".card");
  if (!card) return;

  el.style.fontSize = "";
  el.style.whiteSpace = "nowrap";
  el.style.wordBreak = "keep-all";
  el.style.overflowWrap = "normal";
  el.style.hyphens = "none";

  const available = Math.max(120, card.clientWidth - 52);
  let size = parseFloat(getComputedStyle(el).fontSize) || 96;
  let guard = 0;

  while (el.scrollWidth > available && size > 28 && guard < 90) {
    size -= 2;
    el.style.fontSize = `${size}px`;
    guard += 1;
  }
}

function fitAllWords() {
  deckEl.querySelectorAll(".front .word").forEach(fitWord);
}

function applyOrder(newDeck) {
  deck = [...newDeck];
  renderDeck();
  deckEl.scrollTo({ left: 0, behavior: "auto" });
}

function shuffleCards(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

document.getElementById("sortAZ").addEventListener("click", () => {
  applyOrder([...deck].sort((a, b) => a.word.localeCompare(b.word)));
});

document.getElementById("sortZA").addEventListener("click", () => {
  applyOrder([...deck].sort((a, b) => b.word.localeCompare(a.word)));
});

document.getElementById("sortPOS").addEventListener("click", () => {
  applyOrder([...deck].sort((a, b) => {
    const pa = POS_ORDER[normalizePos(a.pos)] || 99;
    const pb = POS_ORDER[normalizePos(b.pos)] || 99;
    if (pa !== pb) return pa - pb;
    return a.word.localeCompare(b.word);
  }));
});

document.getElementById("shuffle").addEventListener("click", () => {
  applyOrder(shuffleCards(deck));
});

document.getElementById("showAll").addEventListener("click", () => {
  hideKnown = false;
  renderDeck();
  deckEl.scrollTo({ left: 0, behavior: "smooth" });
});

document.getElementById("hideKnown").addEventListener("click", () => {
  hideKnown = true;
  renderDeck();
  deckEl.scrollTo({ left: 0, behavior: "smooth" });
});

document.getElementById("resetKnown").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderDeck();
});

let scrollTimer = null;
deckEl.addEventListener("scroll", () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    resetFlipsExcept(currentCard());
    snapToNearest();
    fitAllWords();
  }, 140);
}, { passive: true });

window.addEventListener("resize", () => {
  setTimeout(() => {
    snapToNearest();
    fitAllWords();
  }, 100);
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

deck = [...CARDS];
renderDeck();
