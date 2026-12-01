// ==========================================
// STRUCTURA - FORMULA FLASHCARDS
// ==========================================
(function () {

// Writes a fraction: F("top", "bottom")
const F = (top, bottom) => `<span class="fraction"><span>${top}</span><span>${bottom}</span></span>`;
const picture = (name, alt) => `<img src="images/${name}.png" alt="${alt}">`;

// TO ADD A CARD: copy one line and change the topic number, question, and answer
// [topic number, question, answer]
const cards = [
    // ---------- TOPIC 1 ----------
    [1, "Reduced live load (FPS units)", `L = L<sub>0</sub> (0.25 + ${F("15", "√(K<sub>LL</sub>A<sub>T</sub>)")})`],
    [1, "Reduced live load (SI units)", `L = L<sub>0</sub> (0.25 + ${F("4.57", "√(K<sub>LL</sub>A<sub>T</sub>)")})`],
    [1, "Wind velocity pressure (FPS units)", "q<sub>z</sub> = 0.00256 K<sub>z</sub>K<sub>zt</sub>K<sub>d</sub>V<sup>2</sup>"],
    [1, "Wind velocity pressure (SI units)", "q<sub>z</sub> = 0.613 K<sub>z</sub>K<sub>zt</sub>K<sub>d</sub>V<sup>2</sup>"],
    [1, "Design wind pressure for enclosed buildings", "p = qGC<sub>p</sub> − q<sub>h</sub>(GC<sub>pi</sub>)"],
    [1, "NSCP 2015 LRFD load combinations (203-1 to 203-7)", picture("lrfd-load-combinations", "LRFD load combinations")],
    [1, "NSCP 2015 ASD load combinations (203-8 to 203-12)", picture("asd-load-combinations", "ASD load combinations")],

    // ---------- TOPIC 2 ----------
    [2, "Equations of equilibrium (2D)", "ΣF<sub>x</sub> = 0, ΣF<sub>y</sub> = 0, ΣM = 0"],
    [2, "Service load", "Self-Weight + Superimposed Dead Load"],
    [2, "Line load: one-way slab", `W<sub>u</sub> = q<sub>u</sub>(${F("S<sub>1</sub>", "2")} + ${F("S<sub>2</sub>", "2")})`],
    [2, "Line load: two-way slab, triangular area", `W<sub>u</sub> = ${F("qs", "3")}`],
    [2, "Line load: two-way slab, trapezoidal area", `W<sub>u</sub> = ${F("qs", "3")} (${F("3 − m<sup>2</sup>", "2")}), m = ${F("s", "L")}`],
    [2, "Beam: condition for statically determinate", "r = 3n"],
    [2, "Beam: condition for statically indeterminate", "r &gt; 3n"],
    [2, "Beam: condition for unstable", "r &lt; 3n"],
    [2, "Truss: condition for statically determinate", "m + r = 2j"],
    [2, "Truss: condition for statically indeterminate", "m + r &gt; 2j"],
    [2, "Truss: condition for unstable", "m + r &lt; 2j"],
    [2, "Beam count expression (using R and S)", "R − 3 − S"],
    [2, "Truss count expression (using M, R, J)", "M + R − 2J"],
    [2, "Frame count expression (using M, R, J, S)", "3M + R − (3J + S)"],
    [2, "Frame technique using loops", "3N<sub>LOOP</sub> − S"],

    // ---------- TOPIC 4 ----------
    [4, "Slope of the shear diagram", `${F("dV", "dx")} = w`],
    [4, "Slope of the moment diagram", `${F("dM", "dx")} = V`],

    // ---------- TOPIC 5: THEORY ----------
    [5, "Curvature from flexure", `${F("1", "ρ")} = ${F("M", "EI")}`],
    [5, "Curvature from calculus", `${F("1", "ρ")} = ${F("y″", "[1 + (y′)<sup>2</sup>]<sup>3/2</sup>")}`],
    [5, "Moment equation", "EI y″ = M"],
    [5, "Slope equation (double integration)", "EI y′ = ∫M dx + C<sub>1</sub>"],
    [5, "Deflection equation (double integration)", "EI y = ∫∫(M dx) dx + C<sub>1</sub>x + C<sub>2</sub>"],
    [5, "Macaulay function ⟨x − a⟩<sup>n</sup>", "0 if x &lt; a<br>⟨x − a⟩<sup>n</sup> if x ≥ a"],
    [5, "Area-Moment Theorem 1", `θ<sub>B/A</sub> = ${F("1", "EI")} (Area of M diagram, A → B)`],
    [5, "Area-Moment Theorem 2", `t<sub>A/B</sub> = ${F("1", "EI")} (Area of M diagram, A → B) · <span class="overline">X</span><sub>A</sub>`],
    [5, "Moment by parts, couple M<sub>o</sub>: area and centroid distance x", "Area = bh<br>x = b/2"],
    [5, "Moment by parts, point load: area and centroid distance x", "Area = bh/2<br>x = L/3"],
    [5, "Moment by parts, uniform load: area and centroid distance x", "Area = bh/3<br>x = L/4"],
    [5, "Moment by parts, triangular load: area and centroid distance x", "Area = bh/4<br>x = L/5"],

    // ---------- TOPIC 5: SIMPLE BEAMS ----------
    [5, "Simple beam, P at midspan: maximum moment", F("PL", "4")],
    [5, "Simple beam, P at midspan: end slopes", F("PL<sup>2</sup>", "16EI")],
    [5, "Simple beam, P at midspan: maximum deflection", F("PL<sup>3</sup>", "48EI")],
    [5, "Simple beam, P at midspan: deflection equation (0 &lt; x &lt; L/2)", `EI y = ${F("Px", "12")} (${F("3", "4")}L<sup>2</sup> − x<sup>2</sup>)`],
    [5, "Simple beam, P at x = a: maximum moment", F("Pab", "L")],
    [5, "Simple beam, P at x = a: left end slope", F("Pb(L<sup>2</sup> − b<sup>2</sup>)", "6EIL")],
    [5, "Simple beam, P at x = a: right end slope", F("Pa(L<sup>2</sup> − a<sup>2</sup>)", "6EIL")],
    [5, "Simple beam, P at x = a: maximum deflection", F("Pb(L<sup>2</sup> − b<sup>2</sup>)<sup>3/2</sup>", "9√3 EIL")],
    [5, "Simple beam, P at x = a: location x of the maximum deflection", `x = √(${F("L<sup>2</sup> − b<sup>2</sup>", "3")})`],
    [5, "Simple beam, P at x = a: deflection equation (0 &lt; x &lt; a)", `EI y = ${F("Pbx", "6L")} (L<sup>2</sup> − x<sup>2</sup> − b<sup>2</sup>)`],
    [5, "Simple beam, P at x = a: deflection equation (a &lt; x &lt; L)", `EI y = ${F("Pb", "6L")} [${F("L", "b")} (x − a)<sup>3</sup> + (L<sup>2</sup> − b<sup>2</sup>)x − x<sup>3</sup>]`],
    [5, "Simple beam, P at x = a: midspan deflection (a &gt; b)", `${F("Pb", "48EI")} (3L<sup>2</sup> − 4b<sup>2</sup>)`],
    [5, "Simple beam, full uniform load: maximum moment", F("wL<sup>2</sup>", "8")],
    [5, "Simple beam, full uniform load: end slopes", F("wL<sup>3</sup>", "24EI")],
    [5, "Simple beam, full uniform load: maximum deflection", F("5wL<sup>4</sup>", "384EI")],
    [5, "Simple beam, full uniform load: deflection equation", `EI y = ${F("wx", "24")} (L<sup>3</sup> − 2Lx<sup>2</sup> + x<sup>3</sup>)`],
    [5, "Simple beam, triangular load: maximum deflection", F("0.00652 wL<sup>4</sup>", "EI")],

    // ---------- TOPIC 5: CANTILEVERS ----------
    [5, "Cantilever, P at free end: maximum moment", "M<sub>max</sub> = −PL"],
    [5, "Cantilever, P at free end: slope", F("PL<sup>2</sup>", "2EI")],
    [5, "Cantilever, P at free end: maximum deflection", F("PL<sup>3</sup>", "3EI")],
    [5, "Cantilever, P at free end: deflection equation", `EI y = ${F("Px<sup>2</sup>", "6")} (3L − x)`],
    [5, "Cantilever, P at distance a: slope", F("Pa<sup>2</sup>", "2EI")],
    [5, "Cantilever, P at distance a: maximum deflection", `${F("Pa<sup>2</sup>", "6EI")} (3L − a)`],
    [5, "Cantilever, P at distance a: maximum moment", "M<sub>max</sub> = −Pa"],
    [5, "Cantilever, P at distance a: deflection equation (0 &lt; x &lt; a)", `EI y = ${F("Px<sup>2</sup>", "6")} (3a − x)`],
    [5, "Cantilever, P at distance a: deflection equation (a &lt; x &lt; L)", `EI y = ${F("Pa<sup>2</sup>", "6")} (3x − a)`],
    [5, "Cantilever, full uniform load: maximum moment", `M<sub>max</sub> = − ${F("wL<sup>2</sup>", "2")}`],
    [5, "Cantilever, full uniform load: slope", F("wL<sup>3</sup>", "6EI")],
    [5, "Cantilever, full uniform load: maximum deflection", F("wL<sup>4</sup>", "8EI")],
    [5, "Cantilever, full uniform load: deflection equation", `EI y = ${F("wx<sup>2</sup>", "24")} (6L<sup>2</sup> − 4Lx + x<sup>2</sup>)`],
    [5, "Cantilever, triangular load (max at fixed end): maximum deflection", F("wL<sup>4</sup>", "30EI")],
    [5, "Cantilever table, end moment: EIθ and EIδ", `EIθ = ML<br>EIδ = ${F("ML<sup>2</sup>", "2")}`],
    [5, "Cantilever table, point load: EIθ and EIδ (M at support)", `EIθ = ${F("ML", "2")}<br>EIδ = ${F("ML<sup>2</sup>", "3")}`],
    [5, "Cantilever table, uniform load: EIθ and EIδ (M at support)", `EIθ = ${F("ML", "3")}<br>EIδ = ${F("ML<sup>2</sup>", "4")}`],
    [5, "Cantilever table, triangular load: EIθ and EIδ (M at support)", `EIθ = ${F("ML", "4")}<br>EIδ = ${F("ML<sup>2</sup>", "5")}`],

    // ---------- TOPIC 5: FIXED-END MOMENTS ----------
    [5, "Fixed-end moments: point load P (a from A, b from B)", `FEM<sub>A</sub> = ${F("Pab<sup>2</sup>", "L<sup>2</sup>")}<br>FEM<sub>B</sub> = ${F("Pa<sup>2</sup>b", "L<sup>2</sup>")}`],
    [5, "Fixed-end moments: full uniform load", `FEM<sub>A</sub> = FEM<sub>B</sub> = ${F("wL<sup>2</sup>", "12")}`],
    [5, "Fixed-end moments: triangular load (max at B)", `FEM<sub>A</sub> = ${F("wL<sup>2</sup>", "30")}<br>FEM<sub>B</sub> = ${F("wL<sup>2</sup>", "20")}`],
    [5, "Fixed-end moments: symmetrical triangular load", `FEM<sub>A</sub> = FEM<sub>B</sub> = ${F("5wL<sup>2</sup>", "96")}`],
    [5, "Fixed-end moments: applied moment M (a from A, b from B)", `FEM<sub>A</sub> = ${F("Mb", "L")} (${F("3a", "L")} − 1)<br>FEM<sub>B</sub> = ${F("Ma", "L")} (${F("3b", "L")} − 1)`],

    // ---------- TOPIC 5: PROPPED BEAMS (fixed at A) ----------
    [5, "Propped beam (FEM′)<sub>AB</sub>: P at midspan", F("3PL", "16")],
    [5, "Propped beam (FEM′)<sub>AB</sub>: P at distance a from A", `${F("P", "L<sup>2</sup>")} (b<sup>2</sup>a + ${F("a<sup>2</sup>b", "2")})`],
    [5, "Propped beam (FEM′)<sub>AB</sub>: two loads P at third points", F("PL", "3")],
    [5, "Propped beam (FEM′)<sub>AB</sub>: three loads P at quarter points", F("45PL", "96")],
    [5, "Propped beam (FEM′)<sub>AB</sub>: full uniform load", F("wL<sup>2</sup>", "8")],
    [5, "Propped beam (FEM′)<sub>AB</sub>: uniform load on the half near A", F("9wL<sup>2</sup>", "128")],
    [5, "Propped beam (FEM′)<sub>AB</sub>: triangular load (max at A)", F("wL<sup>2</sup>", "15")],
    [5, "Propped beam (FEM′)<sub>AB</sub>: symmetrical triangular load", F("5wL<sup>2</sup>", "64")],
    [5, "Propped beam, roller reaction: P at distance a from fixed end", F("Pa<sup>2</sup>(3L − a)", "2L<sup>3</sup>")],
    [5, "Propped beam, roller reaction: full uniform load", F("3wL", "8")],
    [5, "Propped beam, roller reaction: triangular load (max at fixed end)", F("wL", "10")],
    [5, "Propped beam, roller reaction: triangular load (max at roller)", F("11wL", "40")],
    [5, "Propped beam, roller reaction: symmetrical triangular load", F("11wL", "64")],
    [5, "Propped beam, roller reaction: two loads P at third points", F("2P", "3")],

    // ---------- TOPIC 5: SHORTCUTS ----------
    [5, "Shortcut for midspan deflection using the multiplier MF", `δ<sub>mid</sub> = ${F("5wL<sup>4</sup>", "384EI")} × MF`],
    [5, "MF, simple span: full / half uniform / full triangular / symmetrical triangular", "1.0 / 0.50 / 0.50 / 0.64"],
    [5, "MF, fixed-end span: full / half uniform / full triangular / symmetrical triangular", "0.20 / 0.10 / 0.10 / 0.14"],
    [5, "Shortcut: fixed-end span, P at midspan: midspan deflection", `δ<sub>mid</sub> = ${F("PL<sup>3</sup>", "48EI")} × 0.25`],
    [5, "Shortcut: simple span, deflection under a point load P (a and b from the ends)", `δ = ${F("Pab", "6EIL")} (L<sup>2</sup> − a<sup>2</sup> − b<sup>2</sup>)`],
    [5, "Point-load analogy (load w da on a cantilever)", `δ = ∫ ${F("w a<sup>2</sup>(3L − a)", "6EI")} da`],

    // ---------- TOPIC 6: MOVING LOADS ----------
    [6, "Single moving load: maximum moment", `M<sub>max</sub> = ${F("PL", "4")}`],
    [6, "Single moving load: maximum shear", "V<sub>max</sub> = P"],
    [6, "Two moving loads: resultant (total) load", "R = P<sub>b</sub> + P<sub>s</sub>"],
    [6, "Two moving loads: maximum moment", `M<sub>max</sub> = ${F("(PL − P<sub>s</sub>d)<sup>2</sup>", "4PL")}`],
    [6, "Two moving loads: maximum shear", `V<sub>max</sub> = ${F("PL − P<sub>s</sub>d", "L")}`]
];

const card = document.getElementById("flash-card");
const filters = document.getElementById("flash-filters");
const answerActions = document.getElementById("flash-answer-actions");
const missedButton = document.getElementById("flash-missed");
const progress = document.getElementById("flash-progress");
const score = document.getElementById("flash-score");

let selectedTopic = 0;   // 0 means all topics
let deck = [];
let missed = [];
let position = 0;
let known = 0;
let flipped = false;

// Mix the cards in random order
function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// ---------- Saved progress (kept in this browser) ----------
const STORE = "structura-flashcards";
const keyOf = c => c[0] + "|" + c[1];
const cardByKey = new Map(cards.map(c => [keyOf(c), c]));
const topicCards = () => cards.filter(c => selectedTopic === 0 || c[0] === selectedTopic);
let saved = { topic: 0, decks: {} };

try {
    const stored = JSON.parse(localStorage.getItem(STORE));
    if (stored && stored.decks) saved = stored;
} catch (error) { /* start fresh */ }

function saveProgress() {
    saved.topic = selectedTopic;
    saved.decks[selectedTopic] = {
        total: topicCards().length,
        deck: deck.map(keyOf),
        missed: missed.map(keyOf),
        position: position,
        known: known
    };
    try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch (error) { /* not saved */ }
}

// Continue where the user stopped; start over if the cards have changed
function resume() {
    const state = saved.decks[selectedTopic];
    const usable = state && state.total === topicCards().length &&
        Array.isArray(state.deck) && Array.isArray(state.missed) &&
        state.deck.concat(state.missed).every(key => cardByKey.has(key)) &&
        state.position >= 0 && state.position <= state.deck.length;

    if (!usable) {
        start();
        return;
    }
    deck = state.deck.map(key => cardByKey.get(key));
    missed = state.missed.map(key => cardByKey.get(key));
    position = state.position;
    known = state.known;
    show();
}

function start(list) {
    deck = shuffle(list || topicCards());
    missed = [];
    position = 0;
    known = 0;
    show();
}

function show() {
    saveProgress();
    flipped = false;
    answerActions.hidden = true;
    const finished = position >= deck.length;
    missedButton.hidden = !(finished && missed.length > 0);
    score.textContent = "Remembered: " + known + "   Missed: " + missed.length;
    card.classList.remove("flipped");

    if (finished) {
        progress.textContent = "Review complete";
        card.innerHTML = `
            <p class="flash-tag">YOUR RESULT</p>
            <p class="flash-result">${known} / ${deck.length}</p>
            <p class="flash-hint">${missed.length ? "Review the missed cards to practice them again." : "You remembered every formula!"}</p>`;
        return;
    }

    const [topic, question] = deck[position];
    progress.textContent = "Card " + (position + 1) + " of " + deck.length;
    card.innerHTML = `
        <p class="flash-tag">TOPIC 0${topic} · QUESTION</p>
        <p class="flash-question">${question}</p>
        <p class="flash-hint">Click the card to see the answer</p>`;
}

function flip() {
    if (position >= deck.length) return;
    flipped = !flipped;

    const [topic, question, answer] = deck[position];
    card.classList.toggle("flipped", flipped);
    card.innerHTML = `
        <p class="flash-tag">TOPIC 0${topic} · ${flipped ? "ANSWER" : "QUESTION"}</p>
        <p class="flash-question${flipped ? " small" : ""}">${question}</p>
        ${flipped ? `<div class="formula flash-answer">${answer}</div>` : ""}
        <p class="flash-hint">Click the card to ${flipped ? "see the question" : "see the answer"}</p>`;

    answerActions.hidden = !flipped;
}

function mark(remembered) {
    if (remembered) known++;
    else missed.push(deck[position]);
    position++;
    show();
}

card.addEventListener("click", flip);
card.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        flip();
    }
});
document.getElementById("flash-knew").addEventListener("click", () => mark(true));
document.getElementById("flash-again").addEventListener("click", () => mark(false));
document.getElementById("flash-restart").addEventListener("click", () => start());
missedButton.addEventListener("click", () => start(missed));
document.getElementById("flash-reset").addEventListener("click", function () {
    if (confirm("Reset your flashcard progress for all topics?")) {
        saved = { topic: selectedTopic, decks: {} };
        start();
    }
});

// Topic filter buttons (only topics that have cards)
const topicNumbers = [0, ...new Set(cards.map(c => c[0]))];
if (topicNumbers.includes(saved.topic)) selectedTopic = saved.topic;

topicNumbers.forEach(function (number) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "flash-filter" + (number === selectedTopic ? " active" : "");
    button.textContent = number === 0 ? "All Topics" : "Topic 0" + number;
    button.addEventListener("click", function () {
        selectedTopic = number;
        filters.querySelectorAll("button").forEach(b => b.classList.remove("active"));
        button.classList.add("active");
        resume();
    });
    filters.appendChild(button);
});

resume();

})();
