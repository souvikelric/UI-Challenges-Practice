import { useEffect, useState } from "react";

export default function Pomodoro() {
  const [currPeriod, setCurrPeriod] = useState<number>(5000);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!isRunning) {
      // clearInterval(intervalId);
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

  const formatSecondsLeft = (sec: number) => {
    if (sec > 60) {
      let minutes = String(Math.floor(sec / 60)).padStart(2, "0");
      let rem = String(sec % 60).padStart(2, "0");
      return `${minutes}:${rem}`;
    } else {
      return sec;
    }
  };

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
      <select onChange={(e) => setCurrPeriod(Number(e.target.value))}>
        <option value="60">60</option>
        <option value="300">5 minutes</option>
        <option value="900">15 minutes</option>
      </select>
      {formatSecondsLeft(currPeriod)} seconds left
      <button
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "10px",
          outline: "none",
          border: "none",
          cursor: "pointer",
        }}
        onClick={() => setIsRunning((prev) => !prev)}
      >
        {isRunning ? "Pause" : "Play"}
      </button>
    </div>
  );
}
