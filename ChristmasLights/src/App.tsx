import { useEffect, useState } from "react";
import Ball from "./components/Ball";
import "./App.css";

const Balls = 20;
const App = () => {
  const [phase, setPhase] = useState(0);
  const [amplitude, setAmplitude] = useState(20);
  const [period, setPeriod] = useState(2);
  const [speed, setSpeed] = useState(2);

  useEffect(() => {
    let frameID = 0;
    const animate = (time: number) => {
      setPhase(time / 1000);
      frameID = requestAnimationFrame(animate);
    };
    frameID = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameID);
  }, []);

  return (
    <div className="App">
      <h1>Wave Motion</h1>
      <div
        className="ball-div"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginTop: "50px",
          gap: "10px",
        }}
      >
        {Array.from({ length: Balls }).map((_, index) => {
          const translate =
            Math.sin((index / Balls) * period * Math.PI - phase * speed) *
            amplitude;
          return <Ball key={index} translate={translate} />;
        })}
      </div>
      <div className="sliders">
        <div className="control">
          <label htmlFor="amplitude">Amplitude</label>
          <input
            max={80}
            min={10}
            value={amplitude}
            type="range"
            id="amplitude"
            onChange={(e) => setAmplitude(Number(e.target.value))}
          />
        </div>
        <div className="control">
          <label htmlFor="period">Period</label>
          <input
            max={8}
            min={1}
            value={period}
            type="range"
            id="period"
            onChange={(e) => setPeriod(Number(e.target.value))}
          />
        </div>
        <div className="control">
          <label htmlFor="speed">Speed</label>
          <input
            max={16}
            min={1}
            value={speed}
            type="range"
            id="speed"
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
