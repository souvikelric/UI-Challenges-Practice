import { useEffect, useState } from "react";
import Ball from "./components/Ball";

const Balls = 10;
const App = () => {
  const [phase, setPhase] = useState(0);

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
      <h1>This is a React App</h1>
      <p>Welcome</p>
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
            Math.sin((index / Balls) * 2 * Math.PI - phase * 2) * 20;
          return <Ball key={index} translate={translate} />;
        })}
      </div>
    </div>
  );
};

export default App;
