import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";
import "./index.css";

function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Detect if redirect happened from a protected route
  useEffect(() => {
    if (location.state?.from) {
      toast.warn("Please login first");
    }
  }, [location.state]);

  function handleSubmit(event) {
    event.preventDefault();

    if (!email || !password) {
      toast.error("Please enter both email and password");
      return;
    }

    const result = login(email, password);

    if (result.success) {
      toast.success("Login Successful");
      if (result.user && result.user.name) {
        toast.success(`Welcome back, ${result.user.name}`);
      }
      // Automatically navigate user to Home page
      navigate("/");
    } else {
      toast.error("Invalid Email or Password");
    }
  }

  if (isAuthenticated) {
    return (
      <div className="page-wrapper page-login">
        <section className="section centered-section glass-container">
          <div className="form-card login-already-card">
            <h1 className="login-already-title">You are already logged in</h1>
            <p className="muted login-already-text">Start exploring destinations, stays, and budget planning.</p>
            <div className="login-already-actions">
              <Link className="btn btn-primary" to="/explore">
                Explore Destinations
              </Link>
              <Link className="btn btn-outline" to="/budget-planner">
                Go to Budget Planner
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-wrapper page-login">
      <section className="section centered-section login-section glass-container">
        <div className="form-card login-form-card" style={{ maxWidth: "480px", margin: "0 auto" }}>
          <p className="eyebrow dark login-eyebrow">Secure Navigation</p>
          <h1 className="login-title">Welcome Back</h1>
          <p className="muted login-subtitle">
            Log in with your credentials below to plan your trip
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-form-label">
              Email Address
              <input
                className="login-form-input"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
              />
            </label>

            <label className="login-form-label">
              Password
              <input
                className="login-form-input"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter password"
              />
            </label>

            <button className="btn btn-primary login-submit-btn" type="submit">
              Login
            </button>
          </form>

          <div style={{ marginTop: "24px", textAlign: "center", fontSize: "0.9rem", color: "var(--slate)" }}>
            Don't have an account? <Link to="/signup" style={{ color: "var(--green)", fontWeight: "700", textDecoration: "none" }}>Sign up here</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;

