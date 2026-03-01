import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/authSlice";

function Navbar() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const roleLabel = user?.role === "admin" ? "Admin" : "Customer";

  return (
    <header className="navbar">
      <strong className="navbar-title">Nexgile FactoryIQ Manufacturing Excellence Portal</strong>
      <div className="navbar-user">
        <span className={`role-badge ${user?.role === "admin" ? "admin" : "customer"}`}>{roleLabel}</span>
        <span className="navbar-username">{user?.name}</span>
        <button className="secondary" onClick={() => dispatch(logout())}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
