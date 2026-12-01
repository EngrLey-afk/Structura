// ==========================================
// STRUCTURA - EXTRA FEATURES
// Live search, topic menu highlight, saved list/grid view,
// and finished topics. This file is loaded after script.js.
// ==========================================
(function () {

// Saving in the browser (skips quietly if the browser blocks it)
function readSaved(key) {
    try { return localStorage.getItem(key); } catch (error) { return null; }
}
function writeSaved(key, value) {
    try { localStorage.setItem(key, value); } catch (error) { /* not saved */ }
}

const FINISHED_KEY = "structura-finished";

function getFinished() {
    try {
        const list = JSON.parse(readSaved(FINISHED_KEY));
        return Array.isArray(list) ? list.map(Number).filter(n => topicData[n]) : [];
    } catch (error) {
        return [];
    }
}

function setFinished(list) {
    writeSaved(FINISHED_KEY, JSON.stringify(list));
}

// Makes a new element with a class and text
function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

const twoDigits = number => String(number).padStart(2, "0");


// ==========================================
// LIBRARY PAGE
// ==========================================
const container = document.getElementById("topic-container");
const searchInput = document.getElementById("topic-search");

if (container && searchInput) {

    const cards = Array.from(container.querySelectorAll(".topic-item"));
    const cardNumber = card => Number(new URL(card.href).searchParams.get("topic"));

    // ---------- Remember the List / Grid choice ----------
    const listButton = document.getElementById("list-view-btn");
    const gridButton = document.getElementById("grid-view-btn");

    if (readSaved("structura-view") === "grid") gridButton.click();
    listButton.addEventListener("click", () => writeSaved("structura-view", "list"));
    gridButton.addEventListener("click", () => writeSaved("structura-view", "grid"));

    // ---------- Finished topics ----------
    const progressBox = make("div", "study-progress");
    const progressInfo = make("div", "study-progress-info");
    const progressText = make("p");
    const track = make("div", "progress-track");
    const bar = make("span");
    const resetButton = make("button", "soft-button", "↻ Reset progress");
    resetButton.type = "button";
    track.appendChild(bar);
    progressInfo.append(progressText, track);
    progressBox.append(progressInfo, resetButton);
    container.before(progressBox);

    function showFinished() {
        const finished = getFinished();

        cards.forEach(function (card) {
            const done = finished.includes(cardNumber(card));
            const badge = card.querySelector(".finished-badge");
            if (done && !badge) {
                card.querySelector(".topic-info").appendChild(make("span", "finished-badge", "✓ Finished"));
            } else if (!done && badge) {
                badge.remove();
            }
        });

        progressText.textContent = finished.length + " of " + cards.length + " topics finished";
        bar.style.width = (finished.length / cards.length * 100) + "%";
        resetButton.disabled = finished.length === 0;
    }

    resetButton.addEventListener("click", function () {
        if (confirm("Reset your finished topics? All topics will be marked as not finished.")) {
            setFinished([]);
            showFinished();
        }
    });

    showFinished();
    window.addEventListener("pageshow", showFinished);   // also updates after the Back button

    // ---------- Live search ----------

    // Lowercase, and treat dashes as spaces so "zero force" finds "zero-force"
    const simplify = text => text.toLowerCase().replace(/[-‐‑‒–—−]/g, " ").replace(/[’‘]/g, "'");

    // The readable words inside one block of a lesson
    function readableText(block) {
        const copy = block.cloneNode(true);
        const heading = copy.querySelector("h4");
        if (heading) heading.remove();
        copy.querySelectorAll("p, h4, h5, li, div, figcaption, th, td, small, br, strong, .formula-label, .fraction > span")
            .forEach(element => element.after(" "));
        return copy.textContent.replace(/\s+/g, " ").trim();
    }

    // A list of every block in every lesson, so the search can look inside them
    const searchList = [];
    Object.keys(topicData).forEach(function (number) {
        topicData[number].sections.forEach(function (section) {
            const page = new DOMParser().parseFromString(section.content, "text/html");
            Array.from(page.body.children).forEach(function (block, index) {
                const headings = Array.from(block.querySelectorAll("h4"), h => h.textContent.trim());
                const title = headings[0] || section.title;
                const text = readableText(block);
            // picture descriptions can be searched too
            const pictures = Array.from(block.querySelectorAll("img"), image => image.alt).join(" ");
                searchList.push({
                    topic: Number(number),
                    section: section.title,
                    summary: section.id === "formula-summary",
                    title: title,
                    text: text,
                    link: "topic.html?topic=" + number + "#" + section.id + "-" + (index + 1),
                    heading: simplify(headings.join(" ")),
                    all: simplify([section.title, headings.join(" "), text, pictures].join(" "))
                });
            });
        });
    });

    const panel = make("div", "search-results");
    const count = make("p", "search-count");
    const list = make("div", "search-result-list");
    const moreButton = make("button", "soft-button");
    moreButton.type = "button";
    count.setAttribute("aria-live", "polite");
    panel.hidden = true;
    panel.append(count, list, moreButton);
    searchInput.parentElement.after(panel);
    searchInput.setAttribute("aria-label", "Search topics, formulas, and concepts");
    searchInput.setAttribute("autocomplete", "off");

    const FIRST_RESULTS = 6;
    let showAll = false;

    // Writes text into an element and highlights the searched words
    function highlight(element, text, words) {
        const plain = simplify(text);
        let position = 0;
        while (position < text.length) {
            let start = -1;
            let length = 0;
            words.forEach(function (word) {
                const found = plain.indexOf(word, position);
                if (found !== -1 && (start === -1 || found < start || (found === start && word.length > length))) {
                    start = found;
                    length = word.length;
                }
            });
            if (start === -1) break;
            element.append(text.slice(position, start), make("mark", "", text.slice(start, start + length)));
            position = start + length;
        }
        element.append(text.slice(position));
    }

    // A short piece of the lesson around the first match
    function snippet(text, phrase, words) {
        const plain = simplify(text);
        let at = plain.indexOf(phrase);
        if (at === -1) {
            const found = words.map(word => plain.indexOf(word)).filter(i => i !== -1);
            at = found.length ? Math.min(...found) : 0;
        }
        let start = Math.max(0, at - 50);
        if (start > 0) start = text.indexOf(" ", start) + 1;
        let end = Math.min(text.length, start + 150);
        if (end < text.length) end = Math.max(text.lastIndexOf(" ", end), at + phrase.length);
        return (start > 0 ? "… " : "") + text.slice(start, end) + (end < text.length ? " …" : "");
    }

    function search() {
        const typed = searchInput.value.trim();
        const phrase = simplify(typed).replace(/\s+/g, " ").trim();
        const words = phrase.split(" ").filter(Boolean);
        const deep = phrase.length >= 2;   // look inside lessons from 2 letters

        const results = !deep ? [] : searchList
            .filter(entry => words.every(word => entry.all.includes(word)))
            .map(function (entry) {
                let score = 0;
                if (entry.heading.includes(phrase)) score += 50;
                if (simplify(entry.section).includes(phrase)) score += 20;
                if (entry.all.includes(phrase)) score += 15;
                score += Math.min(entry.all.split(words[0]).length - 1, 6);
                if (entry.summary) score -= 40;
                return { entry: entry, score: score };
            })
            .sort((a, b) => b.score - a.score || a.entry.topic - b.entry.topic);

        // Show only the topic cards that match
        let visibleCards = 0;
        cards.forEach(function (card) {
            const info = card.querySelector("h3").textContent + " " + card.querySelector("p").textContent;
            const match = !phrase || simplify(info).includes(phrase) ||
                results.some(result => result.entry.topic === cardNumber(card));
            card.style.display = match ? "" : "none";
            if (match) visibleCards++;
        });

        list.innerHTML = "";
        panel.hidden = !deep && !(phrase && visibleCards === 0);
        if (panel.hidden) return;

        if (!results.length) {
            count.textContent = visibleCards
                ? "No matches inside the lessons. Check the topics below."
                : "No results for “" + typed + "”. Try a shorter or different word.";
        } else {
            count.textContent = results.length + (results.length === 1 ? " result" : " results") + " inside the lessons";
        }

        results.slice(0, showAll ? results.length : FIRST_RESULTS).forEach(function (result) {
            const entry = result.entry;
            const link = make("a", "search-result");
            link.href = entry.link;
            const title = make("strong");
            const text = make("span");
            highlight(title, entry.title, words);
            highlight(text, snippet(entry.text, phrase, words), words);
            link.append(make("small", "", "TOPIC " + twoDigits(entry.topic) + " · " + entry.section.toUpperCase()), title, text);
            list.appendChild(link);
        });

        moreButton.hidden = showAll || results.length <= FIRST_RESULTS;
        moreButton.textContent = "Show all " + results.length + " results";
    }

    searchInput.addEventListener("input", function () {
        showAll = false;
        search();
    });

    searchInput.addEventListener("keydown", function (event) {
        const first = list.querySelector("a");
        if (event.key === "Enter" && first) window.location.href = first.href;
        if (event.key === "Escape") {
            searchInput.value = "";
            search();
        }
    });

    moreButton.addEventListener("click", function () {
        showAll = true;
        search();
    });

    if (searchInput.value) search();
}


// ==========================================
// TOPIC PAGE
// ==========================================
const lessonArea = document.getElementById("topic-lesson");
const topicNumber = Number(new URLSearchParams(window.location.search).get("topic"));

if (lessonArea && topicData[topicNumber]) {

    const sections = Array.from(lessonArea.querySelectorAll(".lesson-section"));
    const links = Array.from(document.querySelectorAll("#topic-navigation .topic-nav-link"));

    // Give each block an address, so a search result can jump right to it
    sections.forEach(function (section) {
        Array.from(section.querySelector(".lesson-section-content").children).forEach(function (block, index) {
            if (!block.id) block.id = section.id + "-" + (index + 1);
        });
    });

    // ---------- Highlight the section being read ----------
    const sidebar = document.querySelector(".topic-sidebar");
    const navigation = document.getElementById("topic-navigation");
    let currentId = "";

    // On small screens the menu sits on top, so jumps must stop just below it
    function measureMenu() {
        document.documentElement.style.setProperty("--menu-space", (sidebar.offsetHeight + 12) + "px");
    }

    function markCurrentSection() {
        const readingLine = Math.min(window.innerHeight * 0.35, 260);
        let current = sections[0];

        sections.forEach(function (section) {
            if (section.getBoundingClientRect().top <= readingLine) current = section;
        });

        // At the very bottom, the last sections can no longer reach the top
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atBottom) {
            const chosen = sections.find(section => "#" + section.id === window.location.hash);
            current = chosen && chosen.getBoundingClientRect().top >= 0 ? chosen : sections[sections.length - 1];
        }

        links.forEach(function (link) {
            const active = link.getAttribute("href") === "#" + current.id;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");

            // Slide the phone menu so the highlighted name stays visible
            if (active && currentId !== current.id) {
                navigation.scrollLeft = link.offsetLeft - (navigation.clientWidth - link.offsetWidth) / 2;
            }
        });
        currentId = current.id;
    }

    window.addEventListener("scroll", markCurrentSection, { passive: true });
    window.addEventListener("resize", function () {
        measureMenu();
        markCurrentSection();
    });
    measureMenu();

    // ---------- Mark a topic as finished ----------
    const finishBox = make("div", "finish-box");
    const finishText = make("p");
    const finishButton = make("button", "soft-button");
    finishButton.type = "button";
    finishBox.append(finishText, finishButton);
    lessonArea.insertBefore(finishBox, lessonArea.querySelector(".topic-pager, .next-topic"));

    function showFinishState() {
        const done = getFinished().includes(topicNumber);
        finishBox.classList.toggle("done", done);
        finishText.textContent = done ? "✓ You finished this topic." : "Done studying this topic?";
        finishButton.textContent = done ? "Undo" : "Mark as finished";
    }

    finishButton.addEventListener("click", function () {
        const finished = getFinished();
        setFinished(finished.includes(topicNumber)
            ? finished.filter(number => number !== topicNumber)
            : finished.concat(topicNumber));
        showFinishState();
    });

    showFinishState();
    window.addEventListener("pageshow", showFinishState);

    // Go to the linked spot, and again after the pictures finish loading
    function goToLinkedSpot() {
        const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
        if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
        markCurrentSection();
    }

    goToLinkedSpot();
    window.addEventListener("load", goToLinkedSpot);
}

})();
