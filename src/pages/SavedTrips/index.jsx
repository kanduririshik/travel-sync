import { Link } from "react-router-dom";
import { useTrips } from "../../context/TripContext";
import "./index.css";

function SavedTrips() {
  const {
    savedTrips,
    savedHotels,
    savedActivities,
    savedBudgetPlans,
    removeTrip,
    removeHotel,
    removeActivity,
    removeBudgetPlan
  } = useTrips();

  const totalSavedCount =
    savedTrips.length +
    savedHotels.length +
    savedActivities.length +
    savedBudgetPlans.length;

  return (
    <div className="page-wrapper page-saved">
      <section className="section glass-container">
        <div className="page-heading">
          <p className="eyebrow dark">Saved Itineraries</p>
          <h1>Your Personal Travel Ideas</h1>
          <p>All saved destinations, stays, activities, and budget plans are stored securely in your account.</p>
        </div>

        {totalSavedCount === 0 && (
          <div className="empty-state">
            <p>No trips or plans saved yet.</p>
            <Link className="btn btn-primary" to="/explore">
              Explore Places
            </Link>
          </div>
        )}

        {savedTrips.length > 0 && (
          <div style={{ marginBottom: "40px" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "16px", color: "var(--deep)" }}>Saved Destinations</h2>
            <div className="saved-list">
              {savedTrips.map(function renderTrip(trip) {
                return (
                  <article className="saved-trip" key={trip.id}>
                    {trip.image && <img src={trip.image} alt={trip.title} />}
                    <div>
                      <span className="budget-chip">{trip.type}</span>
                      <h3>{trip.title}</h3>
                      <p className="muted">{trip.destination}</p>
                      <p>Estimated Budget: INR {trip.budget}</p>
                      <div className="card-actions" style={{ marginTop: "16px" }}>
                        {trip.placeId && (
                          <Link className="btn btn-outline" to={`/places/${trip.placeId}`}>
                            View Place
                          </Link>
                        )}
                        <button
                          className="btn btn-danger"
                          onClick={() => removeTrip(trip.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {savedHotels.length > 0 && (
          <div style={{ marginBottom: "40px" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "16px", color: "var(--deep)" }}>Saved Stays</h2>
            <div className="saved-list">
              {savedHotels.map(function renderHotel(hotel) {
                return (
                  <article className="saved-trip" key={hotel.id}>
                    {hotel.image && <img src={hotel.image} alt={hotel.title} />}
                    <div>
                      <span className="budget-chip">{hotel.type}</span>
                      <h3>{hotel.title}</h3>
                      <p className="muted">{hotel.destination}</p>
                      <p>Cost: INR {hotel.budget} per night</p>
                      {hotel.rating && <p>Rating: {hotel.rating}</p>}
                      <div className="card-actions" style={{ marginTop: "16px" }}>
                        <button
                          className="btn btn-danger"
                          onClick={() => removeHotel(hotel.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {savedActivities.length > 0 && (
          <div style={{ marginBottom: "40px" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "16px", color: "var(--deep)" }}>Saved Activities</h2>
            <div className="saved-list">
              {savedActivities.map(function renderActivity(activity) {
                return (
                  <article className="saved-trip" key={activity.id}>
                    {activity.image && <img src={activity.image} alt={activity.title} />}
                    <div>
                      <span className="budget-chip">{activity.type}</span>
                      <h3>{activity.title}</h3>
                      <p className="muted">{activity.destination}</p>
                      <p>Approx Cost: INR {activity.budget}</p>
                      {activity.duration && <p>Duration: {activity.duration}</p>}
                      <div className="card-actions" style={{ marginTop: "16px" }}>
                        <button
                          className="btn btn-danger"
                          onClick={() => removeActivity(activity.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {savedBudgetPlans.length > 0 && (
          <div style={{ marginBottom: "40px" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "16px", color: "var(--deep)" }}>Saved Budget Plans</h2>
            <div className="saved-list">
              {savedBudgetPlans.map(function renderPlan(plan) {
                return (
                  <article className="saved-trip" key={plan.id}>
                    {plan.image && <img src={plan.image} alt={plan.title} />}
                    <div>
                      <span className="budget-chip">{plan.type}</span>
                      <h3>{plan.title}</h3>
                      <p className="muted">{plan.destination}</p>
                      <p>Total Budget: INR {plan.budget} for {plan.days} days</p>
                      {plan.dailyBudget && <p>Daily Budget: INR {Math.round(plan.dailyBudget)}</p>}
                      <div className="card-actions" style={{ marginTop: "16px" }}>
                        <button
                          className="btn btn-danger"
                          onClick={() => removeBudgetPlan(plan.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default SavedTrips;

