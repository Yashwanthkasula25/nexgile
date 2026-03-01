function ServiceSummaryCard({ summary }) {
  return (
    <div className="card">
      <h3>After-Sales Service</h3>
      <div>Open RMAs: {summary.openRmas}</div>
      <div>Average TAT (days): {summary.avgTATDays}</div>
      <div>Warranty Claims: {summary.warrantyClaims}</div>
      <div>Spare Fill Rate: {summary.spareFillRate}%</div>
    </div>
  );
}

export default ServiceSummaryCard;
