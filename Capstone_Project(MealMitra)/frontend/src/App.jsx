
import { useState, useEffect } from "react";
import "./App.css";
import BudgetPlanner from "./BudgetPlanner";
import MealShare from "./MealShare";
import Login from "./Login";
import ReviewSection from "./ReviewSection";

const restaurantDetails = [
  {
    name: "Spice Garden",
    cuisine: "South Indian • Biryani",
    rating: "4.5",
    time: "25-30 min",
    price: "₹200 for two",
    category: "Indian",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700",
    offer: "20% OFF",
  },
  {
    name: "Pizza Palace",
    cuisine: "Pizza • Italian",
    rating: "4.3",
    time: "30-35 min",
    price: "₹350 for two",
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700",
    offer: "Buy 1 Get 1",
  },
  {
    name: "Burger House",
    cuisine: "Burgers • Fast Food",
    rating: "4.4",
    time: "20-25 min",
    price: "₹250 for two",
    category: "Fast Food",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
    offer: "30% OFF",
  },
  {
    name: "Sweet Treats",
    cuisine: "Desserts • Cakes",
    rating: "4.6",
    time: "20-30 min",
    price: "₹180 for two",
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700",
    offer: "Free Delivery",
  },
];

const categories = ["All", "Indian", "Pizza", "Fast Food", "Desserts"];

