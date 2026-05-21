import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ClipLoader from "react-spinners/ClipLoader";
import { useAuth } from "../../context/AuthContext";
import { useTrips } from "../../context/TripContext";
import { fetchPlaceById } from "../../services/api";
import { toast } from "react-toastify";
import "./index.css";

function PlaceDetails() {
  const id = useParams().id;
  const { isAuthenticated } = useAuth();
  const { addTrip } = useTrips();
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(
    function loadPlaceDetails() {
      async function getPlace() {
        try {
          setLoading(true);
          const data = await fetchPlaceById(id);
          console.log("Debug selected place:", data.name);
          setPlace(data);
          setError("");
        } catch (apiError) {
          console.error("Place details API error:", apiError);
          setError("Place details could not be loaded.");
        } finally {
          setLoading(false);
        }
      }

      getPlace();
    },
    [id]
  );

  function handleSave() {
    addTrip({
      type: "Destination",
      title: place.name,
      destination: place.city,
      budget: place.estimatedCost,
      placeId: place.id,
      image: place.image
    });
    toast.success("Trip added to saved trips!");
  }

  return (
    <div className="page-wrapper page-placedetails">
      <section className="section glass-container">
        {loading && (
          <div className="loader">
            <ClipLoader color="#0f9f8f" size={44} />
            <p>Loading place details...</p>
          </div>
        )}

        {!loading && error && (
          <div className="empty-state">
            <p>{error}</p>
            <Link className="btn btn-primary" to="/explore">
              Back to Explore
            </Link>
          </div>
        )}

        {!loading && !error && place && (
          <article className="details-layout">
            <img src={place.image} alt={place.name} className="details-image" />
            <div className="details-content">
              <p className="eyebrow dark">{place.category}</p>
              <h1>{place.name}</h1>
              <p className="muted">
                {place.city}, {place.country}
              </p>
              <p>{place.description}</p>
              <div className="details-facts">
                <span>Rating {place.rating}</span>
                <span>Best time: {place.bestTime}</span>
                <span>Estimated cost: INR {place.estimatedCost}</span>
              </div>

              <h2>Highlights</h2>
              <ul className="highlight-list">
                {place.highlights.map(function renderHighlight(highlight) {
                  return <li key={highlight}>{highlight}</li>;
                })}
              </ul>

              <div className="card-actions" style={{ marginTop: "24px" }}>
                <button className="btn btn-primary" onClick={handleSave}>
                  Save Destination
                </button>
                <Link className="btn btn-outline" to="/budget-planner">
                  Plan Budget
                </Link>
              </div>
            </div>
          </article>
        )}
      </section>
    </div>
  );
}

export default PlaceDetails;
