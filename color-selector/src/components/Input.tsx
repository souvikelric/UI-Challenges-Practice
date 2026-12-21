import type { Dispatch, SetStateAction } from "react";

type Props = {
  value: string;
  onChange: Dispatch<SetStateAction<string>>;
};

export function Input({ value, onChange }: Props) {
  return (
    <input
      style={{
        padding: "10px 15px",
        borderRadius: "10px",
        border: "none",
        fontSize: "16px",
        outline: "none",
      }}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
