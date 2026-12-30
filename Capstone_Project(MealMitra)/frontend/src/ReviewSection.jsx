
import { useEffect, useState } from "react";

const API = "http://localhost:8082/api/reviews";

function ReviewSection({ restaurantId, customerId, customerName, token }) {
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [average, setAverage] = useState(0);
    const [message, setMessage] = useState("");

    const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
    };

    const loadReviews = async () => {
        if (!restaurantId) return;

        try {
            const [reviewResponse, averageResponse] = await Promise.all([
                fetch(`${API}/restaurant/${restaurantId}`, { headers }),
                fetch(`${API}/restaurant/${restaurantId}/average`, { headers })
            ]);

            if (!reviewResponse.ok || !averageResponse.ok) {
                throw new Error("Unable to load reviews");
            }

            setReviews(await reviewResponse.json());
            setAverage(await averageResponse.json());
        } catch (error) {
            setMessage(error.message);
        }
    };

    useEffect(() => {
        loadReviews();
    }, [restaurantId]);

    const submitReview = async (event) => {
        event.preventDefault();

        if (!customerId) {
            setMessage("Please log in to submit a review.");
            return;
        }

        try {
            const response = await fetch(API, {
                method: "POST",
                headers,
                body: JSON.stringify({
                    restaurantId,
                    customerId,
                    customerName,
                    rating: Number(rating),
                    comment
                })
            });

            if (!response.ok) {
                throw new Error("Unable to submit review.");
            }

            setComment("");
            setRating(5);
            setMessage("Review submitted successfully!");
            await loadReviews();
        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <section style={{ padding: "20px", marginTop: "20px" }}>
            <h2>Customer Reviews & Ratings</h2>

            <h3>
                ⭐ {Number(average).toFixed(1)} / 5
                {" "}({reviews.length} reviews)
            </h3>

            <form onSubmit={submitReview}>
                <label>Rate this restaurant:</label>
                <select
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                >
                    {[5, 4, 3, 2, 1].map((value) => (
                        <option key={value} value={value}>
                            {value} Stars
                        </option>
                    ))}
                </select>

                <br /><br />

                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Write your experience..."
                    maxLength={500}
                    rows={3}
                    required
                />

                <br />

                <button type="submit">Submit Review</button>
            </form>

            {message && <p>{message}</p>}

            <div>
                {reviews.map((review) => (
                    <article key={review.id}>
                        <h4>{review.customerName}</h4>
                        <p>{"⭐".repeat(review.rating)}</p>
                        <p>{review.comment}</p>
                        <hr />
                    </article>
                ))}
            </div>
        </section>
    );
}

export default ReviewSection;
