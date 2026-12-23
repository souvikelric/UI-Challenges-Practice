import { useEffect, useState } from "react";
import { Input } from "./Input";

type Props = {
  setCurrentColor: (col: string) => void;
};
export default function ColorSetter({ setCurrentColor }: Props) {
  const [red, setRed] = useState("00");
  const [green, setGreen] = useState("00");
  const [blue, setBlue] = useState("00");
  const [increment, setIncrement] = useState({
    red: "1",
    green: "1",
    blue: "1",
  });

  // function to increment channel colors by 1, wrapping around to 00 after FF
  const incrementColor = (
    color: string,
    setColor: (val: string) => void,
    amt: string,
  ) => {
    const newColor = (parseInt(color, 16) + parseInt(amt, 16)) % 256;
    const newHex = newColor.toString(16).padStart(2, "0");
    setColor(newHex);
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      incrementColor(red, setRed, increment.red);
      incrementColor(green, setGreen, increment.green);
      incrementColor(blue, setBlue, increment.blue);
    }, 1000);
    if (red.length === 2 && green.length === 2 && blue.length === 2) {
      const color = "#" + red + green + blue;
      setCurrentColor(color);
    }
    return () => clearInterval(intervalId);
  }, [red, green, blue]);

  return (
    <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
      <Input
        increment={increment.red}
        onIncrement={(val) =>
          setIncrement({ ...increment, red: val.toString() })
        }
        label="Red"
        value={red}
        onChange={setRed}
      />
      <Input
        increment={increment.green}
        onIncrement={(val) =>
          setIncrement({ ...increment, green: val.toString() })
        }
        label="Green"
        value={green}
        onChange={setGreen}
      />
      <Input
        increment={increment.blue}
        onIncrement={(val) =>
          setIncrement({ ...increment, blue: val.toString() })
        }
        label="Blue"
        value={blue}
        onChange={setBlue}
      />
    </div>
  );
}
