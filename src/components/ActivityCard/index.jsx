import { useTrips } from "../../context/TripContext";
import { toast } from "react-toastify";
import "./index.css";

function ActivityCard({ activity }) {
  const { addActivity } = useTrips();

  function handleSaveActivity() {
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
    toast.success("Activity saved successfully!");
  }

  return (
    <article className="card activity-card">
      <img src={activity.image} alt={activity.name} className="card-image" />
      <div className="card-body" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <div>
          <div className="card-topline">
            <span className="budget-chip">{activity.category}</span>
            <span className="rating">{activity.duration}</span>
          </div>
          <h3>{activity.name}</h3>
          <p className="muted">{activity.destination}</p>
          <p>{activity.description}</p>
          <p className="cost">Approx cost: INR {activity.cost}</p>
        </div>
        <button className="btn btn-outline" style={{ marginTop: "16px" }} onClick={handleSaveActivity}>
          Save Activity
        </button>
      </div>
    </article>
  );
}

export default ActivityCard;

