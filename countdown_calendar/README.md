Next learning points

- [x] Make the timer reliable: add reset and pause/resume, and handle changing duration while running.
- [x] Practice useReducer: model states like work, break, paused, and complete, with actions such as START, PAUSE, and RESET.
- [x] Add automatic work and break periods, switching modes when each timer completes.
- [x] Add configurable work, short break, and long break durations.
- [ ] Track completed Pomodoro sessions and take a long break after a configurable number of sessions.
- [ ] Extract a usePomodoro hook once the timer logic is clear, keeping the component mostly focused on rendering.
- [ ] Handle time accurately: avoid setInterval drift by using a target timestamp and Date.now().
- [ ] Add start, pause, resume, reset, skip-period, and restart-session controls.
- [ ] Add browser notifications and an optional completion sound.
- [ ] Persist timer settings, session progress, and the current timer in localStorage.
- [ ] Add reducer and timer-hook tests for transitions, duration changes, mode switching, and completion.
- [ ] Improve keyboard accessibility and the responsive UI.
