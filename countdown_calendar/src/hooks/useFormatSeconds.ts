import { type TimerState } from "../components/PomodoroTimer";

type ReturnProps = {
  sec: string | number;
  progress: number;
  circumference: number;
  radius: number;
};

export default function useFormatSeconds(timer: TimerState): ReturnProps {
  const { remainingSeconds: sec, durationSeconds: dur } = timer;

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const progress = dur > 0 ? sec / dur : 0;
  if (sec >= 60) {
    let minutes = String(Math.floor(sec / 60)).padStart(2, "0");
    let rem = String(sec % 60).padStart(2, "0");
    return { sec: `${minutes}:${rem}`, progress, circumference, radius };
  } else {
    return { sec, progress, circumference, radius };
  }
}
