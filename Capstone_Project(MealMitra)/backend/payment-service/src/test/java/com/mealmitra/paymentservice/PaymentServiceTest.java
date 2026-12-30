
package com.mealmitra.paymentservice;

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
class PaymentServiceTest {

    @Mock
    private PaymentRepository paymentRepository;

    @InjectMocks
    private PaymentService paymentService;

    @Test
    void makePaymentTest() {
        Payment payment = new Payment();
        payment.setAmount(180.0);

        when(paymentRepository.save(payment)).thenReturn(payment);

        Payment result = paymentService.makePayment(payment);

        assertEquals("SUCCESS", result.getPaymentStatus());
        assertNotNull(result.getPaymentDate());
        verify(paymentRepository).save(payment);
    }

    @Test
    void makeInvalidPaymentTest() {
        Payment payment = new Payment();
        payment.setAmount(0.0);

        assertThrows(IllegalArgumentException.class,
                () -> paymentService.makePayment(payment));

        verify(paymentRepository, never()).save(any());
    }

    @Test
    void getAllPaymentsTest() {
        List<Payment> payments = Arrays.asList(
                new Payment(), new Payment());

        when(paymentRepository.findAll()).thenReturn(payments);

        List<Payment> result = paymentService.getAllPayments();

        assertEquals(2, result.size());
        verify(paymentRepository).findAll();
    }

    @Test
    void getPaymentsByOrderTest() {
        List<Payment> payments = Arrays.asList(new Payment());

        when(paymentRepository.findByOrderId(1L)).thenReturn(payments);

        List<Payment> result = paymentService.getPaymentsByOrder(1L);

        assertEquals(1, result.size());
        verify(paymentRepository).findByOrderId(1L);
    }

    @Test
    void getPaymentByIdTest() {
        Payment payment = new Payment();

        when(paymentRepository.findById(1L))
                .thenReturn(Optional.of(payment));

        Payment result = paymentService.getPaymentById(1L);

        assertNotNull(result);
    }

    @Test
    void getPaymentByIdNotFoundTest() {
        when(paymentRepository.findById(99L))
                .thenReturn(Optional.empty());

        assertThrows(IllegalArgumentException.class,
                () -> paymentService.getPaymentById(99L));
    }
}
