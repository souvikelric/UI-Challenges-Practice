import {
  useState,
  type ChangeEvent,
  type Dispatch,
  type SetStateAction,
} from "react";

type Props = {
  value: string;
  onChange: Dispatch<SetStateAction<string>>;
};

const code0 = "0".charCodeAt(0);
const code9 = "9".charCodeAt(0);

const codea = "a".charCodeAt(0);
const codez = "f".charCodeAt(0);

export function Input({ value, onChange }: Props) {
  const [error, setError] = useState<null | string>(null);
  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    for (let i = 0; i < val.length; i++) {
      const code = val[i].charCodeAt(0);
      if (
        !((code <= code9 && code >= code0) || (code >= codea && code <= codez))
      ) {
        setError("Input can only contain 0-9 and a-f");
        return;
      }
      setError(null);
      onChange(val);
    }
  };
  return (
    <div>
      <input
        style={{
          padding: "10px 15px",
          borderRadius: "10px",
          border: "none",
          fontSize: "16px",
          outline: "none",
        }}
        value={value}
        onChange={onChangeHandler}
      />
      {error != null && (
        <span style={{ marginLeft: "10px", color: "red" }}>{error}</span>
      )}
    </div>
  );
}
