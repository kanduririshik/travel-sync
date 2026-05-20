import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";
import "./index.css";

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    toast.success("Logged Out Successfully");
    navigate("/");
  }

  const firstName = user?.name ? user.name.split(" ")[0] : "";

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        <span className="brand-mark">TS</span>
        <span>TravelSync</span>
      </Link>

      {isAuthenticated && (
        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/explore">Explore</NavLink>
          <NavLink to="/hotels">Hotels</NavLink>
          <NavLink to="/activities">Activities</NavLink>
          <NavLink to="/budget-planner">Budget Planner</NavLink>
          <NavLink to="/saved-trips">Saved Trips</NavLink>
        </nav>
      )}

      <div className="auth-actions">
        {isAuthenticated ? (
          <>
            <span className="user-pill" style={{ fontWeight: "600", fontSize: "0.95rem" }}>
              Hello, {firstName}
            </span>
            <button className="btn btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="btn btn-outline" to="/login">
              Login
            </Link>
            <Link className="btn btn-primary" to="/signup">
              Signup
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;

