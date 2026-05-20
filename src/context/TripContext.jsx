import { createContext, useContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useAuth } from "./AuthContext";

const TripContext = createContext();

export function TripProvider({ children }) {
  const { user } = useAuth();
  const userEmail = user?.email || "";

  const [savedTrips, setSavedTrips] = useState([]);
  const [savedHotels, setSavedHotels] = useState([]);
  const [savedActivities, setSavedActivities] = useState([]);
  const [savedBudgetPlans, setSavedBudgetPlans] = useState([]);

  const [budgetPlan, setBudgetPlan] = useState(null);

  useEffect(() => {
    if (!userEmail) {
      setSavedTrips([]);
      setSavedHotels([]);
      setSavedActivities([]);
      setSavedBudgetPlans([]);
      return;
    }

    try {
      const trips = JSON.parse(localStorage.getItem(`savedTrips_${userEmail}`)) || [];
      const hotels = JSON.parse(localStorage.getItem(`savedHotels_${userEmail}`)) || [];
      const activities = JSON.parse(localStorage.getItem(`savedActivities_${userEmail}`)) || [];
      const plans = JSON.parse(localStorage.getItem(`budgetPlans_${userEmail}`)) || [];

      setSavedTrips(trips);
      setSavedHotels(hotels);
      setSavedActivities(activities);
      setSavedBudgetPlans(plans);
    } catch (error) {
      console.error("Error loading user data from localStorage:", error);
    }
  }, [userEmail]);

  function addTrip(trip) {
    if (!userEmail) return;
    const newTrip = { ...trip, id: uuidv4(), savedAt: new Date().toISOString() };
    const updated = [newTrip, ...savedTrips];
    setSavedTrips(updated);
    localStorage.setItem(`savedTrips_${userEmail}`, JSON.stringify(updated));
  }

  function removeTrip(id) {
    if (!userEmail) return;
    const updated = savedTrips.filter((item) => item.id !== id);
    setSavedTrips(updated);
    localStorage.setItem(`savedTrips_${userEmail}`, JSON.stringify(updated));
  }

  function addHotel(hotel) {
    if (!userEmail) return;
    const newHotel = { ...hotel, id: uuidv4(), savedAt: new Date().toISOString() };
    const updated = [newHotel, ...savedHotels];
    setSavedHotels(updated);
    localStorage.setItem(`savedHotels_${userEmail}`, JSON.stringify(updated));
  }

  function removeHotel(id) {
    if (!userEmail) return;
    const updated = savedHotels.filter((item) => item.id !== id);
    setSavedHotels(updated);
    localStorage.setItem(`savedHotels_${userEmail}`, JSON.stringify(updated));
  }

  function addActivity(activity) {
    if (!userEmail) return;
    const newActivity = { ...activity, id: uuidv4(), savedAt: new Date().toISOString() };
    const updated = [newActivity, ...savedActivities];
    setSavedActivities(updated);
    localStorage.setItem(`savedActivities_${userEmail}`, JSON.stringify(updated));
  }

  function removeActivity(id) {
    if (!userEmail) return;
    const updated = savedActivities.filter((item) => item.id !== id);
    setSavedActivities(updated);
    localStorage.setItem(`savedActivities_${userEmail}`, JSON.stringify(updated));
  }

  function addBudgetPlan(plan) {
    if (!userEmail) return;
    const newPlan = { ...plan, id: uuidv4(), savedAt: new Date().toISOString() };
    const updated = [newPlan, ...savedBudgetPlans];
    setSavedBudgetPlans(updated);
    localStorage.setItem(`budgetPlans_${userEmail}`, JSON.stringify(updated));
  }

  function removeBudgetPlan(id) {
    if (!userEmail) return;
    const updated = savedBudgetPlans.filter((item) => item.id !== id);
    setSavedBudgetPlans(updated);
    localStorage.setItem(`budgetPlans_${userEmail}`, JSON.stringify(updated));
  }

  function calculateBudget(formValues) {
    const totalBudget = Number(formValues.totalBudget);
    const days = Number(formValues.days);

    const plan = {
      destination: formValues.destination,
      totalBudget: totalBudget,
      days: days,
      dailyBudget: totalBudget / days,
      breakdown: {
        hotel: totalBudget * 0.4,
        food: totalBudget * 0.25,
        activities: totalBudget * 0.2,
        transport: totalBudget * 0.15
      }
    };

    setBudgetPlan(plan);
    return plan;
  }

  return (
    <TripContext.Provider
      value={{
        savedTrips,
        savedHotels,
        savedActivities,
        savedBudgetPlans,
        budgetPlan,
        addTrip,
        removeTrip,
        addHotel,
        removeHotel,
        addActivity,
        removeActivity,
        addBudgetPlan,
        removeBudgetPlan,
        calculateBudget
      }}
    >
      {children}
    </TripContext.Provider>
  );
}

export function useTrips() {
  return useContext(TripContext);
}

