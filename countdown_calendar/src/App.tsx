import "./App.css";
import "./index.css";
import { useState, type ChangeEvent } from "react";

const formatDateString = (date: Date) => {
  let day = date.getDate();
  let month = date.toLocaleDateString("en-IN", { month: "long" });
  let year = date.getFullYear();

  const getOrdinal = (n: number) => {
    if (n > 3 && n < 21) return "th";
    n = n % 10;
    switch (n) {
      case 1:
        return "st";

      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  return `${day}${getOrdinal(day)} ${month} ${year}`;
};

export default function App() {
  const [currDate, setCurrDate] = useState<string>("1st January 2027");

  const handleOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    //console.log(e.target.value);
    setCurrDate(formatDateString(new Date(e.target.value)));
  };

  return (
    <div className="App">
      <h1>Countdown to </h1>
      <h3>{currDate}</h3>
      <input type="date" onChange={handleOnChange} />
    </div>
  );
}
