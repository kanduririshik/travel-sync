import { Link } from "react-router-dom";
import "./index.css";

function Home() {
  return (
    <div className="page-wrapper page-home">
      <div className="hero">
        <div className="hero-content">
          <p className="eyebrow">Seamless travel planning</p>
          <h1>TravelSync</h1>
          <p>
            Discover curated destinations, premium stays, and turnkey itineraries
            designed for modern explorers.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/explore">
              Discover Destinations
            </Link>
            <Link className="btn btn-light" to="/saved-trips">
              Save Your Trip
            </Link>
          </div>
        </div>
      </div>

      <div className="section quote-banner">
        <div className="quote-card glass-container">
          <p className="quote-text">
            “TravelSync — Explore the world smarter, cheaper, and unforgettable one
            journey at a time.”
          </p>
          <p className="subtitle">Plan • Explore • Save • Experience</p>
        </div>
      </div>

      <div className="section section-overlap">
        <div className="feature-grid">
          <article className="feature-panel">
            <h2>Curated Destinations</h2>
            <p>
              Browse handpicked hotspots, hidden gems, and seasonal escapes with
              tailored recommendations.
            </p>
          </article>
          <article className="feature-panel">
            <h2>Premium Stays</h2>
            <p>
              Compare boutique hotels, resorts, and city retreats for every travel
              style and budget.
            </p>
          </article>
          <article className="feature-panel">
            <h2>Smart Planning</h2>
            <p>
              Organize your itinerary, keep spending on track, and save trip
              details for every adventure.
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}

export default Home;
