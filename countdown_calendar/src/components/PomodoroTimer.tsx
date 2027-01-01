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

type Period = "Work" | "Short break" | "Long break";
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

const DEFAULT_CONFIG: Config[] = [
  { period: "Work", durationSeconds: 25 * 60 },
  { period: "Short break", durationSeconds: 5 * 60 },
  { period: "Long break", durationSeconds: 15 * 60 },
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
  setCompletedSessions,
}: {
  setCompletedSessions: Dispatch<SetStateAction<number>>;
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

    const nextIndex = (timer.status_number + 1) % currConfig.length;
    const nextPeriod = currConfig[nextIndex];

    // this means one whole pomodoro session is complete
    // so we can increment completed sessions by 1
    if (nextPeriod.period === "Work") {
      setCompletedSessions((prev) => prev + 1);
    }

    dispatch({
      type: "NEXT_PERIOD",
      statusNumber: nextIndex,
      period: nextPeriod.period,
      durationSeconds: nextPeriod.durationSeconds,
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
    <div
      className="pomodoro-timer"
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
      <div className="app-details">
        <h2 className="timer-period">{timer.period}</h2>
        <button
          aria-label="Open timer settings"
          onClick={() => {
            setDurations({
              work: currConfig[0].durationSeconds / 60,
              shortBreak: currConfig[1].durationSeconds / 60,
              longBreak: currConfig[2].durationSeconds / 60,
            });
            setSettingsOpen(true);
          }}
          style={{
            padding: "10px 15px",
            background: "transparent",
            cursor: "pointer",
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
      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={() =>
            timer.status === "paused"
              ? dispatch({ type: "START" })
              : dispatch({ type: "PAUSE" })
          }
        >
          {timer.status === "paused" ? <Play /> : <Pause />}
        </button>
        <button
          onClick={() => {
            dispatch({ type: "RESET" });
          }}
        >
          <RotateCcw />
        </button>
        <button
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
    </div>
  );
}
