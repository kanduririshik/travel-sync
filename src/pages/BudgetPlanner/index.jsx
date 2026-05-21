import BudgetForm from "../../components/BudgetForm";
import { useTrips } from "../../context/TripContext";
import { toast } from "react-toastify";
import "./index.css";

const budgetLabels = {
  hotel: "Hotel",
  food: "Food",
  activities: "Activities",
  transport: "Transport"
};

function BudgetPlanner() {
  const { budgetPlan, calculateBudget, addBudgetPlan } = useTrips();

  function handleCalculate(formValues) {
    calculateBudget(formValues);
  }

  function handleSavePlan() {
    if (!budgetPlan) {
      return;
    }

    addBudgetPlan({
      type: "Budget Plan",
      title: `${budgetPlan.destination} Budget Plan`,
      destination: budgetPlan.destination,
      budget: budgetPlan.totalBudget,
      days: budgetPlan.days,
      dailyBudget: budgetPlan.dailyBudget,
      breakdown: budgetPlan.breakdown,
      image:
        "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80"
    });

    toast.success("Your budget plan has been saved!");
  }

  return (
    <div className="page-wrapper page-budget">
      <section className="section glass-container">
        <div className="page-heading">
          <p className="eyebrow dark">Budget Trip Planner</p>
          <h1>Plan expenses before you travel</h1>
          <p>Enter a destination, total budget, and number of days to get a simple split.</p>
        </div>

        <div className="planner-layout">
          <div className="form-card">
            <BudgetForm onCalculate={handleCalculate} />
          </div>

          <div className="budget-results">
            {!budgetPlan && (
              <p className="empty-state">
                Your budget breakdown will appear here after calculation.
              </p>
            )}

            {budgetPlan && (
              <>
                <div className="result-header">
                  <div>
                    <p className="eyebrow dark">Suggested Plan</p>
                    <h2>{budgetPlan.destination}</h2>
                  </div>
                  <span className="total-budget">INR {budgetPlan.totalBudget}</span>
                </div>

                <div className="breakdown-grid">
                  {Object.entries(budgetPlan.breakdown).map(function renderBudget(item) {
                    const [name, amount] = item;
                    return (
                      <article className="breakdown-card" key={name}>
                        <p>{budgetLabels[name]}</p>
                        <h3>INR {Math.round(amount)}</h3>
                      </article>
                    );
                  })}
                </div>

                <div className="daily-card">
                  <span>Daily Budget</span>
                  <strong>INR {Math.round(budgetPlan.dailyBudget)} per day</strong>
                </div>

                <button className="btn btn-primary" onClick={handleSavePlan}>
                  Save This Plan
                </button>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default BudgetPlanner;

