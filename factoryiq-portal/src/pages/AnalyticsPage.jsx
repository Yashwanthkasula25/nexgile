const shipmentSeries = [
  { label: "Mon", success: 92 },
  { label: "Tue", success: 95 },
  { label: "Wed", success: 90 },
  { label: "Thu", success: 96 },
  { label: "Fri", success: 94 },
  { label: "Sat", success: 97 },
];

const exportSeries = [
  { label: "Program", value: 38 },
  { label: "Quality", value: 29 },
  { label: "Supply Chain", value: 44 },
  { label: "Service", value: 19 },
  { label: "Operations", value: 31 },
];

const utilizationSeries = [
  { label: "North Plant", value: 78 },
  { label: "Austin", value: 72 },
  { label: "Chennai", value: 84 },
  { label: "Pune", value: 69 },
];

function AnalyticsPage() {
  const successRate = 94;
  const failedRate = 6;

  return (
    <div className="analytics-page">
      <h2>Analytics & Reporting</h2>
      <p className="dashboard-subtitle">
        Shipment health, scheduled report exports, utilization, and cross-module KPI trends.
      </p>

      <div className="analytics-kpis">
        <div className="analytics-kpi">
          <small>Shipment Success Rate</small>
          <strong>94%</strong>
          <p>+2.1% versus previous week</p>
        </div>
        <div className="analytics-kpi">
          <small>Scheduled Report Exports</small>
          <strong>161</strong>
          <p>Last 30 days</p>
        </div>
        <div className="analytics-kpi">
          <small>On-Time Delivery</small>
          <strong>91%</strong>
          <p>Across all visible programs</p>
        </div>
        <div className="analytics-kpi">
          <small>Exception Closure SLA</small>
          <strong>88%</strong>
          <p>Within 24-hour target window</p>
        </div>
      </div>

      <div className="analytics-grid">
        <section className="card analytics-card">
          <div className="section-head">
            <h3>Shipment Success by Day</h3>
            <small className="analytics-note">Bar Graph</small>
          </div>
          <div className="bar-chart">
            {shipmentSeries.map((item) => (
              <div key={item.label} className="bar-col">
                <div className="bar-track">
                  <div className="bar-fill" style={{ height: `${item.success}%` }} />
                </div>
                <strong>{item.success}%</strong>
                <small>{item.label}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="card analytics-card">
          <div className="section-head">
            <h3>Scheduled Report Exports</h3>
            <small className="analytics-note">Bar Graph</small>
          </div>
          <div className="hbar-chart">
            {exportSeries.map((item) => (
              <div key={item.label} className="hbar-row">
                <span>{item.label}</span>
                <div className="hbar-track">
                  <div className="hbar-fill" style={{ width: `${Math.max(item.value, 8)}%` }} />
                </div>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="card analytics-card">
          <div className="section-head">
            <h3>Shipment Outcome Mix</h3>
            <small className="analytics-note">Pie Chart</small>
          </div>
          <div className="pie-wrap">
            <div
              className="pie-chart"
              style={{
                background: `conic-gradient(#2f7bbf 0 ${successRate}%, #d85858 ${successRate}% 100%)`,
              }}
            >
              <div className="pie-hole">
                <strong>{successRate}%</strong>
                <small>Success</small>
              </div>
            </div>
            <div className="pie-legend">
              <div>
                <span className="dot dot-success" /> Success: {successRate}%
              </div>
              <div>
                <span className="dot dot-fail" /> Failed/Delayed: {failedRate}%
              </div>
            </div>
          </div>
        </section>

        <section className="card analytics-card">
          <div className="section-head">
            <h3>Site Utilization Snapshot</h3>
            <small className="analytics-note">Bar Graph</small>
          </div>
          <div className="hbar-chart">
            {utilizationSeries.map((item) => (
              <div key={item.label} className="hbar-row">
                <span>{item.label}</span>
                <div className="hbar-track">
                  <div className="hbar-fill alt" style={{ width: `${item.value}%` }} />
                </div>
                <strong>{item.value}%</strong>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default AnalyticsPage;
