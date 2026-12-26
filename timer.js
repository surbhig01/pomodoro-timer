// Pure timer logic, kept separate from the page so it can be tested.
export const MODES = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };

export function format(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

// After a focus session: a long break every 4th time, otherwise a short one.
export function nextMode(mode, focusDone) {
  if (mode !== "focus") return "focus";
  return focusDone % 4 === 0 ? "long" : "short";
}

export function remaining(endsAt, now) {
  return Math.max(0, (endsAt - now) / 1000);
}
