import "./App.css";
import Pomodoro from "./components/PomodoroTimer";
import { ShowSessions } from "./components/ShowSessions";
import "./index.css";
import { useState } from "react";

export default function App() {
  const [completedSessions, setCompletedSessions] = useState(0);
  return (
    <div className="App">
      <h1>Pomodoro App</h1>
      <Pomodoro setCompletedSessions={setCompletedSessions} />
      <ShowSessions completedSessions={completedSessions} />
    </div>
  );
}
