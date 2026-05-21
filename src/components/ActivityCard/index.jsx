import { useTrips } from "../../context/TripContext";
import { toast } from "react-toastify";
import "./index.css";

function ActivityCard({ activity, onViewDetails }) {
  const { addActivity } = useTrips();

  function handleSaveActivity(e) {
    e.stopPropagation();
    addActivity({
      type: "Activity",
      title: activity.name,
      destination: activity.destination,
      budget: activity.cost,
      description: activity.description,
      image: activity.image,
      category: activity.category,
      duration: activity.duration
    });
    toast.success("Activity added to your saved plans!");
  }

  return (
    <article className="card activity-card" onClick={() => onViewDetails(activity)} style={{ cursor: "pointer" }}>
      <img src={activity.image} alt={activity.name} className="activity-card-image" />
      <div className="activity-card-body">
        <div className="activity-card-content">
          <div className="card-topline">
            <span className="budget-chip">{activity.category}</span>
            <span className="rating">{activity.duration}</span>
          </div>
          <h3>{activity.name}</h3>
          <p className="muted">{activity.destination}</p>
          <p className="activity-description">{activity.description}</p>
          <p className="cost">Approx cost: INR {activity.cost}</p>
        </div>
        <div className="card-actions" style={{ marginTop: "16px", display: "flex", gap: "10px" }}>
          <button className="btn btn-outline" style={{ flex: 1, minHeight: "38px", padding: "8px 12px", fontSize: "0.95rem" }} onClick={(e) => { e.stopPropagation(); onViewDetails(activity); }}>
            View Details
          </button>
          <button className="btn btn-primary" style={{ flex: 1, minHeight: "38px", padding: "8px 12px", fontSize: "0.95rem" }} onClick={handleSaveActivity}>
            Save to Plans
          </button>
        </div>
      </div>
    </article>
  );
}

export default ActivityCard;

