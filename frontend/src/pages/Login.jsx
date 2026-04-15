import { useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightToBracket, faUserPlus, faVialCircleCheck } from "@fortawesome/free-solid-svg-icons";

const Login = () => {
  const { login, isAuthenticated } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Logistics",
    base: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (isAuthenticated) return <Navigate to="/" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const payload = mode === "login" ? { email: form.email, password: form.password } : form;
      const { data } = await api.post(endpoint, payload);
      login(data.token, data.user);
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="auth-page">
      <form className="card auth-card" onSubmit={submit}>
        <div className="auth-header">
          <h2>
            <FontAwesomeIcon icon={mode === "login" ? faRightToBracket : faUserPlus} className="fa-icon" />
            {mode === "login" ? "Login" : "Register"}
          </h2>
          <p className="muted">Access the secure military logistics dashboard.</p>
        </div>
        {error && <p className="error">{error}</p>}
        {mode === "register" && (
          <input placeholder="Full Name" value={form.name} onChange={(e) => setField("name", e.target.value)} required />
        )}
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setField("email", e.target.value)} required />
        <input type="password" placeholder="Password" value={form.password} onChange={(e) => setField("password", e.target.value)} required />
        {mode === "register" && (
          <>
            <select value={form.role} onChange={(e) => setField("role", e.target.value)} required>
              <option value="Admin">Admin</option>
              <option value="Commander">Base Commander</option>
              <option value="Logistics">Logistics Officer</option>
            </select>
            <input placeholder="Base Name" value={form.base} onChange={(e) => setField("base", e.target.value)} required />
          </>
        )}
        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
        </button>
        <p>
          {mode === "login" ? "Need an account?" : "Already registered?"}{" "}
          <button type="button" className="link-button" onClick={() => setMode(mode === "login" ? "register" : "login")}>
            {mode === "login" ? "Register" : "Login"}
          </button>
        </p>
        {mode === "login" && (
          <details className="test-credentials">
            <summary>
              <span>
                <FontAwesomeIcon icon={faVialCircleCheck} className="fa-icon" />
                Test Credentials
              </span>
              <span className="expand-hint">Click to expand</span>
            </summary>
            <div className="test-credentials-body">
              <div className="cred-row">
                <strong>Admin</strong>
                <span>admin@mil.local</span>
                <code>Admin@123</code>
              </div>
              <div className="cred-row">
                <strong>Commander</strong>
                <span>commander@mil.local</span>
                <code>Commander@123</code>
              </div>
              <div className="cred-row">
                <strong>Logistics</strong>
                <span>logistics@mil.local</span>
                <code>Logistics@123</code>
              </div>
            </div>
          </details>
        )}
      </form>
    </div>
  );
};

export default Login;
