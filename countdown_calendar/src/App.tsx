import "./App.css";
import "./index.css";
import { useEffect, useState, type ChangeEvent } from "react";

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
  const [currDateNum, setCurrDateNum] = useState<Date>(new Date("2027-01-01"));

  //useEffect to update the timer every second
  useEffect(() => {
    setInterval(() => {
      calculateDateDiff(currDateNum);
    }, 1000);
  }, [currDate]);

  const [dateDiff, setDateDiff] = useState({
    days: 0,
    minutes: 0,
    seconds: 0,
  });

  const calculateDateDiff = (selectedDate: Date) => {
    setCurrDateNum(selectedDate);
    let dateDiff = selectedDate.getTime() - new Date().getTime();
    setDateDiff({
      days: Math.floor(dateDiff / (1000 * 60 * 60 * 24)),
      minutes: Math.floor((dateDiff / (1000 * 60)) % 60),
      seconds: Math.floor((dateDiff / 1000) % 60),
    });
  };

  const handleOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    let selectedDate = new Date(e.target.value);
    setCurrDate(formatDateString(selectedDate));
    calculateDateDiff(selectedDate);
  };

  return (
    <div className="App">
      <h1>Countdown to </h1>
      <h3>{currDate}</h3>
      <input type="date" onChange={handleOnChange} />
      <div style={{ fontSize: "2rem", marginTop: "3.5rem" }}>
        <span className="countdown">{dateDiff.days}</span>
        <span className="countdown">{dateDiff.minutes}</span>
        <span className="countdown">{dateDiff.seconds}</span>
      </div>
      <div style={{ fontSize: "1.5rem", marginTop: "3rem" }}>
        <span className="spacer">Days</span>
        <span className="spacer">Minutes</span>
        <span className="spacer">Seconds</span>
      </div>
    </div>
  );
}
