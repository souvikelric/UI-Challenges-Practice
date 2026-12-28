export default function useFormatSeconds(sec: number) {
  if (sec > 60) {
    let minutes = String(Math.floor(sec / 60)).padStart(2, "0");
    let rem = String(sec % 60).padStart(2, "0");
    return `${minutes}:${rem}`;
  } else {
    return sec;
  }
}
