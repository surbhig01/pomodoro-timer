import { MODES, format, nextMode, remaining } from "./timer.js";

const $ = (id) => document.getElementById(id);
let mode = "focus", focusDone = 0, endsAt = null, left = MODES.focus, tick = null;

function render() {
  $("time").textContent = format(left);
  document.title = `${format(left)} · ${mode}`;
  $("start").textContent = endsAt ? "Pause" : "Start";
  $("count").textContent = focusDone;
  document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("on", b.dataset.mode === mode));
  document.body.dataset.mode = mode;
  $("ring").style.strokeDashoffset = 691 * (1 - left / MODES[mode]);
}

function setMode(m) {
  clearInterval(tick); endsAt = null; mode = m; left = MODES[m]; render();
}

function finish() {
  if (mode === "focus") focusDone++;
  try { new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=").play(); } catch {}
  setMode(nextMode(mode, focusDone));
}

$("start").onclick = () => {
  if (endsAt) { clearInterval(tick); left = remaining(endsAt, Date.now()); endsAt = null; render(); return; }
  endsAt = Date.now() + left * 1000;
  tick = setInterval(() => { left = remaining(endsAt, Date.now()); if (left <= 0) finish(); else render(); }, 250);
  render();
};
$("reset").onclick = () => setMode(mode);
document.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => setMode(b.dataset.mode)));
document.addEventListener("keydown", (e) => { if (e.code === "Space") { e.preventDefault(); $("start").click(); } });
render();
