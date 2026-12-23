import {
  useState,
  type ChangeEvent,
  type Dispatch,
  type SetStateAction,
} from "react";

type Props = {
  label: string;
  value: string;
  increment: string;
  onIncrement: (val: string) => void;
  onChange: Dispatch<SetStateAction<string>>;
};

export function Input({
  value,
  onChange,
  label,
  increment,
  onIncrement,
}: Props) {
  const [error, setError] = useState<null | string>(null);
  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toLowerCase();

    if (!/^[0-9a-f]*$/.test(val)) {
      setError("Input can only contain 0-9 and a-f");
      return;
    }

    if (val.length > 2) {
      setError("Input must be 2 characters long");
      return;
    }

    setError(val.length === 2 ? null : "Input must be 2 characters long");
    onChange(val);
  };
  return (
    <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
      <div style={{ display: "flex" }}>
        <span>{label}</span>
        <input
          style={{
            padding: "10px 15px",
            borderRadius: "10px",
            border: "none",
            fontSize: "16px",
            outline: "none",
            marginLeft: "20px",
          }}
          value={value}
          maxLength={2}
          onChange={onChangeHandler}
        />
        <input
          style={{
            marginLeft: "20px",
            width: "40px",
            padding: "10px 12px",
            borderRadius: "10px",
            border: "none",
            outline: "none",
          }}
          value={increment}
          onChange={(e) => onIncrement(e.target.value)}
        />
      </div>
      {error != null && (
        <span style={{ color: "red", fontSize: "14px" }}>{error}</span>
      )}
    </div>
  );
}
