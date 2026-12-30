
package com.mealmitra.orderservice;

import java.time.LocalDateTime;
import java.util.List;
import java.util.HashMap;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderEventProducer orderEventProducer;
    private final RestTemplate restTemplate = new RestTemplate();

    public OrderService(OrderRepository orderRepository,
            OrderEventProducer orderEventProducer) {
        this.orderRepository = orderRepository;
        this.orderEventProducer = orderEventProducer;
    }

    public CustomerOrder placeOrder(CustomerOrder order) {
        order.setStatus("PLACED");

        if (order.getPaymentStatus() == null) {
            order.setPaymentStatus("PENDING");
        }

        order.setCreatedAt(LocalDateTime.now());

        CustomerOrder savedOrder = orderRepository.save(order);

        String eventMessage =
                "New order placed. Order ID: " + savedOrder.getId()
                + ", Customer: " + savedOrder.getCustomerName()
                + ", Amount: " + savedOrder.getTotalAmount();

        try {
            orderEventProducer.sendOrderEvent(eventMessage);
        } catch (Exception e) {
            System.err.println("Kafka event sending failed: " + e.getMessage());
        }

        try {
            Map<String, Object> delivery = new HashMap<>();
            delivery.put("orderId", savedOrder.getId());
            delivery.put("customerId", savedOrder.getCustomerId());
            delivery.put("customerName", savedOrder.getCustomerName());
            delivery.put("deliveryAddress", savedOrder.getDeliveryAddress());
            delivery.put("deliveryPerson", "Ravi");
            delivery.put("deliveryPhone", "9876543210");

            restTemplate.postForEntity(
                    "http://localhost:8087/api/deliveries",
                    delivery, String.class);

        } catch (Exception e) {
            System.err.println(
                    "Automatic delivery assignment failed: " + e.getMessage());
        }

        return savedOrder;
    }

    public List<CustomerOrder> getAllOrders() {
        return orderRepository.findAll();
    }

    public CustomerOrder getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Order not found"));
    }

    public List<CustomerOrder> getOrdersByCustomerId(Long customerId) {
        return orderRepository.findByCustomerIdOrderByIdDesc(customerId);
    }

    public CustomerOrder updateOrder(Long id, CustomerOrder details) {
        CustomerOrder order = getOrderById(id);

        order.setItems(details.getItems());
        order.setTotalAmount(details.getTotalAmount());
        order.setDeliveryAddress(details.getDeliveryAddress());
        order.setPaymentMethod(details.getPaymentMethod());

        return orderRepository.save(order);
    }

    public CustomerOrder updatePaymentStatus(Long id, String paymentStatus) {
        CustomerOrder order = getOrderById(id);

        if (!"SUCCESS".equalsIgnoreCase(paymentStatus)
                && !"FAILED".equalsIgnoreCase(paymentStatus)) {
            throw new IllegalArgumentException("Invalid payment status");
        }

        order.setPaymentStatus(paymentStatus.toUpperCase());
        return orderRepository.save(order);
    }

    public void deleteOrder(Long id) {
        if (!orderRepository.existsById(id)) {
            throw new RuntimeException("Order not found");
        }

        orderRepository.deleteById(id);
    }
}
