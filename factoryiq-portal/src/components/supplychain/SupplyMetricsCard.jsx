function SupplyMetricsCard({ metrics }) {
  return (
    <div className="card">
      <h3>Supply & Materials</h3>
      <div>Late POs: {metrics.latePos}</div>
      <div>Critical Shortages: {metrics.criticalShortages}</div>
      <div>In-Transit Shipments: {metrics.inTransitShipments}</div>
      <div>Supplier Risk Alerts: {metrics.supplierRiskAlerts}</div>
    </div>
  );
}

export default SupplyMetricsCard;
