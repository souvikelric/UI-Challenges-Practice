import { useEffect, useState } from "react";
import { Input } from "./Input";

type Props = {
  setCurrentColor: (col: string) => void;
};
export default function ColorSetter({ setCurrentColor }: Props) {
  const [red, setRed] = useState("00");
  const [green, setGreen] = useState("00");
  const [blue, setBlue] = useState("00");

  // function to increment channel colors by 1, wrapping around to 00 after FF
  const incrementColor = (color: string, setColor: (val: string) => void) => {
    const newColor = (parseInt(color, 16) + 1) % 256;
    const newHex = newColor.toString(16).padStart(2, "0");
    setColor(newHex);
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      incrementColor(red, setRed);
      incrementColor(green, setGreen);
      incrementColor(blue, setBlue);
    }, 1000);
    if (red.length === 2 && green.length === 2 && blue.length === 2) {
      const color = "#" + red + green + blue;
      setCurrentColor(color);
    }
    return () => clearInterval(intervalId);
  }, [red, green, blue]);

  return (
    <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
      <Input label="Red" value={red} onChange={setRed} />
      <Input label="Green" value={green} onChange={setGreen} />
      <Input label="Blue" value={blue} onChange={setBlue} />
    </div>
  );
}
