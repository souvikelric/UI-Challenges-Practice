import { useEffect, useReducer } from "react";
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
  | { type: "TICK" }
  | { type: "CHANGE_DURATION"; seconds: number };

const initialState: TimerState = {
  period: "work",
  status: "paused",
  durationSeconds: 60,
  remainingSeconds: 60,
};

function timerReducer(state: TimerState, action: TimerAction): TimerState {
  switch (action.type) {
    case "START":
      return {
        ...state,
        status: "running",
      };
    case "PAUSE":
      return { ...state, status: "paused" };
    case "RESET":
      return {
        ...state,
        status: "paused",
        remainingSeconds: state.durationSeconds,
      };
    case "TICK":
      if (state.remainingSeconds === 0) {
        return {
          ...state,
          status: "complete",
        };
      } else {
        return {
          ...state,
          remainingSeconds: state.remainingSeconds - 1,
        };
      }
    case "CHANGE_DURATION":
      let remaining = state.remainingSeconds;
      //let duration = state.durationSeconds;
      let status = state.status;

      const nextTotalPeriod = Number(action.seconds);
      if (state.status === "paused") {
        remaining = nextTotalPeriod;
      } else {
        const elapsedTime = state.durationSeconds - state.remainingSeconds;
        const nextCurrPeriod = Math.max(nextTotalPeriod - elapsedTime, 0);
        remaining = nextCurrPeriod;
        if (nextCurrPeriod === 0) status = "complete";
      }
      return {
        ...state,
        remainingSeconds: remaining,
        durationSeconds: nextTotalPeriod,
        status: status,
      };
    default:
      return state;
  }
}

export default function Pomodoro() {
  const [timer, dispatch] = useReducer(timerReducer, initialState);
  //const [totalPeriod, setTotalPeriod] = useState(60);
  //const [currPeriod, setCurrPeriod] = useState(60);

  const formattedSeconds = useFormatSeconds(timer.remainingSeconds);

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const progress =
    timer.durationSeconds > 0
      ? timer.remainingSeconds / timer.durationSeconds
      : 0;
  //const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!(timer.status === "running")) {
      return;
    }
    const intervalId = setInterval(() => {
      if (timer.remainingSeconds === 0) {
        dispatch({ type: "PAUSE" });
        clearInterval(intervalId);
        return;
      }
      dispatch({ type: "TICK" });
      // setCurrPeriod((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [timer.status, timer.durationSeconds]);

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
          dispatch({
            type: "CHANGE_DURATION",
            seconds: Number(e.target.value),
          });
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
      <button
        onClick={() =>
          timer.status === "paused"
            ? dispatch({ type: "START" })
            : dispatch({ type: "PAUSE" })
        }
      >
        {timer.status === "paused" ? "Play" : "Pause"}
      </button>
      <button
        onClick={() => {
          dispatch({ type: "RESET" });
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
