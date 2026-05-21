import { useState } from "react";
import { useLocation } from "react-router-dom";
import "./index.css";

function BudgetForm({ onCalculate }) {
  const location = useLocation();
  const stateValues = location.state || {};
  const [destination, setDestination] = useState(stateValues.destination || "");
  const [totalBudget, setTotalBudget] = useState(stateValues.budget || "");
  const [days, setDays] = useState("");
  const [formError, setFormError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!destination || Number(totalBudget) <= 0 || Number(days) <= 0) {
      setFormError("Please enter a destination, valid budget, and valid number of days.");
      return;
    }

    console.log("Debug budget form:", { destination, totalBudget, days });
    setFormError("");
    onCalculate({
      destination: destination,
      totalBudget: totalBudget,
      days: days
    });
  }

  return (
    <form className="budget-form" onSubmit={handleSubmit}>
      <label>
        Destination
        <input
          className={destination ? "input-filled" : ""}
          type="text"
          value={destination}
          onChange={(event) => setDestination(event.target.value)}
          placeholder="Example: Goa"
        />
      </label>

      <label>
        Total Budget
        <input
          className={Number(totalBudget) > 0 ? "input-filled" : ""}
          type="number"
          value={totalBudget}
          onChange={(event) => setTotalBudget(event.target.value)}
          placeholder="Example: 20000"
        />
      </label>

      <label>
        Number of Days
        <input
          className={Number(days) > 0 ? "input-filled" : ""}
          type="number"
          value={days}
          onChange={(event) => setDays(event.target.value)}
          placeholder="Example: 4"
        />
      </label>

      {formError && <p className="form-error">{formError}</p>}

      <button className="btn btn-primary" type="submit">
        Calculate Budget
      </button>
    </form>
  );
}

export default BudgetForm;
