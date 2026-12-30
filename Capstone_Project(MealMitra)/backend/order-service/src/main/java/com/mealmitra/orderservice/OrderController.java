
package com.mealmitra.orderservice;

import java.util.List;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5173")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public CustomerOrder placeOrder(@RequestBody CustomerOrder order) {
        return orderService.placeOrder(order);
    }

    @GetMapping
    public List<CustomerOrder> getAllOrders() {
        return orderService.getAllOrders();
    }

    @GetMapping("/{id}")
    public CustomerOrder getOrderById(@PathVariable Long id) {
        return orderService.getOrderById(id);
    }

    @GetMapping("/customer/{customerId}")
    public List<CustomerOrder> getOrdersByCustomerId(
            @PathVariable Long customerId) {
        return orderService.getOrdersByCustomerId(customerId);
    }

    @PutMapping("/{id}")
    public CustomerOrder updateOrder(
            @PathVariable Long id,
            @RequestBody CustomerOrder order) {
        return orderService.updateOrder(id, order);
    }

    @PutMapping("/{id}/payment-status")
    public CustomerOrder updatePaymentStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        return orderService.updatePaymentStatus(id, status);
    }

    @DeleteMapping("/{id}")
    public String deleteOrder(@PathVariable Long id) {
        orderService.deleteOrder(id);
        return "Order deleted successfully!";
    }
}
