import { useEffect, useReducer, useState } from "react";
import useFormatSeconds from "../hooks/useFormatSeconds";
import { ProgressRing } from "./Ring";

type Period = "work" | "break" | "focus";
type Status = "paused" | "running" | "complete";

type TimerState = {
  status_number: number;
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
  | { type: "CHANGE_DURATION"; seconds: number }
  | {
      type: "NEXT_PERIOD";
      statusNumber: number;
      period: Period;
      durationSeconds: number;
    };

type Config = {
  period: Period;
  durationSeconds: number;
};

const DEFAULT_CONFIG: Config[] = [
  { period: "focus", durationSeconds: 2 * 60 },
  { period: "break", durationSeconds: 5 * 60 },
  { period: "work", durationSeconds: 15 * 60 },
];

const initialState: TimerState = {
  status_number: 0,
  period: DEFAULT_CONFIG[0].period,
  status: "paused",
  durationSeconds: DEFAULT_CONFIG[0].durationSeconds,
  remainingSeconds: DEFAULT_CONFIG[0].durationSeconds,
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
      if (state.remainingSeconds <= 1) {
        return {
          ...state,
          remainingSeconds: 0,
          status: "complete",
        };
      } else {
        return {
          ...state,
          remainingSeconds: state.remainingSeconds - 1,
        };
      }

    case "NEXT_PERIOD":
      return {
        ...state,
        status_number: action.statusNumber,
        period: action.period,
        durationSeconds: action.durationSeconds,
        remainingSeconds: action.durationSeconds,
        status: "running",
      };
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
  const [currConfig] = useState<Config[]>(DEFAULT_CONFIG);
  const [timer, dispatch] = useReducer(timerReducer, initialState);

  const formattedSeconds = useFormatSeconds(timer.remainingSeconds);

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const progress =
    timer.durationSeconds > 0
      ? timer.remainingSeconds / timer.durationSeconds
      : 0;

  useEffect(() => {
    if (!(timer.status === "running")) {
      return;
    }
    const intervalId = setInterval(() => {
      dispatch({ type: "TICK" });
    }, 1000);
    return () => clearInterval(intervalId);
  }, [timer.status, timer.durationSeconds]);

  useEffect(() => {
    if (timer.status !== "complete") {
      return;
    }

    const nextIndex = (timer.status_number + 1) % currConfig.length;
    const nextPeriod = currConfig[nextIndex];

    dispatch({
      type: "NEXT_PERIOD",
      statusNumber: nextIndex,
      period: nextPeriod.period,
      durationSeconds: nextPeriod.durationSeconds,
    });
  }, [timer.status, timer.status_number, currConfig]);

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
