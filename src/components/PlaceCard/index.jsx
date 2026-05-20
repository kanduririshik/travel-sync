import { Link } from "react-router-dom";
import "./index.css";

function PlaceCard({ place, onSave, showSave = true }) {
  return (
    <article className="card place-card">
      <img src={place.image} alt={place.name} className="card-image" />
      <div className="card-body">
        <div className="card-topline">
          <span className={`budget-chip budget-${place.budget}`}>{place.budget}</span>
          <span className="rating">Rating {place.rating}</span>
        </div>
        <h3>{place.name}</h3>
        <p className="muted">
          {place.city}, {place.country}
        </p>
        <p>{place.shortDescription}</p>
        <p className="cost">Estimated trip cost: INR {place.estimatedCost}</p>
        <div className="card-actions">
          <Link className="btn btn-primary" to={`/places/${place.id}`}>
            View Details
          </Link>
          {showSave && (
            <button className="btn btn-outline" onClick={() => onSave(place)}>
              Save
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default PlaceCard;
