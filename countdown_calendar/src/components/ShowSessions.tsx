export function ShowSessions({
  completedSessions,
}: {
  completedSessions: number;
}) {
  return (
    <section className="sessions-panel" aria-label="Completed sessions">
      <h2 className="sessions-heading">
        Completed Sessions for {new Date().toLocaleDateString()}
      </h2>
      <div className="sessions">
        {new Array(completedSessions).fill(0).map((_, index) => {
          return <span key={index} className="session-dot"></span>;
        })}
      </div>
    </section>
  );
}
