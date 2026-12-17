import "./App.css";
import { useState, useEffect } from "react";
import Light from "./components/Light";

const lightColors = ["red", "blue", "green", "yellow", "orange", "purple"];

function App() {
  const [active, setActive] = useState("red");
  const [period, setPeriod] = useState<number>(300);
  const [isRunning, setIsRunning] = useState<boolean>(true);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      const currentIndex = lightColors.indexOf(active);
      const nextIndex = (currentIndex + 1) % lightColors.length;
      setActive(lightColors[nextIndex]);
    }, period);
    return () => clearInterval(interval);
  }, [active, period, isRunning]);

  return (
    <div className="App">
      <div className="lights">
        {lightColors.map((color, index) => {
          return (
            <Light isActive={active === color} key={index} bgColor={color} />
          );
        })}
      </div>
      <div className="interval-input">
        <input
          onChange={(e) => setPeriod(Number(e.target.value))}
          id="interval"
          type="text"
          placeholder="Enter interval in ms"
        />{" "}
        <p>ms</p>
        <button onClick={() => setIsRunning((prev) => !prev)}>
          {isRunning ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}

export default App;
