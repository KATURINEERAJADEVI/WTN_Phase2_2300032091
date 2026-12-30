
package com.mealmitra.orderservice;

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
class OrderServiceTest {

    @Mock
    private OrderRepository orderRepository;

    @Mock
    private OrderEventProducer orderEventProducer;

    @InjectMocks
    private OrderService orderService;

    @Test
    void getAllOrdersTest() {
        List<CustomerOrder> orders = Arrays.asList(
                new CustomerOrder(), new CustomerOrder());

        when(orderRepository.findAll()).thenReturn(orders);

        List<CustomerOrder> result = orderService.getAllOrders();

        assertEquals(2, result.size());
        verify(orderRepository).findAll();
    }

    @Test
    void getOrderByIdTest() {
        CustomerOrder order = new CustomerOrder();

        when(orderRepository.findById(1L))
                .thenReturn(Optional.of(order));

        CustomerOrder result = orderService.getOrderById(1L);

        assertNotNull(result);
        verify(orderRepository).findById(1L);
    }

    @Test
    void getOrderByIdNotFoundTest() {
        when(orderRepository.findById(99L))
                .thenReturn(Optional.empty());

        assertThrows(RuntimeException.class,
                () -> orderService.getOrderById(99L));
    }

    @Test
    void getOrdersByCustomerIdTest() {
        List<CustomerOrder> orders = Arrays.asList(
                new CustomerOrder());

        when(orderRepository.findByCustomerIdOrderByIdDesc(4L))
                .thenReturn(orders);

        List<CustomerOrder> result =
                orderService.getOrdersByCustomerId(4L);

        assertEquals(1, result.size());
        verify(orderRepository)
                .findByCustomerIdOrderByIdDesc(4L);
    }

    @Test
    void updatePaymentStatusTest() {
        CustomerOrder order = new CustomerOrder();

        when(orderRepository.findById(1L))
                .thenReturn(Optional.of(order));
        when(orderRepository.save(order)).thenReturn(order);

        CustomerOrder result =
                orderService.updatePaymentStatus(1L, "SUCCESS");

        assertEquals("SUCCESS", result.getPaymentStatus());
        verify(orderRepository).save(order);
    }

    @Test
    void updateInvalidPaymentStatusTest() {
        CustomerOrder order = new CustomerOrder();

        when(orderRepository.findById(1L))
                .thenReturn(Optional.of(order));

        assertThrows(IllegalArgumentException.class,
                () -> orderService.updatePaymentStatus(1L, "PENDING"));

        verify(orderRepository, never()).save(any());
    }
}
