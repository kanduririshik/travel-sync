import { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import ActivityCard from "../../components/ActivityCard";
import SearchBar from "../../components/SearchBar";
import ActivityDetailsModal from "../../components/ActivityDetailsModal";
import { fetchActivities } from "../../services/api";
import "./index.css";

function Activities() {
  const [activities, setActivities] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedActivity, setSelectedActivity] = useState(null);

  useEffect(function loadActivities() {
    async function getActivities() {
      try {
        setLoading(true);
        const data = await fetchActivities();
        console.log("Debug activities fetched:", data.length);
        setActivities(data);
        setError("");
      } catch (apiError) {
        console.error("Activities API error:", apiError);
        setError("Unable to load activities. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    getActivities();
  }, []);

  const categories = ["all", ...new Set(activities.map((activity) => activity.category))];

  const filteredActivities = activities.filter(function filterActivity(activity) {
    const text = searchText.toLowerCase();
    const matchesSearch =
      activity.name.toLowerCase().includes(text) ||
      activity.destination.toLowerCase().includes(text) ||
      activity.category.toLowerCase().includes(text);
    const matchesCategory =
      categoryFilter === "all" || activity.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page-wrapper page-activities">
      <section className="section glass-container">
        <div className="page-heading">
          <p className="eyebrow dark">Activities</p>
          <h1>Choose experiences for the trip</h1>
          <p>Find food walks, adventure activities, cultural tours, and water sports.</p>
        </div>

        <div className="toolbar">
          <SearchBar
            searchText={searchText}
            onSearchChange={setSearchText}
            placeholder="Search by activity, destination, or category"
          />
          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
          >
            {categories.map(function renderCategory(category) {
              return (
                <option key={category} value={category}>
                  {category === "all" ? "All Categories" : category}
                </option>
              );
            })}
          </select>
        </div>

        {loading && (
          <div className="loader">
            <ClipLoader color="#0f9f8f" size={44} />
            <p>Loading activities...</p>
          </div>
        )}

        {!loading && error && <p className="error-box">{error}</p>}

        {!loading && !error && filteredActivities.length === 0 && (
          <p className="empty-state">No activities found.</p>
        )}

        {!loading && !error && filteredActivities.length > 0 && (
          <div className="card-grid">
            {filteredActivities.map(function renderActivity(activity) {
              return (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  onViewDetails={setSelectedActivity}
                />
              );
            })}
          </div>
        )}
      </section>
      {selectedActivity && (
        <ActivityDetailsModal
          activity={selectedActivity}
          onClose={() => setSelectedActivity(null)}
        />
      )}
    </div>
  );
}

export default Activities;
