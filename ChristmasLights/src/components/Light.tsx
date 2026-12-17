import { type CSSProperties } from "react";

interface lightTypes {
  bgColor: string;
  isActive: boolean;
}

const Light = ({ bgColor, isActive }: lightTypes) => {
  const lightStyle: CSSProperties & { "--light-color": string } = {
    backgroundColor: bgColor,
    "--light-color": bgColor,
  };

  return (
    <div
      style={lightStyle}
      className={`light ${isActive ? "light--on" : ""}`}
    ></div>
  );
};

export default Light;
