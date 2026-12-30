
package com.mealmitra.deliveryservice;

import java.util.List;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/deliveries")
@CrossOrigin(origins = "http://localhost:5173")
public class DeliveryController {

    private final DeliveryService service;

    public DeliveryController(DeliveryService service) {
        this.service = service;
    }

    @PostMapping
    public Delivery assignDelivery(@RequestBody Delivery delivery) {
        return service.assignDelivery(delivery);
    }

    @GetMapping
    public List<Delivery> getAllDeliveries() {
        return service.getAllDeliveries();
    }

    @GetMapping("/{id}")
    public Delivery getById(@PathVariable Long id) {
        return service.getDeliveryById(id);
    }

    @GetMapping("/order/{orderId}")
    public List<Delivery> getByOrderId(@PathVariable Long orderId) {
        return service.getByOrderId(orderId);
    }

    @GetMapping("/customer/{customerId}")
    public List<Delivery> getByCustomerId(
            @PathVariable Long customerId) {
        return service.getByCustomerId(customerId);
    }

    @PutMapping("/{id}/status")
    public Delivery updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        return service.updateStatus(id, status);
    }

    @PutMapping("/{id}")
    public Delivery updateDelivery(
            @PathVariable Long id,
            @RequestBody Delivery delivery) {
        return service.updateDelivery(id, delivery);
    }

    @DeleteMapping("/{id}")
    public String deleteDelivery(@PathVariable Long id) {
        service.deleteDelivery(id);
        return "Delivery deleted successfully!";
    }
}
