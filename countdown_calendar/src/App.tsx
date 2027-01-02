import "./App.css";
import Pomodoro from "./components/PomodoroTimer";
import { ShowSessions } from "./components/ShowSessions";
import "./index.css";
import { useState } from "react";

export default function App() {
  const [completedSessions, setCompletedSessions] = useState(0);
  return (
    <main className="App">
      <h1 className="app-title">Pomodoro App</h1>
      <Pomodoro
        completedSessions={completedSessions}
        setCompletedSessions={setCompletedSessions}
      />
      <ShowSessions completedSessions={completedSessions} />
    </main>
  );
}
