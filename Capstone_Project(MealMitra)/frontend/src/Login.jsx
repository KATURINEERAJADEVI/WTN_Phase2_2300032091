
import { useState } from "react";

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState("Customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (role !== "Customer") {
      setMessage("Currently, only Customer accounts are connected.");
      return;
    }

    setLoading(true);
    setMessage("Please wait...");

    try {
      const url = isRegister
        ? "http://localhost:8081/api/auth/register"
        : "http://localhost:8081/api/auth/login";

      const data = isRegister
        ? { name, email, password, phone }
        : { email, password };

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Something went wrong.");
        return;
      }

      setMessage(result.message);

      if (!isRegister) {
        localStorage.setItem("mealmitra_token", result.token);

        if (onLogin) {
          onLogin(result);
        }
      }

      if (isRegister) {
        setIsRegister(false);
        setPassword("");
      }

    } catch (error) {
      setMessage("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="login" style={{
      background: "#fff7ed",
      padding: "50px 20px",
      textAlign: "center"
    }}>
      <h2>Welcome to MealMitra ❤️</h2>
      <p>Login to enjoy delicious food and smart food sharing.</p>

      <form onSubmit={handleSubmit} style={{
        background: "white",
        maxWidth: "400px",
        margin: "25px auto",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 3px 12px rgba(0,0,0,0.08)"
      }}>
        <h3>{isRegister ? "Create Account" : "Customer Login"}</h3>

        <label>Select your role</label>
        <select value={role}
          onChange={e => setRole(e.target.value)}
          style={{ display: "block", width: "100%", padding: "12px", margin: "10px 0 18px" }}>
          <option>Customer</option>
          <option>Restaurant</option>
          <option>Admin</option>
          <option>Volunteer</option>
        </select>

        {isRegister && (
          <>
            <input
              placeholder="Enter your name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              style={fieldStyle}
            />

            <input
              placeholder="Enter your phone number"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              required
              style={fieldStyle}
            />
          </>
        )}

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={fieldStyle}
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={fieldStyle}
        />

        <button type="submit" disabled={loading} style={{
          width: "100%",
          padding: "12px",
          background: "#e85d04",
          color: "white",
          border: "none",
          borderRadius: "7px",
          cursor: "pointer"
        }}>
          {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
        </button>

        <p>{message}</p>

        <p>
          {isRegister ? "Already have an account?" : "New to MealMitra?"}
          <button type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setMessage("");
            }}
            style={{
              border: "none",
              background: "none",
              color: "#e85d04",
              cursor: "pointer",
              fontWeight: "bold"
            }}>
            {isRegister ? " Login" : " Register"}
          </button>
        </p>
      </form>
    </section>
  );
}

const fieldStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  boxSizing: "border-box"
};

export default Login;
