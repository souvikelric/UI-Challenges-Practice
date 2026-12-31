interface RingProps {
  radius: number;
  circumference: number;
  progress: number;
  formattedSeconds: string | number;
}

export function ProgressRing({
  radius,
  circumference,
  progress,
  formattedSeconds,
}: RingProps) {
  return (
    <svg viewBox="0 0 120 120" width="160" height="160">
      <circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        stroke="#ddd"
        strokeWidth="8"
      />
      <circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        stroke="tomato"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - progress)}
        transform="rotate(-90 60 60)"
        style={{ transition: "stroke-dashoffset 1s linear" }}
      />
      <text
        style={{ color: "var(--text)" }}
        x="60"
        y="60"
        fill="var(--text)"
        fontSize={"20px"}
        textAnchor="middle"
        dominantBaseline="middle"
      >
        {formattedSeconds}
      </text>
    </svg>
  );
}
