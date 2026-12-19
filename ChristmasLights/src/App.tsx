import { useEffect, useState } from "react";
import Ball from "./components/Ball";
import "./App.css";

const Balls = 20;
const App = () => {
  const [phase, setPhase] = useState(0);
  const [amplitude, setAmplitude] = useState(20);
  const [period, setPeriod] = useState(2);
  const [speed, setSpeed] = useState(2);
  const [waveForm, setWaveForm] = useState<"sine" | "square" | "triangle">(
    "sine",
  );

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
            waveForm === "sine"
              ? Math.sin((index / Balls) * period * Math.PI - phase * speed) *
                amplitude
              : waveForm === "square"
                ? Math.sign(
                    Math.sin(
                      (index / Balls) * period * Math.PI - phase * speed,
                    ),
                  ) * amplitude
                : ((Math.sin(
                    (index / Balls) * period * Math.PI - phase * speed,
                  ) +
                    1) /
                    2) *
                  amplitude;
          return <Ball key={index} translate={translate} />;
        })}
      </div>
      <div className="sliders">
        <Slider
          label="Amplitude"
          value={amplitude}
          min={10}
          max={80}
          onChange={(e) => setAmplitude(Number(e.target.value))}
        />
        <Slider
          label="Period"
          value={period}
          min={1}
          max={10}
          onChange={(e) => setPeriod(Number(e.target.value))}
        />
        <Slider
          label="Speed"
          value={speed}
          min={1}
          max={16}
          onChange={(e) => setSpeed(Number(e.target.value))}
        />
        <Slider
          label="Wave Form"
          value={waveForm === "sine" ? 1 : waveForm === "square" ? 2 : 3}
          min={1}
          max={3}
          onChange={(e) =>
            setWaveForm(
              e.target.value === "1"
                ? "sine"
                : e.target.value === "2"
                  ? "square"
                  : "triangle",
            )
          }
        />
      </div>
    </div>
  );
};

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Slider = ({ label, value, min, max, onChange }: SliderProps) => {
  return (
    <div className="control">
      <label htmlFor={label}>{label}</label>
      <input
        max={max}
        min={min}
        value={value}
        type="range"
        id={label}
        onChange={onChange}
      />
    </div>
  );
};

export default App;