function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const [loggedInCustomer, setLoggedInCustomer] = useState(null);

  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [menuLoading, setMenuLoading] = useState(false);
  const [menuError, setMenuError] = useState("");

  // CHECKOUT AND PAYMENT STATES
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderMessage, setOrderMessage] = useState("");
  const [orderMessageError, setOrderMessageError] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  // MY ORDERS STATES
  const [myOrders, setMyOrders] = useState([]);
  const [showMyOrders, setShowMyOrders] = useState(false);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [orderError, setOrderError] = useState("");
  // DELIVERY TRACKING STATES
  const [deliveriesByOrder, setDeliveriesByOrder] = useState({});
  const [deliveryChecked, setDeliveryChecked] = useState({});
  const [deliveryErrors, setDeliveryErrors] = useState({});

  // GET JWT TOKEN FOR AUTHENTICATED API REQUESTS
  function getAuthHeaders() {
    const token = localStorage.getItem("mealmitra_token");

    return token
      ? { Authorization: `Bearer ${token}` }
      : {};
  }

  // LOAD RESTAURANTS AFTER LOGIN
  useEffect(() => {
    const token = localStorage.getItem("mealmitra_token");

    if (!token) {
      setRestaurants([]);
      setLoading(false);
      setError("Please log in to view restaurants.");
      return;
    }

    setLoading(true);
    setError("");

    fetch("http://localhost:8082/api/restaurants", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch restaurants");
        }
        return response.json();
      })
      .then((data) => {
        const updatedRestaurants = data.map((restaurant) => {
          const details = restaurantDetails.find(
            (item) => item.name === restaurant.name
          );

          return {
            ...details,
            ...restaurant,
            cuisine: details?.cuisine || "Restaurant",
            rating: details?.rating || "New",
            time: details?.time || "30-35 min",
            price: details?.price || "Price not available",
            category: details?.category || "Indian",
            image: details?.image || "",
            offer: details?.offer || "Special Offer",
          };
        });

        setRestaurants(updatedRestaurants);
      })
      .catch((error) => {
        setError("Unable to load restaurants. Please check the backend.");
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [loggedInCustomer]);

  // SEARCH AND CATEGORY FILTER
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch =
      restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || restaurant.category === category;

    return matchesSearch && matchesCategory;
  });

  // LOAD RESTAURANT MENU WITH JWT
  function viewMenu(restaurant) {
    setSelectedRestaurant(restaurant);
    setMenuItems([]);
    setMenuError("");
    setMenuLoading(true);

    fetch(
      `http://localhost:8083/api/menu/restaurant/${restaurant.id}`,
      {
        headers: getAuthHeaders(),
      }
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch menu");
        }
        return response.json();
      })
      .then((data) => {
        setMenuItems(data);
      })
      .catch((error) => {
        setMenuError("Unable to load menu. Please check Menu Service.");
        console.error(error);
      })
      .finally(() => {
        setMenuLoading(false);
      });
  }

  // ADD FOOD TO CART
  function addToCart(item) {
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (cartItem) => cartItem.id === item.id
      );

      if (existingItem) {
        return previousCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [
        ...previousCart,
        {
          ...item,
          quantity: 1,
          restaurantName: selectedRestaurant.name,
        },
      ];
    });

    setOrderMessage("");
    setShowCart(true);
  }

  // INCREASE FOOD QUANTITY
  function increaseQuantity(itemId) {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === itemId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  // DECREASE FOOD QUANTITY
  function decreaseQuantity(itemId) {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  // REMOVE FOOD COMPLETELY
  function removeFromCart(itemId) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== itemId)
    );
  }

  // CART TOTALS
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  // PLACE CUSTOMER ORDER WITH JWT
  
  
async function placeOrder() {
  if (!loggedInCustomer) {
    setOrderMessage("Please log in before placing an order.");
    setOrderMessageError(true);
    return;
  }

  if (cart.length === 0) {
    setOrderMessage("Your cart is empty.");
    setOrderMessageError(true);
    return;
  }

  if (!deliveryAddress.trim()) {
    setOrderMessage("Please enter your complete delivery address.");
    setOrderMessageError(true);
    return;
  }

  setPlacingOrder(true);
  setOrderMessage("");
  setOrderMessageError(false);

  const orderData = {
    customerId: loggedInCustomer.id,
    customerName: loggedInCustomer.name,
    customerEmail: loggedInCustomer.email,
    items: JSON.stringify(
      cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        quantity: item.quantity,
        restaurantName: item.restaurantName,
      }))
    ),
    totalAmount: cartTotal,
    deliveryAddress: deliveryAddress.trim(),
    paymentMethod: paymentMethod,
    paymentStatus: "PENDING",
  };

  try {
    // FIRST: CREATE ORDER
    const orderResponse = await fetch(
      "http://localhost:8084/api/orders",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify(orderData),
      }
    );

    if (!orderResponse.ok) {
      throw new Error("Unable to place order.");
    }

    const orderResult = await orderResponse.json();

    let finalOrder = orderResult;

    // SECOND: RECORD DEMO PAYMENT
    if (paymentMethod === "Demo Online Payment") {
      const paymentResponse = await fetch(
        "http://localhost:8085/api/payments",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...getAuthHeaders(),
          },
          body: JSON.stringify({
            orderId: orderResult.id,
            customerEmail: loggedInCustomer.email,
            amount: cartTotal,
            paymentMethod: "Demo Online Payment",
          }),
        }
      );

      if (!paymentResponse.ok) {
        throw new Error(
          `Order #${orderResult.id} placed, but payment recording failed.`
        );
      }

      // THIRD: UPDATE ORDER PAYMENT STATUS
      const statusResponse = await fetch(
        `http://localhost:8084/api/orders/${orderResult.id}/payment-status?status=SUCCESS`,
        {
          method: "PUT",
          headers: {
            ...getAuthHeaders(),
          },
        }
      );

      if (!statusResponse.ok) {
        throw new Error(
          `Payment recorded, but order payment status update failed for order #${orderResult.id}.`
        );
      }

      finalOrder = await statusResponse.json();
    }

    setPlacedOrder(finalOrder);

    setOrderMessage(
      paymentMethod === "Demo Online Payment"
        ? "Order placed and demo payment completed successfully!"
        : "Order placed successfully! Pay on delivery."
    );

    setOrderMessageError(false);
    setCart([]);
    setDeliveryAddress("");
    setShowCart(false);
    setShowMyOrders(false);

  } catch (error) {
    setOrderMessage(error.message);
    setOrderMessageError(true);
  } finally {
    setPlacingOrder(false);
  }
}


  // FETCH CUSTOMER ORDER HISTORY WITH JWT
  async function fetchMyOrders() {
    if (!loggedInCustomer) {
      setOrderError("Please log in first.");
      return;
    }

    setOrdersLoading(true);
    setOrderError("");
    setShowMyOrders(true);

    try {
      const response = await fetch(
        `http://localhost:8084/api/orders/customer/${loggedInCustomer.id}`,
        {
          headers: getAuthHeaders(),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to fetch your orders.");
      }

      const data = await response.json();
      setMyOrders(data);
    } catch (error) {
      setOrderError(error.message);
    } finally {
      setOrdersLoading(false);
    }
  }

  // FETCH DELIVERY DETAILS FOR A CUSTOMER ORDER
  async function fetchDeliveryForOrder(orderId) {
    setDeliveryErrors((previous) => ({
      ...previous,
      [orderId]: "",
    }));

    try {
      const response = await fetch(
        `http://localhost:8087/api/deliveries/order/${orderId}`
      );

      if (!response.ok) {
        throw new Error("Unable to fetch delivery details.");
      }

      const data = await response.json();

      setDeliveriesByOrder((previous) => ({
        ...previous,
        [orderId]: data.length > 0 ? data[0] : null,
      }));

      setDeliveryChecked((previous) => ({
        ...previous,
        [orderId]: true,
      }));
    } catch (error) {
      setDeliveryErrors((previous) => ({
        ...previous,
        [orderId]: error.message,
      }));
    }
  }

  return (
    <div className="app">
      <header className="navbar">
        <a className="logo" href="#home">
          <span className="logo-icon">🍽️</span>
          Meal<span>Mitra</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#restaurants">Restaurants</a>
          <a href="#budget">Budget Planner</a>
          <a href="#mealshare">MealShare</a>
          <a href="#login">Login</a>
          <a href="#about">About</a>
        </nav>

        <button
          className="cart-button"
          onClick={() => setShowCart(!showCart)}
        >
          🛒 Cart <span>{cartCount}</span>
        </button>
      </header>

      {/* SHOPPING CART AND CHECKOUT */}
      {showCart && (
        <section
          style={{
            margin: "25px auto",
            padding: "25px",
            maxWidth: "1100px",
            background: "#fff8f2",
            borderRadius: "12px",
          }}
        >
          <h2>🛒 Your Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty. Please add some food items!</p>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "15px",
                    background: "white",
                    padding: "18px",
                    marginTop: "15px",
                    borderRadius: "10px",
                    border: "1px solid #eee",
                  }}
                >
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.restaurantName}</p>
                    <p>Price: ₹{item.price} per item</p>
                    <strong>
                      Subtotal: ₹
                      {(Number(item.price) * item.quantity).toFixed(2)}
                    </strong>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      style={{ padding: "8px 14px", cursor: "pointer" }}
                    >
                      −
                    </button>

                    <strong>{item.quantity}</strong>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      style={{ padding: "8px 14px", cursor: "pointer" }}
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        padding: "9px 14px",
                        background: "#dc3545",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <div style={{ marginTop: "25px" }}>
                <h2>Total: ₹{cartTotal.toFixed(2)}</h2>
                <p>Total items: {cartCount}</p>

                {/* DELIVERY ADDRESS */}
                <div style={{ marginTop: "20px" }}>
                  <h3>📍 Delivery Address</h3>

                  <textarea
                    value={deliveryAddress}
                    onChange={(event) =>
                      setDeliveryAddress(event.target.value)
                    }
                    placeholder="Enter your complete delivery address"
                    rows="3"
                    style={{
                      width: "100%",
                      padding: "12px",
                      marginTop: "8px",
                      borderRadius: "8px",
                      border: "1px solid #ccc",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                {/* PAYMENT METHOD */}
                <div style={{ marginTop: "20px" }}>
                  <h3>💳 Payment Method</h3>

                  <select
                    value={paymentMethod}
                    onChange={(event) =>
                      setPaymentMethod(event.target.value)
                    }
                    style={{
                      padding: "12px",
                      width: "100%",
                      borderRadius: "8px",
                      border: "1px solid #ccc",
                    }}
                  >
                    <option value="Cash on Delivery">
                      Cash on Delivery
                    </option>
                    <option value="Demo Online Payment">
                      Demo Online Payment (Simulation)
                    </option>
                  </select>

                  <p style={{ fontSize: "13px", color: "#666" }}>
                    Demo online payment is a simulation. No real money is
                    charged.
                  </p>
                </div>

                {orderMessage && (
                  <p
                    style={{
                      color: orderMessageError ? "#dc3545" : "#166534",
                      fontWeight: "bold",
                    }}
                  >
                    {orderMessage}
                  </p>
                )}

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px",
                    marginTop: "15px",
                  }}
                >
                  <button
                    className="add-button"
                    onClick={placeOrder}
                    disabled={placingOrder}
                  >
                    {placingOrder ? "Placing Order..." : "Place Order"}
                  </button>

                  <button
                    onClick={() => setCart([])}
                    style={{
                      padding: "11px 18px",
                      background: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    Clear Cart
                  </button>

                  <button
                    className="add-button"
                    onClick={() => setShowCart(false)}
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </>
          )}
        </section>
      )}

      <main>
        {/* HOME SECTION */}
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">GOOD FOOD, GOOD MOOD ❤️</p>

            <h1>
              Delicious food,
              <br />
              delivered <span>to you.</span>
            </h1>

            <p className="hero-description">
              Discover the best restaurants around you and enjoy your
              favourite meals at your doorstep.
            </p>

            <div className="search-box">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search restaurants or food..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              <button
                onClick={() =>
                  document
                    .getElementById("restaurants")
                    .scrollIntoView({ behavior: "smooth" })
                }
              >
                Search
              </button>
            </div>

            <div className="hero-features">
              <span>🚀 Fast Delivery</span>
              <span>🍴 Fresh Food</span>
              <span>⭐ Best Restaurants</span>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
              alt="Delicious food served on a table"
            />

            <div className="floating-card">
              <span>⭐ 4.8/5</span>
              <small>Happy food lovers</small>
            </div>
          </div>
        </section>

        {/* RESTAURANTS SECTION */}
        <section className="restaurants-section" id="restaurants">
          <div className="section-heading">
            <div>
              <p className="eyebrow">EXPLORE OUR MENU</p>
              <h2>Popular Restaurants</h2>
              <p>Find something delicious for every craving.</p>
            </div>
          </div>

          <div className="categories">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "category active" : "category"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {loading && <p>Loading restaurants...</p>}
          {error && <p className="no-results">{error}</p>}

          <div className="restaurant-grid">
            {filteredRestaurants.map((restaurant) => (
              <article className="restaurant-card" key={restaurant.id}>
                <div className="restaurant-image">
                  <img src={restaurant.image} alt={restaurant.name} />
                  <span className="offer">{restaurant.offer}</span>
                </div>

                <div className="restaurant-details">
                  <div className="restaurant-title">
                    <h3>{restaurant.name}</h3>
                    <span className="rating">★ {restaurant.rating}</span>
                  </div>

                  <p className="cuisine">{restaurant.cuisine}</p>

                  <div className="restaurant-info">
                    <span>🕒 {restaurant.time}</span>
                    <span>{restaurant.price}</span>
                  </div>

                  <button
                    className="add-button"
                    onClick={() => viewMenu(restaurant)}
                  >
                    View Menu
                  </button>
                </div>
              </article>
            ))}
          </div>

          {!loading && !error && filteredRestaurants.length === 0 && (
            <p className="no-results">
              No restaurants found. Try another search.
            </p>
          )}

          {/* FOOD MENU SECTION */}
          {selectedRestaurant && (
            <section
              id="food-menu"
              style={{
                marginTop: "35px",
                padding: "25px",
                background: "#fff8f2",
                borderRadius: "12px",
              }}
            >
              <h2>{selectedRestaurant.name} - Food Menu</h2>
              <p>Select your favourite food and add it to your cart.</p>

              {menuLoading && <p>Loading food items...</p>}
              {menuError && <p className="no-results">{menuError}</p>}

              {!menuLoading && !menuError && menuItems.length === 0 && (
                <p>No food items available for this restaurant.</p>
              )}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "18px",
                  marginTop: "20px",
                }}
              >
                {menuItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      background: "white",
                      padding: "18px",
                      borderRadius: "10px",
                      border: "1px solid #eee",
                    }}
                  >
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <p>
                      <strong>Category:</strong> {item.category}
                    </p>
                    <h3>₹{item.price}</h3>

                    <button
                      className="add-button"
                      onClick={() => addToCart(item)}
                    >
                      + Add to Cart
                    </button>
                  </div>
                ))}
              </div>

              {/* RESTAURANT REVIEWS AND RATINGS */}
              <ReviewSection
                restaurantId={selectedRestaurant.id}
                customerId={loggedInCustomer?.id}
                customerName={loggedInCustomer?.name || "Customer"}
                token={localStorage.getItem("mealmitra_token")}
              />
            </section>
          )}
        </section>

        {/* SMART BUDGET PLANNER */}
        <div id="budget">
          <BudgetPlanner />
        </div>

        {/* MEALSHARE FOOD DONATION */}
        <MealShare />

        {/* LOGIN SECTION */}
        <div id="login">
          <Login onLogin={setLoggedInCustomer} />
        </div>

        {/* CUSTOMER LOGIN DETAILS */}
        {loggedInCustomer && (
          <div
            style={{
              textAlign: "center",
              padding: "15px",
              margin: "15px auto",
              maxWidth: "500px",
              background: "#f0fdf4",
              color: "#166534",
              borderRadius: "10px",
            }}
          >
            <h3>Welcome, {loggedInCustomer.name}! ❤️</h3>
            <p>Email: {loggedInCustomer.email}</p>
            <p>Customer ID: {loggedInCustomer.id}</p>

            <button
              className="add-button"
              onClick={fetchMyOrders}
              style={{ marginTop: "10px" }}
            >
              📦 My Orders
            </button>
          </div>
        )}

        {/* ORDER CONFIRMATION */}
        {placedOrder && (
          <section
            style={{
              maxWidth: "700px",
              margin: "20px auto",
              padding: "25px",
              background: "#f0fdf4",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            <h2>✅ Order Placed Successfully!</h2>
            <h3>Order ID: {placedOrder.id}</h3>
            <p>Payment Method: {placedOrder.paymentMethod}</p>
            <p>Payment Status: {placedOrder.paymentStatus}</p>
            <p>Order Status: {placedOrder.status}</p>
            <p>Your order has been saved successfully.</p>
          </section>
        )}

        {/* MY ORDERS */}
        {showMyOrders && (
          <section
            style={{
              maxWidth: "1000px",
              margin: "25px auto",
              padding: "25px",
              background: "#fff8f2",
              borderRadius: "12px",
            }}
          >
            <h2>📦 My Orders</h2>

            <button
              className="add-button"
              onClick={fetchMyOrders}
              disabled={ordersLoading}
            >
              Refresh Orders
            </button>

            {ordersLoading && <p>Loading your orders...</p>}

            {orderError && (
              <p style={{ color: "#dc3545" }}>{orderError}</p>
            )}

            {!ordersLoading && myOrders.length === 0 && !orderError && (
              <p>You have not placed any orders yet.</p>
            )}

            {myOrders.map((order) => (
              <div
                key={order.id}
                style={{
                  background: "white",
                  padding: "18px",
                  marginTop: "15px",
                  borderRadius: "10px",
                  border: "1px solid #eee",
                }}
              >
                <h3>Order #{order.id}</h3>

                <p>
                  <strong>Amount:</strong> ₹
                  {Number(order.totalAmount).toFixed(2)}
                </p>

                <p>
                  <strong>Order Status:</strong> {order.status}
                </p>

                <p>
                  <strong>Payment Method:</strong> {order.paymentMethod}
                </p>

                <p>
                  <strong>Payment Status:</strong> {order.paymentStatus}
                </p>

                <p>
                  <strong>Delivery Address:</strong> {order.deliveryAddress}
                </p>

                <p>
                  <strong>Ordered At:</strong>{" "}
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleString()
                    : "Not available"}
                </p>

                <strong>Items:</strong>

                <ul>
                  {(() => {
                    try {
                      return JSON.parse(order.items).map((item, index) => (
                        <li key={index}>
                          {item.name} × {item.quantity} — ₹
                          {(item.price * item.quantity).toFixed(2)}
                        </li>
                      ));
                    } catch {
                      return <li>{order.items}</li>;
                    }
                  })()}
                </ul>

                {/* DELIVERY TRACKING */}
                <div
                  style={{
                    marginTop: "18px",
                    padding: "15px",
                    background: "#f8fafc",
                    borderRadius: "10px",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <h4>🚚 Delivery Tracking</h4>

                  <button
                    className="add-button"
                    onClick={() => fetchDeliveryForOrder(order.id)}
                  >
                    {deliveryChecked[order.id]
                      ? "Refresh Delivery Status"
                      : "Track Delivery"}
                  </button>

                  {deliveryErrors[order.id] && (
                    <p style={{ color: "#dc3545" }}>
                      {deliveryErrors[order.id]}
                    </p>
                  )}

                  {deliveryChecked[order.id] &&
                    !deliveryErrors[order.id] &&
                    !deliveriesByOrder[order.id] && (
                      <p>Delivery has not been assigned to this order yet.</p>
                    )}

                  {deliveriesByOrder[order.id] && (
                    <div style={{ marginTop: "12px" }}>
                      <p>
                        <strong>Delivery Person:</strong>{" "}
                        {deliveriesByOrder[order.id].deliveryPerson}
                      </p>
                      <p>
                        <strong>Contact Number:</strong>{" "}
                        {deliveriesByOrder[order.id].deliveryPhone}
                      </p>
                      <p>
                        <strong>Delivery Status:</strong>{" "}
                        <span
                          style={{
                            fontWeight: "bold",
                            color:
                              deliveriesByOrder[order.id].status === "DELIVERED"
                                ? "#15803d"
                                : "#b45309",
                          }}
                        >
                          {deliveriesByOrder[order.id].status}
                        </span>
                      </p>
                      <p>
                        <strong>Assigned At:</strong>{" "}
                        {deliveriesByOrder[order.id].assignedAt
                          ? new Date(
                              deliveriesByOrder[order.id].assignedAt
                            ).toLocaleString()
                          : "Not available"}
                      </p>
                      <p>
                        <strong>Delivered At:</strong>{" "}
                        {deliveriesByOrder[order.id].deliveredAt
                          ? new Date(
                              deliveriesByOrder[order.id].deliveredAt
                            ).toLocaleString()
                          : "Not delivered yet"}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* ABOUT SECTION */}
        <section className="about-section" id="about">
          <h2>Why choose MealMitra?</h2>

          <p>
            Your food, your choice. We make ordering delicious food simple,
            convenient and enjoyable.
          </p>

          <div className="about-features">
            <div>🚀 <strong>Quick Delivery</strong></div>
            <div>🥗 <strong>Quality Food</strong></div>
            <div>💳 <strong>Easy Ordering</strong></div>
          </div>
        </section>
      </main>

      <footer>
        <a className="logo footer-logo" href="#home">
          🍽️ Meal<span>Mitra</span>
        </a>

        <p>Made with ❤️ for food lovers.</p>
        <small>© 2026 MealMitra. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;
