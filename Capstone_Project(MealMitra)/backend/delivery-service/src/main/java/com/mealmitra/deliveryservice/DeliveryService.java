
package com.mealmitra.deliveryservice;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class DeliveryService {

    private final DeliveryRepository repository;

    public DeliveryService(DeliveryRepository repository) {
        this.repository = repository;
    }

    public Delivery assignDelivery(Delivery delivery) {
        delivery.setStatus("ASSIGNED");
        delivery.setAssignedAt(LocalDateTime.now());
        return repository.save(delivery);
    }

    public List<Delivery> getAllDeliveries() {
        return repository.findAll();
    }

    public Delivery getDeliveryById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Delivery not found"));
    }

    public List<Delivery> getByOrderId(Long orderId) {
        return repository.findByOrderId(orderId);
    }

    public List<Delivery> getByCustomerId(Long customerId) {
        return repository.findByCustomerId(customerId);
    }

    public Delivery updateStatus(Long id, String status) {

        Delivery delivery = getDeliveryById(id);

        if (status == null || !List.of(
                "ASSIGNED", "PICKED_UP", "OUT_FOR_DELIVERY",
                "DELIVERED", "CANCELLED"
        ).contains(status.toUpperCase())) {
            throw new IllegalArgumentException("Invalid delivery status");
        }

        delivery.setStatus(status.toUpperCase());

        if ("DELIVERED".equalsIgnoreCase(status)) {
            delivery.setDeliveredAt(LocalDateTime.now());
        }

        return repository.save(delivery);
    }

    public Delivery updateDelivery(Long id, Delivery details) {

        Delivery delivery = getDeliveryById(id);

        delivery.setCustomerName(details.getCustomerName());
        delivery.setDeliveryAddress(details.getDeliveryAddress());
        delivery.setDeliveryPerson(details.getDeliveryPerson());
        delivery.setDeliveryPhone(details.getDeliveryPhone());

        return repository.save(delivery);
    }

    public void deleteDelivery(Long id) {

        if (!repository.existsById(id)) {
            throw new RuntimeException("Delivery not found");
        }

        repository.deleteById(id);
    }
}
