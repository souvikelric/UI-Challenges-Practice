Next learning points

Make the timer reliable: add reset and pause/resume, and handle changing duration while running.
Practice useReducer: model states like work, break, paused, and complete, with actions such as START, PAUSE, and RESET.
Extract a usePomodoro hook once the timer logic is clear, keeping the component mostly focused on rendering.
Handle time accurately: setInterval can drift, so use a target timestamp and calculate remaining time from Date.now().
Add persistence or tests after the core behavior works—for example, save settings in localStorage or test the reducer’s transitions.
