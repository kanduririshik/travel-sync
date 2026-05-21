import { useTrips } from "../../context/TripContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./index.css";

function ActivityDetailsModal({ activity, onClose }) {
  const { addActivity } = useTrips();
  const navigate = useNavigate();

  function handleSave() {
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

  function handlePlanBudget() {
    navigate("/budget-planner", {
      state: {
        destination: activity.destination,
        budget: activity.cost
      }
    });
  }

  return (
    <div className="modal-backdrop animate-fade" onClick={onClose}>
      <div className="modal-content glass-modal animate-zoom" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          &times;
        </button>
        <div className="modal-layout">
          <div className="modal-image-container">
            <img src={activity.image} alt={activity.name} className="modal-image" />
            <div className="modal-image-overlay">
              <span className="modal-badge">{activity.category}</span>
            </div>
          </div>
          <div className="modal-info">
            <div className="modal-header">
              <p className="eyebrow dark">{activity.destination}</p>
              <h2>{activity.name}</h2>
            </div>
            
            <div className="modal-description-section">
              <h3>Overview</h3>
              <p className="description-text">{activity.detailedDescription || activity.description}</p>
            </div>

            <div className="modal-meta-grid">
              <div className="meta-item">
                <span className="meta-label">Duration</span>
                <span className="meta-value">{activity.duration}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Difficulty</span>
                <span className="meta-value diff-level">{activity.difficulty || "Easy"}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Best Time</span>
                <span className="meta-value">{activity.bestTime || "All Year"}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Cost</span>
                <span className="meta-value cost-value">INR {activity.cost}</span>
              </div>
            </div>

            {activity.safetyInfo && (
              <div className="modal-safety-section">
                <h3>Safety Information</h3>
                <p className="safety-text">{activity.safetyInfo}</p>
              </div>
            )}

            {activity.includedFeatures && activity.includedFeatures.length > 0 && (
              <div className="modal-included-section">
                <h3>What's Included</h3>
                <ul className="modal-included-list">
                  {activity.includedFeatures.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            {activity.highlights && activity.highlights.length > 0 && (
              <div className="modal-highlights-section" style={{ marginBottom: "16px" }}>
                <h3>Highlights</h3>
                <div className="modal-highlights-tags">
                  {activity.highlights.map((highlight, index) => (
                    <span key={index} className="highlight-tag">{highlight}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="modal-actions-fixed">
          <button className="btn btn-primary modal-save-btn" onClick={handleSave}>
            Save to Plans
          </button>
          <button className="btn btn-outline modal-budget-btn" onClick={handlePlanBudget}>
            Plan Budget
          </button>
          <button className="btn btn-light modal-cancel-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ActivityDetailsModal;
