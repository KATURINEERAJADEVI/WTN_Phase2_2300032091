
package com.mealmitra.paymentservice;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;

    public PaymentService(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }

    public Payment makePayment(Payment payment) {

        if (payment.getAmount() <= 0) {
            throw new IllegalArgumentException(
                    "Payment amount must be greater than zero");
        }

        payment.setPaymentStatus("SUCCESS");
        payment.setPaymentDate(LocalDateTime.now());

        return paymentRepository.save(payment);
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public List<Payment> getPaymentsByOrder(Long orderId) {
        return paymentRepository.findByOrderId(orderId);
    }

    public Payment getPaymentById(Long id) {
        return paymentRepository.findById(id)
                .orElseThrow(() ->
                    new IllegalArgumentException("Payment not found"));
    }

    public Payment updatePayment(Long id, Payment details) {

        Payment payment = getPaymentById(id);

        if (details.getAmount() <= 0) {
            throw new IllegalArgumentException(
                    "Payment amount must be greater than zero");
        }

        payment.setCustomerEmail(details.getCustomerEmail());
        payment.setAmount(details.getAmount());
        payment.setPaymentMethod(details.getPaymentMethod());

        return paymentRepository.save(payment);
    }

    public void deletePayment(Long id) {

        if (!paymentRepository.existsById(id)) {
            throw new IllegalArgumentException("Payment not found");
        }

        paymentRepository.deleteById(id);
    }
}
