function formatTime(epochMs) {
  return new Date(epochMs).toLocaleString();
}

function NotificationsPanel({ notifications, onMarkRead, onMarkAllRead }) {
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <section className="card ops-panel">
      <div className="section-head">
        <h3>Event Notifications</h3>
        <div className="inline-actions">
          <strong>{unread} unread</strong>
          <button className="secondary" onClick={onMarkAllRead}>
            Mark All Read
          </button>
        </div>
      </div>
      <div className="timeline ops-timeline ops-notifications">
        {notifications.map((n) => (
          <div key={n.id} className={`timeline-item ${n.read ? "read" : "unread"} sev-${n.severity}`}>
            <div className="timeline-title">
              <strong>{n.kind}</strong>
              <span>{n.project}</span>
              <span>{n.site}</span>
            </div>
            <div className="timeline-message">{n.message}</div>
            <small className="timeline-time">{formatTime(n.at)}</small>
            {!n.read && (
              <div className="timeline-actions">
                <button className="secondary" onClick={() => onMarkRead(n.id)}>
                  Acknowledge
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default NotificationsPanel;
