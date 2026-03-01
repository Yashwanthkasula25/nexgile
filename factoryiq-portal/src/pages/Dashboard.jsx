import { useSelector } from "react-redux";
import ModuleCard from "../components/dashboard/ModuleCard";

function Dashboard() {
  const user = useSelector((state) => state.auth.user);
  const permissions = user?.permissions || [];
  const role = user?.role;
  const isAdmin = role === "admin";

  const customerCards = [
    {
      key: "program",
      title: "Program / Project Tracking",
      items: ["Portfolio health", "Milestones and delays", "ECO/design review visibility"],
    },
    {
      key: "quality",
      title: "Quality & Compliance",
      items: ["NCR/CAPA status", "SPC and trend summaries", "Audit-ready evidence bundles"],
    },
    {
      key: "supplychain",
      title: "Supply Chain Visibility",
      items: ["PO and shipment status", "Inventory availability", "Supplier performance signals"],
    },
    {
      key: "service",
      title: "After-Sales Service",
      items: ["RMA intake status", "Warranty claims view", "Spare-part order tracking"],
    },
    {
      key: "collaboration",
      title: "Collaboration & Documents",
      items: ["Project communication threads", "Document versioning/approvals", "Searchable knowledge base"],
    },
    {
      key: "operations",
      title: "Operations Workspace",
      items: ["Live auditable event history", "Global search with saved views", "Notifications and bulk exports"],
    },
  ];

  const adminCards = [
    ...customerCards,
    {
      key: "production",
      title: "Production Visibility",
      items: ["Line assignment", "WIP and throughput", "Cross-site constraints and bottlenecks"],
    },
    {
      key: "analytics",
      title: "Analytics & Reporting",
      items: ["Executive KPI rollups", "Scheduled report exports", "Cross-program risk trends"],
    },
    {
      key: null,
      title: "Integrations & Data Sources",
      items: ["ERP/MES/PLM sync health", "Data freshness checks", "Connector exception queue"],
    },
    {
      key: null,
      title: "Notifications & Actions",
      items: ["Delay and quality alerts", "Audit and expiry tasks", "Escalation workflow actions"],
    },
  ];

  const visibleCards = (isAdmin ? adminCards : customerCards).filter(
    (card) => card.key === null || permissions.includes(card.key)
  );
  const kpis = [
    {
      label: isAdmin ? "Global OEE" : "Visible Modules",
      value: isAdmin ? "84.2%" : String(visibleCards.length),
      sub: isAdmin ? "+1.4% this week" : "Permitted modules",
    },
    {
      label: isAdmin ? "Active Orders" : "Role Scope",
      value: isAdmin ? "156" : "Restricted",
      sub: isAdmin ? "Across 3 facilities" : "Customer-segregated access",
    },
    {
      label: isAdmin ? "Yield" : "Notifications",
      value: isAdmin ? "99.1%" : "Medium",
      sub: isAdmin ? "Target met" : "Event-triggered alerts",
    },
    {
      label: isAdmin ? "Critical Alerts" : "Portal Status",
      value: isAdmin ? "2" : "Operational",
      sub: isAdmin ? "Requires attention" : "Live and healthy",
    },
  ];
  const recentActivity = [
    { id: 1, title: "Order #ORD-101 standard QA passed", sub: "System automated check completed successfully.", ago: "1 hour ago" },
    { id: 2, title: "Shipment SHP-7830 customs milestone updated", sub: "ETA shifted by +6h and customers were notified.", ago: "2 hours ago" },
    { id: 3, title: "ECO-48 released to controlled build", sub: "Revision sync propagated to program and quality artifacts.", ago: "4 hours ago" },
  ];
  const alertQueue = [
    { id: 1, title: "Line 4 Offline", sub: "Maintenance required on injection molding line.", severity: "high" },
    { id: 2, title: "QC Hold", sub: "Incoming lot on hold pending dimensional verification.", severity: "medium" },
  ];

  return (
    <div className="dashboard-page">
      <h2>{isAdmin ? "Admin Dashboard" : "Customer Dashboard"}</h2>
      <p className="dashboard-subtitle">
        {isAdmin ? "Global operations and metrics." : "Customer-scoped visibility and collaboration."}
      </p>
      <div className="kpi-strip">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="kpi-card">
            <small>{kpi.label}</small>
            <strong>{kpi.value}</strong>
            <p>{kpi.sub}</p>
          </div>
        ))}
      </div>
      <div className="card spotlight-card">
        {isAdmin ? (
          <>
            <strong>Operations Control View</strong>
            <p>
              Admin can monitor cross-functional operations across program, production, quality, supply chain,
              service, collaboration, analytics, and integration health.
            </p>
          </>
        ) : (
          <>
            <strong>Restricted Customer View</strong>
            <p>Customer access is limited to permitted programs/projects/sites and approved artifacts only.</p>
          </>
        )}
      </div>
      <div className="dashboard-lower">
        <section className="card feed-card">
          <div className="feed-head">Recent Activity</div>
          {recentActivity.map((item) => (
            <div key={item.id} className="feed-item">
              <div className="feed-dot" />
              <div>
                <strong>{item.title}</strong>
                <p>{item.sub}</p>
                <small>{item.ago}</small>
              </div>
            </div>
          ))}
        </section>
        <section className="card alerts-card">
          <div className="feed-head">Alerts Queue</div>
          {alertQueue.map((item) => (
            <div key={item.id} className={`alert-item ${item.severity}`}>
              <strong>{item.title}</strong>
              <p>{item.sub}</p>
            </div>
          ))}
        </section>
      </div>
      <div className="dashboard-grid">
        {visibleCards.map((card, idx) => (
          <ModuleCard key={`${card.title}-${card.key ?? "meta"}`} title={card.title} items={card.items} index={idx} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
