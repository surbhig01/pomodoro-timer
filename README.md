# Pomodoro Timer

A clean focus timer in plain HTML, CSS and JavaScript. No frameworks, no build step.

**Live:** https://surbhig01.github.io/pomodoro-timer/

- 25 min focus, 5 min short break, 15 min long break every 4th session
- progress ring and colour change per mode
- time shows in the tab title
- Space to start or pause

## How it keeps time
It stores the time the session *ends* and works out what's left on every tick, instead of counting down by one each second. Browsers slow down timers in background tabs, so a simple countdown drifts; this way it doesn't.

## Run it
Open `index.html` through any local server, for example `npx serve .`

## Tests
```bash
npm test
```
