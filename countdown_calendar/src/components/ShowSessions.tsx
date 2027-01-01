export function ShowSessions({
  completedSessions,
}: {
  completedSessions: number;
}) {
  return (
    <div>
      <h3>Completed Sessions for {new Date().toLocaleDateString()}</h3>
      <div className="sessions">
        {new Array(completedSessions).fill(0).map((_, index) => {
          return <span key={index} className="session-dot"></span>;
        })}
      </div>
    </div>
  );
}
