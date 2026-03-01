function CollaborationThreadList() {
  const threads = [
    "NPI Controller Board - DV blockers",
    "Supplier delay escalation - Casting lot 42",
    "RMA 2026-110 triage coordination",
  ];

  return (
    <section className="card">
      <h3>Collaboration Threads</h3>
      <ul>
        {threads.map((thread) => (
          <li key={thread}>{thread}</li>
        ))}
      </ul>
    </section>
  );
}

export default CollaborationThreadList;
