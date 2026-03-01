import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const navItems = [
  { label: "Dashboard", to: "/dashboard", key: "dashboard" },
  { label: "Program", to: "/program", key: "program" },
  { label: "Production", to: "/production", key: "production" },
  { label: "Quality", to: "/quality", key: "quality" },
  { label: "Supply Chain", to: "/supply-chain", key: "supplychain" },
  { label: "Service", to: "/service", key: "service" },
  { label: "Collaboration", to: "/collaboration", key: "collaboration" },
  { label: "Operations", to: "/operations", key: "operations" },
  { label: "Analytics & Reporting", to: "/analytics", key: "analytics" },
];

function Sidebar() {
  const permissions = useSelector((state) => state.auth.user?.permissions || []);

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>FactoryIQ Portal</h2>
        <small>Manufacturing Excellence</small>
      </div>
      <nav>
        {navItems
          .filter((item) => permissions.includes(item.key))
          .map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? "active" : "")}>
              {item.label}
            </NavLink>
          ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
