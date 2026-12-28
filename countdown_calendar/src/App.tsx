import "./App.css";
import Pomodoro from "./components/PomodoroTimer";
import ProgressBar from "./components/ProgressBar";
import "./index.css";
import { useEffect, useState } from "react";

export default function App() {
  const [progress, setProgress] = useState({
    completed: 0,
    total: 1,
    percentage: "0%",
  });

  useEffect(() => {
    const mountedAt = Date.now();
    const targetAt = new Date(
      new Date(mountedAt).getFullYear() + 1,
      0,
      1,
    ).getTime();
    const total = targetAt - mountedAt;
    const updateProgress = () => {
      setProgress({
        completed: Math.min(total, Math.max(0, Date.now() - mountedAt)),
        total,
        percentage: String(
          (Math.min(total, Math.max(0, Date.now() - mountedAt)) / total) * 100,
        ),
      });
    };

    updateProgress();
    const timerId = window.setInterval(updateProgress, 1000);
    return () => window.clearInterval(timerId);
  }, []);

  return (
    <div className="App">
      <h1>Progress until January 1</h1>
      <ProgressBar completed={progress.completed} total={progress.total} />
      <div>Completed {Number(progress.percentage).toFixed(3)}%</div>
      <Pomodoro />
    </div>
  );
}
