
package com.mealmitra.deliveryservice;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class DeliveryServiceTest {

    @Mock
    private DeliveryRepository repository;

    @InjectMocks
    private DeliveryService deliveryService;

    @Test
    void assignDeliveryTest() {
        Delivery delivery = new Delivery();

        when(repository.save(delivery)).thenReturn(delivery);

        Delivery result = deliveryService.assignDelivery(delivery);

        assertEquals("ASSIGNED", result.getStatus());
        assertNotNull(result.getAssignedAt());
        verify(repository).save(delivery);
    }

    @Test
    void getAllDeliveriesTest() {
        List<Delivery> deliveries = Arrays.asList(
                new Delivery(), new Delivery());

        when(repository.findAll()).thenReturn(deliveries);

        List<Delivery> result = deliveryService.getAllDeliveries();

        assertEquals(2, result.size());
        verify(repository).findAll();
    }

    @Test
    void getDeliveryByIdTest() {
        Delivery delivery = new Delivery();

        when(repository.findById(1L))
                .thenReturn(Optional.of(delivery));

        assertNotNull(deliveryService.getDeliveryById(1L));
    }

    @Test
    void getDeliveryByIdNotFoundTest() {
        when(repository.findById(99L))
                .thenReturn(Optional.empty());

        assertThrows(RuntimeException.class,
                () -> deliveryService.getDeliveryById(99L));
    }

    @Test
    void getByOrderIdTest() {
        List<Delivery> deliveries = Arrays.asList(new Delivery());

        when(repository.findByOrderId(1L)).thenReturn(deliveries);

        assertEquals(1, deliveryService.getByOrderId(1L).size());
    }

    @Test
    void getByCustomerIdTest() {
        List<Delivery> deliveries = Arrays.asList(new Delivery());

        when(repository.findByCustomerId(4L)).thenReturn(deliveries);

        assertEquals(1, deliveryService.getByCustomerId(4L).size());
    }

    @Test
    void updateDeliveryStatusTest() {
        Delivery delivery = new Delivery();

        when(repository.findById(1L))
                .thenReturn(Optional.of(delivery));
        when(repository.save(delivery)).thenReturn(delivery);

        Delivery result =
                deliveryService.updateStatus(1L, "DELIVERED");

        assertEquals("DELIVERED", result.getStatus());
        assertNotNull(result.getDeliveredAt());
        verify(repository).save(delivery);
    }

    @Test
    void updateInvalidDeliveryStatusTest() {
        Delivery delivery = new Delivery();

        when(repository.findById(1L))
                .thenReturn(Optional.of(delivery));

        assertThrows(IllegalArgumentException.class,
                () -> deliveryService.updateStatus(1L, "INVALID"));

        verify(repository, never()).save(any());
    }
}
