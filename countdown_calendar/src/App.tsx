import "./App.css";
import "./index.css";
import { useState } from "react";

function formatDateForInput(date: Date | null) {
  if (!date) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function App() {
  const [currDate, setCurrDate] = useState<Date | null>(new Date());

  return (
    <div className="App">
      <h1>Countdown to </h1>
      <h3>{currDate ? currDate.toLocaleDateString() : "No date selected"}</h3>
      <input
        onChange={(e) => {
          const value = e.currentTarget.value;
          setCurrDate(value ? new Date(`${value}T00:00:00`) : null);
        }}
        type="date"
        value={formatDateForInput(currDate)}
      />
    </div>
  );
}
