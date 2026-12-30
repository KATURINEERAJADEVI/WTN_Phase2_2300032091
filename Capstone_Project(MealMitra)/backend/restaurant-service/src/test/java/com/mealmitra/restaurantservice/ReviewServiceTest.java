
package com.mealmitra.restaurantservice;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.*;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class ReviewServiceTest {

    @Mock
    private ReviewRepository repository;

    @InjectMocks
    private ReviewService service;

    @Test
    void deleteReviewTest() {
        when(repository.existsById(1L)).thenReturn(true);

        service.deleteReview(1L);

        verify(repository).existsById(1L);
        verify(repository).deleteById(1L);
    }
}