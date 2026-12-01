// ==========================================
// STRUCTURA - ALL FORMULAS PAGE
// The formulas are copied from the topics in script.js,
// so editing a formula there also updates this page.
// ==========================================
(function () {

const list = document.getElementById("formula-list");
const filters = document.getElementById("formula-filters");
const twoDigits = number => String(number).padStart(2, "0");

// Reads the HTML of one lesson section
function readSection(topic, id) {
    const section = topic.sections.find(item => item.id === id);
    return section ? new DOMParser().parseFromString(section.content, "text/html").body : null;
}

// Makes a group with a heading and the given items
function group(title, items) {
    const box = document.createElement("div");
    box.className = "summary-group";
    const heading = document.createElement("h4");
    heading.textContent = title;
    box.appendChild(heading);
    items.forEach(item => box.appendChild(document.importNode(item, true)));
    return box;
}

const shownTopics = [];

Object.keys(topicData).forEach(function (number) {
    const topic = topicData[number];
    const content = document.createElement("div");
    content.className = "lesson-section-content";

    // 1. The topic's Formula Summary
    const summary = readSection(topic, "formula-summary");
    if (summary) {
        // Topic 6 keeps its note because it defines P
        if (number !== "6") summary.querySelectorAll(".summary-note").forEach(note => note.remove());
        Array.from(summary.children).forEach(item => content.appendChild(document.importNode(item, true)));
    }

    // 2. Topic 5 also has formulas inside pictures and charts
    if (number === "5") {
        const byParts = readSection(topic, "double-integration");
        const charts = readSection(topic, "deflection-superposition");

        if (byParts) {
            const figure = byParts.querySelector('img[src*="moment-diagram-by-parts"]');
            if (figure) content.appendChild(group("Moment Diagram by Parts: Areas and Centroids", [figure.closest("figure")]));
        }

        if (charts) {
            charts.querySelectorAll(".lesson-subsection").forEach(function (block) {
                // pictures, plus the note that explains M in the cantilever table
                const wanted = Array.from(block.querySelectorAll("figure, .note-card")).filter(item =>
                    item.matches("figure") || item.textContent.includes("cantilever table"));
                const heading = block.querySelector("h4");
                if (wanted.length) content.appendChild(group(heading ? heading.textContent : "Reference Charts", wanted));
            });
        }
    }

    if (!content.children.length) return;   // a topic without formulas is skipped
    shownTopics.push(number);

    const section = document.createElement("section");
    section.className = "lesson-section formula-topic";
    section.dataset.topic = number;
    section.innerHTML = `
        <div class="lesson-section-header">
            <span class="lesson-section-number">TOPIC ${twoDigits(number)}</span>
            <h3>${topic.title}</h3>
        </div>`;

    // When printing, keep each heading on the same page as what comes under it
    content.querySelectorAll(".summary-group").forEach(function (box) {
        const picture = box.querySelector(":scope > figure");
        if (!picture) return;
        const keep = document.createElement("div");
        keep.className = "keep-together";
        const heading = box.querySelector("h4");
        heading.before(keep);
        keep.append(heading, picture);
        box.classList.add("has-figure");
    });

    const start = document.createElement("div");
    start.className = "formula-start keep-together";
    const firstGroup = document.createElement("div");
    firstGroup.className = "lesson-section-content";
    firstGroup.appendChild(content.firstElementChild);
    start.append(section.querySelector(".lesson-section-header"), firstGroup);

    const link = document.createElement("a");
    link.className = "formula-lesson-link";
    link.href = "topic.html?topic=" + number;
    link.textContent = "Open the full lesson →";

    section.append(start);
    if (content.children.length) section.append(content);
    section.append(link);
    list.appendChild(section);
});

// Topic buttons: show all topics, or only one
["all"].concat(shownTopics).forEach(function (number) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "flash-filter" + (number === "all" ? " active" : "");
    button.textContent = number === "all" ? "All Topics" : "Topic " + twoDigits(number);
    button.addEventListener("click", function () {
        filters.querySelectorAll("button").forEach(b => b.classList.remove("active"));
        button.classList.add("active");
        list.querySelectorAll(".formula-topic").forEach(function (section) {
            section.hidden = number !== "all" && section.dataset.topic !== number;
        });
    });
    filters.appendChild(button);
});

// Print in light colors, then go back to dark mode if it was on
let wasDark = false;
window.addEventListener("beforeprint", function () {
    if (document.body.classList.contains("dark-mode")) wasDark = true;
    document.body.classList.remove("dark-mode");
});
window.addEventListener("afterprint", function () {
    if (wasDark) document.body.classList.add("dark-mode");
    wasDark = false;
});

document.getElementById("formula-print").addEventListener("click", () => window.print());

})();
