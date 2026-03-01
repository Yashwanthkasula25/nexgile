import { Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import RoleGuard from "./components/layout/RoleGuard";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProgramPage from "./pages/ProgramPage";
import ProductionPage from "./pages/ProductionPage";
import QualityPage from "./pages/QualityPage";
import SupplyChainPage from "./pages/SupplyChainPage";
import ServicePage from "./pages/ServicePage";
import CollaborationPage from "./pages/CollaborationPage";
import OperationsPage from "./pages/OperationsPage";
import AnalyticsPage from "./pages/AnalyticsPage";

function ProtectedLayout() {
  return (
    <div className="portal-shell">
      <Sidebar />
      <div className="main-area">
        <Navbar />
        <main className="content">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route
              path="/program"
              element={
                <RoleGuard module="program">
                  <ProgramPage />
                </RoleGuard>
              }
            />
            <Route
              path="/production"
              element={
                <RoleGuard module="production">
                  <ProductionPage />
                </RoleGuard>
              }
            />
            <Route
              path="/quality"
              element={
                <RoleGuard module="quality">
                  <QualityPage />
                </RoleGuard>
              }
            />
            <Route
              path="/supply-chain"
              element={
                <RoleGuard module="supplychain">
                  <SupplyChainPage />
                </RoleGuard>
              }
            />
            <Route
              path="/service"
              element={
                <RoleGuard module="service">
                  <ServicePage />
                </RoleGuard>
              }
            />
            <Route
              path="/collaboration"
              element={
                <RoleGuard module="collaboration">
                  <CollaborationPage />
                </RoleGuard>
              }
            />
            <Route
              path="/operations"
              element={
                <RoleGuard module="operations">
                  <OperationsPage />
                </RoleGuard>
              }
            />
            <Route
              path="/analytics"
              element={
                <RoleGuard module="analytics">
                  <AnalyticsPage />
                </RoleGuard>
              }
            />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/*"
        element={isAuthenticated ? <ProtectedLayout /> : <Navigate to="/login" replace />}
      />
    </Routes>
  );
}

export default App;
