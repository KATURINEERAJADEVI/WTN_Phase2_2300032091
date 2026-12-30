package com.mealmitra.notificationservice;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "http://localhost:5173")
public class OrderNotificationController {

    @GetMapping("/health")
    public String health() {
        return "MealMitra Notification Service is running!";
    }
}