import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { authApi } from "../api/authApi";

function Login() {
  const dispatch = useDispatch();
  const { users, isAuthenticated } = useSelector((state) => state.auth);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleLogin = async () => {
    setError("");
    if (!username.trim() || !password.trim()) {
      setError("Username and password are required.");
      return;
    }

    try {
      setLoading(true);
      await authApi.login(dispatch, users, username.trim(), password);
    } catch (e) {
      setError(e.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-glow glow-a" />
      <div className="auth-glow glow-b" />

      <div className="auth-frame">
        <div className="auth-form-card">
          <p className="auth-kicker">NEXGILE FACTORYIQ</p>
          <p className="auth-form-kicker">Account Access</p>
          <h2 className="auth-form-title">Sign in to continue</h2>
          <p className="auth-form-note">Use your portal credentials to enter the dashboard.</p>

          <label className="auth-label">
            Username
            <input
              className="auth-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </label>
          <label className="auth-label">
            Password
            <input
              className="auth-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </label>
          {error && <div className="login-error">{error}</div>}
          <button className="auth-submit" onClick={handleLogin} disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
