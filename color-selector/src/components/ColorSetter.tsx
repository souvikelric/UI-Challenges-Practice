import { useEffect, useState } from "react";
import { Input } from "./Input";

type Props = {
  setCurrentColor: (col: string) => void;
};
export default function ColorSetter({ setCurrentColor }: Props) {
  const [red, setRed] = useState("00");
  const [green, setGreen] = useState("00");
  const [blue, setBlue] = useState("00");

  useEffect(() => {
    if (red.length === 2 && green.length === 2 && blue.length === 2) {
      const color = "#" + red + green + blue;
      setCurrentColor(color);
    }
  }, [red, green, blue]);

  return (
    <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
      <Input label="Red" value={red} onChange={setRed} />
      <Input label="Green" value={green} onChange={setGreen} />
      <Input label="Blue" value={blue} onChange={setBlue} />
    </div>
  );
}
