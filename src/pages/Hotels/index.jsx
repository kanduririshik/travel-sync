import { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import HotelCard from "../../components/HotelCard";
import SearchBar from "../../components/SearchBar";
import { fetchHotels } from "../../services/api";
import "./index.css";

function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [budgetFilter, setBudgetFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(function loadHotels() {
    async function getHotels() {
      try {
        setLoading(true);
        const data = await fetchHotels();
        console.log("Debug hotels fetched:", data.length);
        setHotels(data);
        setError("");
      } catch (apiError) {
        console.error("Hotels API error:", apiError);
        setError("Unable to load hotels. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    getHotels();
  }, []);

  const filteredHotels = hotels.filter(function filterHotel(hotel) {
    const text = searchText.toLowerCase();
    const matchesSearch =
      hotel.name.toLowerCase().includes(text) ||
      hotel.destination.toLowerCase().includes(text);
    const matchesBudget =
      budgetFilter === "all" || hotel.budgetLevel === budgetFilter;
    return matchesSearch && matchesBudget;
  });

  return (
    <div className="page-wrapper page-hotels">
      <section className="section glass-container">
        <div className="page-heading">
          <p className="eyebrow dark">Hotel Finder</p>
          <h1>Compare stays for your route</h1>
          <p>Use search and budget filters to find simple dummy hotel options.</p>
        </div>

        <div className="toolbar">
          <SearchBar
            searchText={searchText}
            onSearchChange={setSearchText}
            placeholder="Search by hotel or destination"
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
            <p>Loading hotels...</p>
          </div>
        )}

        {!loading && error && <p className="error-box">{error}</p>}

        {!loading && !error && filteredHotels.length === 0 && (
          <p className="empty-state">No hotels match your filters.</p>
        )}

        {!loading && !error && filteredHotels.length > 0 && (
          <div className="card-grid">
            {filteredHotels.map(function renderHotel(hotel) {
              return <HotelCard key={hotel.id} hotel={hotel} />;
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default Hotels;
