import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";
import "./index.css";

function Signup() {
  const { signup, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!fullName || !email || !password || !confirmPassword) {
      toast.error("Please fill in all fields");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    // Password validation
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const result = signup(fullName, email, password);

    if (result.success) {
      toast.success("Account Created Successfully");
      navigate("/login");
    } else {
      toast.error(result.message || "Signup failed");
    }
  }

  if (isAuthenticated) {
    return (
      <div className="page-wrapper page-signup">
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
    <div className="page-wrapper page-signup">
      <section className="section centered-section signup-section glass-container">
        <div className="form-card signup-form-card">
          <p className="eyebrow dark signup-eyebrow">Join TravelSync</p>
          <h1 className="signup-title">Create an Account</h1>
          <p className="muted signup-subtitle">
            Sign up to save personal travel plans and stays
          </p>

          <form className="signup-form" onSubmit={handleSubmit}>
            <label className="signup-form-label">
              Full Name
              <input
                className="signup-form-input"
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Enter your full name"
              />
            </label>

            <label className="signup-form-label">
              Email Address
              <input
                className="signup-form-input"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
              />
            </label>

            <label className="signup-form-label">
              Password
              <input
                className="signup-form-input"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Minimum 6 characters"
              />
            </label>

            <label className="signup-form-label">
              Confirm Password
              <input
                className="signup-form-input"
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Confirm your password"
              />
            </label>

            <button className="btn btn-primary signup-submit-btn" type="submit">
              Sign Up
            </button>
          </form>

          <div className="signup-footer">
            Already have an account? <Link to="/login">Login here</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Signup;
