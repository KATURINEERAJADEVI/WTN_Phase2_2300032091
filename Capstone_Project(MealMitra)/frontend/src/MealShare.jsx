
import { useState } from "react";

function MealShare() {
  const [donations, setDonations] = useState([
    {
      id: 1,
      restaurant: "Spice Garden",
      food: "Fresh Vegetable Rice",
      quantity: "10 meals",
      deadline: "Today, 6:00 PM",
      status: "Available",
      volunteer: "",
      beneficiaryGroup: "",
      mealsDistributed: "",
      evidence: "",
    },
    {
      id: 2,
      restaurant: "Green Kitchen",
      food: "Fresh Chapati and Curry",
      quantity: "8 meals",
      deadline: "Today, 7:00 PM",
      status: "Available",
      volunteer: "",
      beneficiaryGroup: "",
      mealsDistributed: "",
      evidence: "",
    },
  ]);

  const [restaurant, setRestaurant] = useState("");
  const [food, setFood] = useState("");
  const [quantity, setQuantity] = useState("");
  const [deadline, setDeadline] = useState("");
  const [message, setMessage] = useState("");

  const [proofForms, setProofForms] = useState({});

  function addDonation(e) {
    e.preventDefault();

    const newDonation = {
      id: Date.now(),
      restaurant: restaurant.trim(),
      food: food.trim(),
      quantity: quantity.trim(),
      deadline: deadline.trim(),
      status: "Available",
      volunteer: "",
      beneficiaryGroup: "",
      mealsDistributed: "",
      evidence: "",
    };

    setDonations((previous) => [...previous, newDonation]);
    setRestaurant("");
    setFood("");
    setQuantity("");
    setDeadline("");
    setMessage("Food donation listed successfully!");
  }

  function updateDonation(id, changes) {
    setDonations((previous) =>
      previous.map((donation) =>
        donation.id === id
          ? { ...donation, ...changes }
          : donation
      )
    );
  }

  function acceptDonation(id) {
    updateDonation(id, { status: "Accepted by Volunteer" });
  }

  function collectDonation(id) {
    updateDonation(id, { status: "Collected" });
  }

  function submitProof(e, id) {
    e.preventDefault();

    const proof = proofForms[id];

    if (
      !proof?.volunteer?.trim() ||
      !proof?.beneficiaryGroup ||
      !proof?.mealsDistributed ||
      !proof?.evidence?.trim()
    ) {
      return;
    }

    updateDonation(id, {
      volunteer: proof.volunteer,
      beneficiaryGroup: proof.beneficiaryGroup,
      mealsDistributed: proof.mealsDistributed,
      evidence: proof.evidence,
      status: "Pending Admin Verification",
    });
  }

  function approveDonation(id) {
    updateDonation(id, { status: "Verified Distributed" });
  }

  function updateProof(id, field, value) {
    setProofForms((previous) => ({
      ...previous,
      [id]: {
        ...previous[id],
        [field]: value,
      },
    }));
  }

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginTop: "6px",
    marginBottom: "12px",
    border: "1px solid #ccc",
    borderRadius: "7px",
    boxSizing: "border-box",
  };

  return (
    <section
      id="mealshare"
      style={{
        padding: "45px 20px",
        background: "#f0fdf4",
        textAlign: "center",
      }}
    >
      <p style={{ color: "#15803d", fontWeight: "bold" }}>
        SHARE FOOD, SPREAD KINDNESS ❤️
      </p>

      <h2>MealShare – Food Donation</h2>

      <p>
        MealShare connects restaurants with volunteers to distribute
        safe surplus food free of cost to homeless people, elderly
        people and underprivileged families.
      </p>

      <p>
        Volunteers collect and distribute meals. Admin verification
        is required before a donation receives its final status.
      </p>

      <div style={{
        background: "white",
        padding: "24px",
        borderRadius: "12px",
        maxWidth: "480px",
        margin: "25px auto",
        textAlign: "left",
      }}>
        <h3 style={{ textAlign: "center" }}>
          🍱 List a Food Donation
        </h3>

        <form onSubmit={addDonation}>
          <label>Restaurant Name</label>
          <input
            style={inputStyle}
            value={restaurant}
            onChange={(e) => setRestaurant(e.target.value)}
            placeholder="Enter restaurant name"
            required
          />

          <label>Food Item</label>
          <input
            style={inputStyle}
            value={food}
            onChange={(e) => setFood(e.target.value)}
            placeholder="Enter food name"
            required
          />

          <label>Quantity</label>
          <input
            style={inputStyle}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Example: 10 meals"
            required
          />

          <label>Collection Deadline</label>
          <input
            style={inputStyle}
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            placeholder="Example: Today, 8:00 PM"
            required
          />

          <label>
            <input type="checkbox" required />
            {" "}I confirm the food is safe, properly stored and untouched.
          </label>

          <button type="submit" style={{
            ...inputStyle,
            background: "#15803d",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
          }}>
            Add Donation
          </button>
        </form>

        {message && (
          <p style={{ color: "#15803d", textAlign: "center" }}>
            {message}
          </p>
        )}
      </div>

      <h3>Food Donations</h3>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "18px",
        maxWidth: "1050px",
        margin: "25px auto",
      }}>
        {donations.map((donation) => (
          <div key={donation.id} style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            textAlign: "left",
            boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
          }}>
            <h3>🍱 {donation.food}</h3>

            <p><strong>Restaurant:</strong> {donation.restaurant}</p>
            <p><strong>Quantity:</strong> {donation.quantity}</p>
            <p><strong>Collect before:</strong> {donation.deadline}</p>

            <p>
              <strong>Status:</strong>{" "}
              <span style={{ color: "#15803d", fontWeight: "bold" }}>
                {donation.status}
              </span>
            </p>

            {donation.status === "Available" && (
              <button
                onClick={() => acceptDonation(donation.id)}
                style={buttonStyle("#15803d")}
              >
                Accept for Distribution
              </button>
            )}

            {donation.status === "Accepted by Volunteer" && (
              <button
                onClick={() => collectDonation(donation.id)}
                style={buttonStyle("#2563eb")}
              >
                Mark as Collected
              </button>
            )}

            {donation.status === "Collected" && (
              <form onSubmit={(e) => submitProof(e, donation.id)}>
                <h4>Distribution Details</h4>

                <label>Volunteer Name</label>
                <input
                  style={inputStyle}
                  value={proofForms[donation.id]?.volunteer || ""}
                  onChange={(e) =>
                    updateProof(donation.id, "volunteer", e.target.value)
                  }
                  placeholder="Enter volunteer name"
                  required
                />

                <label>Beneficiary Group</label>
                <select
                  style={inputStyle}
                  value={proofForms[donation.id]?.beneficiaryGroup || ""}
                  onChange={(e) =>
                    updateProof(donation.id, "beneficiaryGroup", e.target.value)
                  }
                  required
                >
                  <option value="">Select beneficiary group</option>
                  <option value="Homeless people">Homeless people</option>
                  <option value="Elderly people">Elderly people</option>
                  <option value="Underprivileged families">Underprivileged families</option>
                  <option value="People in need">People in need</option>
                </select>

                <label>Number of Meals Distributed</label>
                <input
                  type="number"
                  min="1"
                  max={parseInt(donation.quantity, 10) || undefined}
                  style={inputStyle}
                  value={proofForms[donation.id]?.mealsDistributed || ""}
                  onChange={(e) =>
                    updateProof(donation.id, "mealsDistributed", e.target.value)
                  }
                  placeholder="Enter number of meals"
                  required
                />

                <label>Distribution Evidence / Notes</label>
                <textarea
                  style={{ ...inputStyle, minHeight: "75px" }}
                  value={proofForms[donation.id]?.evidence || ""}
                  onChange={(e) =>
                    updateProof(donation.id, "evidence", e.target.value)
                  }
                  placeholder="Describe the distribution and available evidence"
                  required
                />

                <button type="submit" style={buttonStyle("#2563eb")}>
                  Submit for Admin Verification
                </button>
              </form>
            )}

            {donation.status === "Pending Admin Verification" && (
              <div>
                <h4>Distribution Submission</h4>
                <p><strong>Volunteer:</strong> {donation.volunteer}</p>
                <p><strong>Beneficiaries:</strong> {donation.beneficiaryGroup}</p>
                <p><strong>Meals distributed:</strong> {donation.mealsDistributed}</p>
                <p><strong>Evidence / Notes:</strong> {donation.evidence}</p>

                <button
                  onClick={() => approveDonation(donation.id)}
                  style={buttonStyle("#15803d")}
                >
                  Admin: Approve Distribution
                </button>
              </div>
            )}

            {donation.status === "Verified Distributed" && (
              <p style={{ color: "#15803d", fontWeight: "bold" }}>
                ❤️ Distribution Verified
              </p>
            )}
          </div>
        ))}
      </div>

      <div style={{
        background: "#dcfce7",
        padding: "18px",
        borderRadius: "10px",
        maxWidth: "850px",
        margin: "25px auto",
      }}>
        <h3>❤️ Our Mission</h3>
        <p>
          Reduce food waste and provide free meals to homeless people,
          elderly people and families who need support.
        </p>
        <p>
          Only safe, properly stored and untouched surplus food
          should be donated.
        </p>
      </div>
    </section>
  );
}

function buttonStyle(background) {
  return {
    width: "100%",
    padding: "11px",
    background,
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
    marginTop: "10px",
  };
}

export default MealShare;
