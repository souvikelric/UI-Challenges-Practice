import { useEffect, useState, useReducer } from "react";
import useFormatSeconds from "../hooks/useFormatSeconds";

type Period = "work" | "break";
type Status = "paused" | "running" | "complete";

type TimerState = {
  period: Period;
  status: Status;
  durationSeconds: number;
  remainingSeconds: number;
};

type TimerAction =
  | { type: "START" }
  | { type: "PAUSE" }
  | { type: "RESET" }
  | { type: "TICK" };

const initialState: TimerState = {
  period: "work",
  status: "paused",
  durationSeconds: 60,
  remainingSeconds: 60,
};

function timerReducer(state: TimerState, action: TimerAction): TimerState {
  return state;
}

export default function Pomodoro() {
  const [timer, dispatch] = useReducer(timerReducer, initialState);
  const [totalPeriod, setTotalPeriod] = useState(60);
  const [currPeriod, setCurrPeriod] = useState(60);

  const formattedSeconds = useFormatSeconds(currPeriod);

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const progress = totalPeriod > 0 ? currPeriod / totalPeriod : 0;
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!isRunning) {
      return;
    }
    const intervalId = setInterval(() => {
      if (currPeriod === 0) {
        setIsRunning(false);
        clearInterval(intervalId);
        return;
      }
      setCurrPeriod((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [isRunning, currPeriod]);

  return (
    <div
      style={{
        padding: "15px",
        border: "2px solid white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "15px",
        marginTop: "50px",
      }}
    >
      <select
        onChange={(e) => {
          const nextTotalPeriod = Number(e.target.value);
          if (!isRunning) {
            setCurrPeriod(nextTotalPeriod);
          } else {
            const elapsedTime = totalPeriod - currPeriod;
            const nextCurrPeriod = Math.max(nextTotalPeriod - elapsedTime, 0);
            setCurrPeriod(nextCurrPeriod);
            if (nextCurrPeriod === 0) setIsRunning(false);
          }
          setTotalPeriod(nextTotalPeriod);
        }}
      >
        <option value="60">60</option>
        <option value="300">5 minutes</option>
        <option value="900">15 minutes</option>
      </select>

      <ProgressRing
        circumference={circumference}
        radius={radius}
        progress={progress}
        formattedSeconds={formattedSeconds}
      />
      <button onClick={() => setIsRunning((prev) => !prev)}>
        {isRunning ? "Pause" : "Play"}
      </button>
      <button
        onClick={() => {
          setIsRunning(false);
          setCurrPeriod(totalPeriod);
        }}
      >
        Reset
      </button>
    </div>
  );
}

interface RingProps {
  radius: number;
  circumference: number;
  progress: number;
  formattedSeconds: string | number;
}

function ProgressRing({
  radius,
  circumference,
  progress,
  formattedSeconds,
}: RingProps) {
  return (
    <svg viewBox="0 0 120 120" width="160" height="160">
      <circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        stroke="#ddd"
        strokeWidth="8"
      />
      <circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        stroke="tomato"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - progress)}
        transform="rotate(-90 60 60)"
        style={{ transition: "stroke-dashoffset 1s linear" }}
      />
      <text
        style={{ color: "var(--text)" }}
        x="60"
        y="60"
        fill="var(--text)"
        fontSize={"20px"}
        textAnchor="middle"
        dominantBaseline="middle"
      >
        {formattedSeconds}
      </text>
    </svg>
  );
}
