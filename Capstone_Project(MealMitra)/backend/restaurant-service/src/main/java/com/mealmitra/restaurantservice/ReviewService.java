
package com.mealmitra.restaurantservice;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class ReviewService {

    private final ReviewRepository repository;

    public ReviewService(ReviewRepository repository) {
        this.repository = repository;
    }

    public Review addReview(Review review) {
        if (review.getRating() == null ||
            review.getRating() < 1 ||
            review.getRating() > 5) {
            throw new IllegalArgumentException("Rating must be between 1 and 5");
        }

        if (review.getRestaurantId() == null) {
            throw new IllegalArgumentException("Restaurant ID is required");
        }

        if (review.getCustomerId() == null) {
            throw new IllegalArgumentException("Customer ID is required");
        }

        return repository.save(review);
    }

    public List<Review> getReviewsByRestaurant(Long restaurantId) {
        return repository.findByRestaurantId(restaurantId);
    }

    public List<Review> getReviewsByCustomer(Long customerId) {
        return repository.findByCustomerId(customerId);
    }

    public Double getAverageRating(Long restaurantId) {
        Double average = repository.findAverageRatingByRestaurantId(restaurantId);
        return average == null ? 0.0 : average;
    }

    public long getReviewCount(Long restaurantId) {
        return repository.countByRestaurantId(restaurantId);
    }

    public void deleteReview(Long id) {
        if (!repository.existsById(id)) {
            throw new IllegalArgumentException("Review not found");
        }

        repository.deleteById(id);
    }
}
