import { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import PlaceCard from "../../components/PlaceCard";
import SearchBar from "../../components/SearchBar";
import { useAuth } from "../../context/AuthContext";
import { useTrips } from "../../context/TripContext";
import { fetchTouristPlaces } from "../../services/api";
import { toast } from "react-toastify";
import "./index.css";

function Explore() {
  const { isAuthenticated } = useAuth();
  const { addTrip } = useTrips();
  const [places, setPlaces] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [budgetFilter, setBudgetFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(function loadPlaces() {
    async function getPlaces() {
      try {
        setLoading(true);
        const data = await fetchTouristPlaces();
        console.log("Debug places fetched:", data.length);
        setPlaces(data);
        setError("");
      } catch (apiError) {
        console.error("Places API error:", apiError);
        setError("Unable to load tourist places. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    getPlaces();
  }, []);

  const filteredPlaces = places.filter(function filterPlace(place) {
    const text = searchText.toLowerCase();
    const matchesSearch =
      place.name.toLowerCase().includes(text) ||
      place.city.toLowerCase().includes(text) ||
      place.category.toLowerCase().includes(text);
    const matchesBudget = budgetFilter === "all" || place.budget === budgetFilter;
    return matchesSearch && matchesBudget;
  });

  function handleSave(place) {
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
    <div className="page-wrapper page-explore">
      <section className="section glass-container">
        <div className="page-heading">
          <p className="eyebrow dark">Explore Places</p>
          <h1>Find your next destination</h1>
          <p>Search tourist places and filter by estimated budget level.</p>
        </div>

        <div className="toolbar">
          <SearchBar
            searchText={searchText}
            onSearchChange={setSearchText}
            placeholder="Search by place, city, or category"
          />
          <select
            value={budgetFilter}
            onChange={(event) => setBudgetFilter(event.target.value)}
          >
            <option value="all">All Budgets</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {loading && (
          <div className="loader">
            <ClipLoader color="#0f9f8f" size={44} />
            <p>Loading tourist places...</p>
          </div>
        )}

        {!loading && error && <p className="error-box">{error}</p>}

        {!loading && !error && filteredPlaces.length === 0 && (
          <p className="empty-state">No results found for your search.</p>
        )}

        {!loading && !error && filteredPlaces.length > 0 && (
          <div className="card-grid">
            {filteredPlaces.map(function renderPlace(place) {
              return <PlaceCard key={place.id} place={place} onSave={handleSave} />;
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default Explore;
