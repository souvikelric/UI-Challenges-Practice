import { useEffect, useState } from "react";

type Props = {
  setCurrentColor: (col: string) => void;
};
export default function ColorSetter({ setCurrentColor }: Props) {
  const [red, setRed] = useState("00");
  const [green, setGreen] = useState("00");
  const [blue, setBlue] = useState("00");

  useEffect(() => {
    const color = "#" + red + green + blue;
    setCurrentColor(color);
  }, [red, green, blue]);

  return (
    <div>
      <input value={red} onChange={(e) => setRed(e.target.value)} />
      <input value={green} onChange={(e) => setGreen(e.target.value)} />
      <input value={blue} onChange={(e) => setBlue(e.target.value)} />
    </div>
  );
}
