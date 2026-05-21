import { useTrips } from "../../context/TripContext";
import { toast } from "react-toastify";
import "./index.css";

function HotelCard({ hotel }) {
  const { addHotel } = useTrips();

  function handleSaveHotel() {
    addHotel({
      type: "Hotel",
      title: hotel.name,
      destination: hotel.destination,
      budget: hotel.pricePerNight,
      image: hotel.image,
      facilities: hotel.facilities,
      rating: hotel.rating,
      budgetLevel: hotel.budgetLevel
    });
    toast.success("Your hotel has been saved successfully!");
  }

  return (
    <article className="card hotel-card">
      <img src={hotel.image} alt={hotel.name} className="hotel-card-image" />
      <div className="hotel-card-body">
        <div className="hotel-card-content">
          <div className="card-topline">
            <span className={`budget-chip budget-${hotel.budgetLevel}`}>
              {hotel.budgetLevel}
            </span>
            <span className="rating">Rating {hotel.rating}</span>
          </div>
          <h3>{hotel.name}</h3>
          <p className="muted hotel-destination">{hotel.destination}</p>
          <p className="hotel-cost">INR {hotel.pricePerNight} per night</p>
          <ul className="tag-list hotel-tag-list">
            {hotel.facilities.map(function renderFacility(facility) {
              return <li key={facility}>{facility}</li>;
            })}
          </ul>
        </div>
        <button
          className="btn hotel-save-btn"
          onClick={handleSaveHotel}
        >
          Save Hotel
        </button>
      </div>
    </article>
  );
}

export default HotelCard;

