import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

function RoleGuard({ children, module }) {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (module && !user?.permissions?.includes(module)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default RoleGuard;
