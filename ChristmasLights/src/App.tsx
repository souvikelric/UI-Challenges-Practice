import "./App.css";
import { useState, useEffect } from "react";
import Light from "./components/Light";

const lightColors = ["red", "blue", "green", "yellow", "orange", "purple"];
const rowLengths = [5, 7, 9, 11, 13, 15];
const lightCount = rowLengths.reduce((total, length) => total + length, 0);

function createRandomPattern(): Set<number> {
  const onCount = Math.floor(lightCount * (0.35 + Math.random() * 0.35));
  const indexes = Array.from({ length: lightCount }, (_, index) => index);

  for (let index = indexes.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [indexes[index], indexes[randomIndex]] = [
      indexes[randomIndex],
      indexes[index],
    ];
  }

  return new Set(indexes.slice(0, onCount));
}

function App() {
  const [activeLights, setActiveLights] = useState<Set<number>>(
    createRandomPattern,
  );
  const [period, setPeriod] = useState<number>(700);
  const [isRunning, setIsRunning] = useState<boolean>(true);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(
      () => setActiveLights(createRandomPattern()),
      period,
    );
    return () => clearInterval(interval);
  }, [period, isRunning]);

  let lightIndex = 0;

  return (
    <div className="App">
      <div className="tree" aria-label="Twinkling Christmas light pattern">
        <div className="star" aria-hidden="true">
          ★
        </div>
        <div className="lights">
          {rowLengths.map((length, rowIndex) => (
            <div className="light-row" key={rowIndex}>
              {Array.from({ length }, () => {
                const index = lightIndex++;
                const color = lightColors[index % lightColors.length];

                return (
                  <Light
                    isActive={activeLights.has(index)}
                    key={index}
                    bgColor={color}
                    delay={(index * 137) % 900}
                    duration={700 + ((index * 83) % 900)}
                  />
                );
              })}
            </div>
          ))}
        </div>
        <div className="trunk" aria-hidden="true" />
      </div>
      <div className="interval-input">
        <input
          onChange={(e) => setPeriod(Number(e.target.value))}
          id="interval"
          type="number"
          min="100"
          max="3000"
          value={period}
          aria-label="Twinkle interval in milliseconds"
        />
        <p>ms interval</p>
        <button onClick={() => setIsRunning((prev) => !prev)}>
          {isRunning ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}

export default App;
