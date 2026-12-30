package com.mealmitra.notificationservice;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class OrderNotificationListener {

    @KafkaListener(
        topics = "order-events",
        groupId = "mealmitra-notification-group"
    )
    public void receiveOrderNotification(String message) {

        System.out.println("================================");
        System.out.println("       MEALMITRA NOTIFICATION");
        System.out.println("================================");
        System.out.println("New order notification received!");
        System.out.println("Order Details: " + message);
        System.out.println("Notification processed successfully.");
        System.out.println("================================");
    }
}