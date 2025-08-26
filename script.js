const textArea = document.getElementById("text");
const stats = document.getElementById("stats");

function updateStats() {
  const txt = textArea.value;
  const words = txt.trim().split(/\s+/).filter(w => w).length;
  const chars = txt.length;
  stats.innerText = `Words: ${words} | Characters: ${chars}`;
}
textArea.addEventListener("input", updateStats);

function toUpper() { textArea.value = textArea.value.toUpperCase(); updateStats(); }
function toLower() { textArea.value = textArea.value.toLowerCase(); updateStats(); }
function toTitle() { textArea.value = textArea.value.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()); updateStats(); }
function trimSpaces() { textArea.value = textArea.value.replace(/\s+/g, ' ').trim(); updateStats(); }
function slugify() { textArea.value = textArea.value.normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-").toLowerCase(); updateStats(); }
function clearText() { textArea.value = ""; updateStats(); }