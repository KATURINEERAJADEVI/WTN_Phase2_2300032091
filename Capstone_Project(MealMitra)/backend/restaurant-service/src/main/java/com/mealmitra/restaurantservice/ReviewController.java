
package com.mealmitra.restaurantservice;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "http://localhost:5173")
public class ReviewController {

    private final ReviewService service;

    public ReviewController(ReviewService service) {
        this.service = service;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Review addReview(@Valid @RequestBody Review review) {
        return service.addReview(review);
    }

    @GetMapping("/restaurant/{restaurantId}")
    public List<Review> getReviewsByRestaurant(
            @PathVariable Long restaurantId) {
        return service.getReviewsByRestaurant(restaurantId);
    }

    @GetMapping("/customer/{customerId}")
    public List<Review> getReviewsByCustomer(
            @PathVariable Long customerId) {
        return service.getReviewsByCustomer(customerId);
    }

    @GetMapping("/restaurant/{restaurantId}/average")
    public Double getAverageRating(@PathVariable Long restaurantId) {
        return service.getAverageRating(restaurantId);
    }

    @GetMapping("/restaurant/{restaurantId}/count")
    public long getReviewCount(@PathVariable Long restaurantId) {
        return service.getReviewCount(restaurantId);
    }

    @DeleteMapping("/{id}")
    public String deleteReview(@PathVariable Long id) {
        service.deleteReview(id);
        return "Review deleted successfully";
    }
}
