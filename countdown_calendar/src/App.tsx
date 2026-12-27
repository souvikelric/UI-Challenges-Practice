import "./App.css";
import ProgressBar from "./components/ProgressBar";
import "./index.css";
import { useEffect, useState, type ChangeEvent } from "react";

const formatDateString = (date: Date) => {
  const day = date.getDate();
  const month = date.toLocaleDateString("en-IN", { month: "long" });
  const year = date.getFullYear();

  const getOrdinal = (n: number) => {
    if (n > 3 && n < 21) return "th";
    switch (n % 10) {
      case 1: return "st";
      case 2: return "nd";
      case 3: return "rd";
      default: return "th";
    }
  };

  return `${day}${getOrdinal(day)} ${month} ${year}`;
};

const toDateInputValue = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export default function App() {
  const [targetDate, setTargetDate] = useState(
    () => new Date(2027, 0, 1),
  );
  const [now, setNow] = useState(() => new Date());
  const [periodStart] = useState(
    () => new Date(new Date().getFullYear(), 0, 1),
  );

  useEffect(() => {
    const timerId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timerId);
  }, []);

  const handleOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    const [year, month, day] = e.target.value.split("-").map(Number);
    if (year && month && day) setTargetDate(new Date(year, month - 1, day));
  };

  const totalSeconds = Math.max(
    0,
    Math.floor((targetDate.getTime() - periodStart.getTime()) / 1000),
  );
  const completedSeconds = Math.min(
    totalSeconds,
    Math.max(0, Math.floor((now.getTime() - periodStart.getTime()) / 1000)),
  );
  const remainingSeconds = Math.max(
    0,
    Math.ceil((targetDate.getTime() - now.getTime()) / 1000),
  );
  const days = Math.floor(remainingSeconds / 86400);
  const hours = Math.floor((remainingSeconds % 86400) / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;

  return (
    <div className="App">
      <h1>Countdown to </h1>
      <h3>{formatDateString(targetDate)}</h3>
      <input
        type="date"
        value={toDateInputValue(targetDate)}
        onChange={handleOnChange}
      />
      <div style={{ fontSize: "2rem", marginTop: "3.5rem" }}>
        <span className="countdown">{days}</span>
        <span className="countdown">{hours}</span>
        <span className="countdown">{minutes}</span>
        <span className="countdown">{seconds}</span>
      </div>
      <div style={{ fontSize: "1.5rem", marginTop: "3rem" }}>
        <span className="spacer">Days</span>
        <span className="spacer">Hours</span>
        <span className="spacer">Minutes</span>
        <span className="spacer">Seconds</span>
      </div>
      <p style={{ marginTop: "3rem" }}>
        Elapsed: {completedSeconds.toLocaleString()} seconds / Total:{" "}
        {totalSeconds.toLocaleString()} seconds
      </p>
      <ProgressBar completed={completedSeconds} total={totalSeconds} />
    </div>
  );
}
