export default function ProgressBar({
  total,
  completed,
}: {
  total: number;
  completed: number;
}) {
  const percentage = total > 0 ? Math.min(100, (completed / total) * 100) : 0;

  return (
    <div
      role="progressbar"
      aria-label="Time elapsed toward target"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={completed}
      style={{
        height: "8px",
        width: "min(600px, 90%)",
        margin: "1rem auto 0",
        borderRadius: "4px",
        background: "var(--border)",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${percentage}%`,
          borderRadius: "inherit",
          background: "var(--accent)",
          transition: "width 1s linear",
        }}
      />
    </div>
  );
}
