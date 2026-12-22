import {
  useState,
  type ChangeEvent,
  type Dispatch,
  type SetStateAction,
} from "react";

type Props = {
  label: string;
  value: string;
  onChange: Dispatch<SetStateAction<string>>;
};

const code0 = "0".charCodeAt(0);
const code9 = "9".charCodeAt(0);

const codea = "a".charCodeAt(0);
const codez = "f".charCodeAt(0);

export function Input({ value, onChange, label }: Props) {
  const [error, setError] = useState<null | string>(null);
  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    // input can only be 2 characters long
    if (val.length !== 2) {
      setError("Input must be 2 characters long");
    }
    for (let i = 0; i < val.length; i++) {
      const code = val[i].charCodeAt(0);
      if (
        !((code <= code9 && code >= code0) || (code >= codea && code <= codez))
      ) {
        setError("Input can only contain 0-9 and a-f");
        return;
      }
      if (val.length === 2) {
        setError(null);
        onChange(val);
      } else {
        onChange(val);
      }
    }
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
          onChange={onChangeHandler}
        />
      </div>
      {error != null && (
        <span style={{ color: "red", fontSize: "14px" }}>{error}</span>
      )}
    </div>
  );
}
