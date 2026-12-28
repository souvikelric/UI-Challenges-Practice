import { useEffect, useState } from "react";

export default function Pomodoro() {
  const [totalPeriod, setTotalPeriod] = useState(60);
  const [currPeriod, setCurrPeriod] = useState(60);

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const progress = totalPeriod > 0 ? currPeriod / totalPeriod : 0;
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
      <select
        onChange={(e) => {
          setCurrPeriod(Number(e.target.value));
          setTotalPeriod(Number(e.target.value));
        }}
      >
        <option value="60">60</option>
        <option value="300">5 minutes</option>
        <option value="900">15 minutes</option>
      </select>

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
          style={{ color: "white" }}
          x="60"
          y="60"
          fill="white"
          fontSize={"20px"}
          textAnchor="middle"
          dominantBaseline="middle"
        >
          {formatSecondsLeft(currPeriod)}
        </text>
      </svg>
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
