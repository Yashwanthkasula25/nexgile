function formatTime(epochMs) {
  return new Date(epochMs).toLocaleString();
}

function RealTimeHistoryPanel({ timeline, snapshot, liveFeedPaused, onToggleLiveFeed }) {
  return (
    <section className="card ops-panel">
      <div className="section-head">
        <h3>Real-time Status + History</h3>
        <button className="secondary" onClick={() => onToggleLiveFeed(!liveFeedPaused)}>
          {liveFeedPaused ? "Resume Feed" : "Pause Feed"}
        </button>
      </div>
      <div className="grid ops-snapshot-grid">
        {snapshot.map((item) => (
          <div key={item.label} className="card mini-card ops-snapshot-card">
            <strong>{item.label}</strong>
            <div className="snapshot-value">{item.value}</div>
            <small className="snapshot-detail">{item.detail}</small>
          </div>
        ))}
      </div>
      <div className="timeline ops-timeline">
        {timeline.map((event) => (
          <div key={event.id} className={`timeline-item sev-${event.severity}`}>
            <div className="timeline-title">
              <strong>{event.kind}</strong>
              <span>{event.project}</span>
              <span>{event.site}</span>
            </div>
            <div className="timeline-message">{event.message}</div>
            <small className="timeline-time">{formatTime(event.at)}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RealTimeHistoryPanel;
