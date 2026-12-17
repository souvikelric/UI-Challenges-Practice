import { type CSSProperties } from "react";

interface lightTypes {
  bgColor: string;
  isActive: boolean;
  delay: number;
  duration: number;
}

const Light = ({
  bgColor,
  isActive,
  delay,
  duration,
}: lightTypes) => {
  const lightStyle: CSSProperties & {
    "--light-color": string;
    "--twinkle-delay": string;
    "--twinkle-duration": string;
  } = {
    backgroundColor: bgColor,
    "--light-color": bgColor,
    "--twinkle-delay": `${delay}ms`,
    "--twinkle-duration": `${duration}ms`,
  };

  return (
    <div
      style={lightStyle}
      className={`light ${isActive ? "light--on" : ""}`}
    ></div>
  );
};

export default Light;
