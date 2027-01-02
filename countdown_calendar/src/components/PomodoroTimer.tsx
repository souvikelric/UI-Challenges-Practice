import {
  useEffect,
  useReducer,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import useFormatSeconds from "../hooks/useFormatSeconds";
import { ProgressRing } from "./Ring";
import "../App.css";
import { Pause, Play, RotateCcw, Settings, StepForward } from "lucide-react";
import { Dialog } from "./Dialog";

type Period = "Work" | "Short break" | "Long break" | "Work Again";
type Status = "paused" | "running" | "complete";

const LONG_BREAK = 4;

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
  | { type: "SKIP_NEXT" }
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

let long_break: Config = {
  period: "Long break",
  durationSeconds: 30 * 60,
};

const DEFAULT_CONFIG: Config[] = [
  { period: "Work", durationSeconds: 25 * 60 },
  { period: "Short break", durationSeconds: 5 * 60 },
  { period: "Work Again", durationSeconds: 15 * 60 },
  long_break,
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

    case "SKIP_NEXT":
      return {
        ...state,
        status: "complete",
        remainingSeconds: 0,
      };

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

export default function Pomodoro({
  completedSessions,
  setCompletedSessions,
}: {
  setCompletedSessions: Dispatch<SetStateAction<number>>;
  completedSessions: number;
}) {
  const [currConfig, setCurrConfig] = useState<Config[]>(DEFAULT_CONFIG);
  const [timer, dispatch] = useReducer(timerReducer, initialState);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [durations, setDurations] = useState({
    work: 25,
    shortBreak: 5,
    longBreak: 15,
  });
  const settingsDialog = useRef<HTMLDialogElement>(null);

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

    let nextPeriod: Period;
    let nextCompletedSessions = completedSessions;

    switch (timer.period) {
      case "Work":
        nextPeriod = "Short break";
        break;
      case "Short break":
        nextPeriod = "Work Again";
        break;
      case "Work Again":
        nextCompletedSessions += 1;
        setCompletedSessions(nextCompletedSessions);
        nextPeriod =
          nextCompletedSessions % LONG_BREAK == 0 ? "Long break" : "Work";
        break;
      case "Long break":
        nextPeriod = "Work";
    }

    const nextIndex = currConfig.findIndex((c) => c.period === nextPeriod);

    dispatch({
      type: "NEXT_PERIOD",
      statusNumber: nextIndex,
      period: nextPeriod,
      durationSeconds: currConfig[nextIndex].durationSeconds,
    });
  }, [timer.status, timer.status_number, currConfig]);

  useEffect(() => {
    if (
      settingsOpen &&
      settingsDialog.current &&
      !settingsDialog.current.open
    ) {
      settingsDialog.current.showModal();
    }
  }, [settingsOpen]);

  function saveSettings(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const updatedConfig: Config[] = [
      { period: "Work", durationSeconds: durations.work * 60 },
      { period: "Short break", durationSeconds: durations.shortBreak * 60 },
      { period: "Long break", durationSeconds: durations.longBreak * 60 },
    ];
    setCurrConfig(updatedConfig);

    const activePeriod = updatedConfig.find(
      (config) => config.period === timer.period,
    );
    if (activePeriod) {
      dispatch({
        type: "CHANGE_DURATION",
        seconds: activePeriod.durationSeconds,
      });
    }

    settingsDialog.current?.close();
  }

  return (
    <section className="pomodoro-timer" aria-label="Pomodoro timer">
      <div className="app-details">
        <h2 className="timer-period">{timer.period}</h2>
        <button
          className="timer-settings-button"
          aria-label="Open timer settings"
          onClick={() => {
            setDurations({
              work: currConfig[0].durationSeconds / 60,
              shortBreak: currConfig[1].durationSeconds / 60,
              longBreak: currConfig[2].durationSeconds / 60,
            });
            setSettingsOpen(true);
          }}
        >
          <Settings />
        </button>
      </div>

      <ProgressRing
        circumference={circumference}
        radius={radius}
        progress={progress}
        formattedSeconds={formattedSeconds}
      />
      <div className="timer-controls">
        <button
          className="timer-control-primary"
          aria-label={timer.status === "paused" ? "Start timer" : "Pause timer"}
          onClick={() =>
            timer.status === "paused"
              ? dispatch({ type: "START" })
              : dispatch({ type: "PAUSE" })
          }
        >
          {timer.status === "paused" ? <Play /> : <Pause />}
        </button>
        <button
          className="timer-control-secondary"
          aria-label="Reset timer"
          onClick={() => {
            dispatch({ type: "RESET" });
          }}
        >
          <RotateCcw />
        </button>
        <button
          className="timer-control-secondary"
          aria-label="Skip to next period"
          onClick={() => {
            dispatch({ type: "SKIP_NEXT" });
          }}
        >
          <StepForward />
        </button>
      </div>
      <Dialog
        setSettingsOpen={setSettingsOpen}
        settingsDialog={settingsDialog}
        saveSettings={saveSettings}
        durations={durations}
        setDurations={setDurations}
      />
    </section>
  );
}
