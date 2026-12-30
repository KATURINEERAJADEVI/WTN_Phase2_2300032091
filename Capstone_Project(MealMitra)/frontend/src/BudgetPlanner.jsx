
import { useState } from "react";

function BudgetPlanner() {
  const [budget, setBudget] = useState("");

  const foods = [
    { name: "Veg Fried Rice", price: 120 },
    { name: "Paneer Biryani", price: 180 },
    { name: "Veg Burger", price: 100 },
    { name: "Pizza", price: 220 },
    { name: "Masala Dosa", price: 80 },
    { name: "Chicken Biryani", price: 200 },
    { name: "French Fries", price: 79 },
    { name: "Brownie", price: 90 },
    { name: "Ice Cream", price: 70 },
  ];

  const amount = Number(budget);

  const affordableFoods = foods.filter(
    (food) => budget !== "" && amount > 0 && food.price <= amount
  );

  const combinations = [
    {
      name: "Light Meal",
      items: ["Masala Dosa", "Ice Cream"],
      total: 150,
    },
    {
      name: "Budget Combo",
      items: ["Veg Burger", "French Fries"],
      total: 179,
    },
    {
      name: "Rice Meal",
      items: ["Veg Fried Rice", "Brownie"],
      total: 210,
    },
    {
      name: "Biryani Combo",
      items: ["Paneer Biryani", "Ice Cream"],
      total: 250,
    },
    {
      name: "Pizza Combo",
      items: ["Pizza", "Ice Cream"],
      total: 290,
    },
  ];

  const affordableCombos = combinations.filter(
    (combo) => budget !== "" && amount > 0 && combo.total <= amount
  );

  return (
    <section
      id="budget-planner"
      style={{
        padding: "40px 20px",
        textAlign: "center",
        background: "#fff7ed",
      }}
    >
      <h2>Smart Budget Planner</h2>

      <p>
        Enter your budget to discover affordable food options and meal
        combinations.
      </p>

      <input
        type="number"
        min="1"
        placeholder="Enter your budget in ₹"
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
        style={{
          padding: "12px",
          width: "230px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      {budget !== "" && amount > 0 && (
        <div style={{ marginTop: "25px" }}>
          <h3>Food Options Within ₹{amount}</h3>

          {affordableFoods.length > 0 ? (
            affordableFoods.map((food) => (
              <p key={food.name}>
                {food.name} — ₹{food.price}
              </p>
            ))
          ) : (
            <p>No individual food options within this budget.</p>
          )}

          <hr />

          <h3>Recommended Meal Combinations</h3>

          {affordableCombos.length > 0 ? (
            affordableCombos.map((combo) => (
              <div
                key={combo.name}
                style={{
                  background: "white",
                  padding: "15px",
                  margin: "12px auto",
                  borderRadius: "10px",
                  maxWidth: "350px",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                }}
              >
                <h4>{combo.name}</h4>
                <p>{combo.items.join(" + ")}</p>
                <p><strong>Total: ₹{combo.total}</strong></p>
                <p style={{ color: "green" }}>
                  You save ₹{amount - combo.total} from your budget.
                </p>
              </div>
            ))
          ) : (
            <p>No recommended combinations within this budget.</p>
          )}
        </div>
      )}

      {budget !== "" && amount <= 0 && (
        <p style={{ color: "red" }}>Please enter a valid budget above ₹0.</p>
      )}
    </section>
  );
}

export default BudgetPlanner;
