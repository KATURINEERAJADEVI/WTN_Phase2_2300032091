
package com.mealmitra.notificationservice;

import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;

import org.junit.jupiter.api.Test;

class OrderNotificationListenerTest {

    @Test
    void receiveOrderNotificationTest() {

        OrderNotificationListener listener =
                new OrderNotificationListener();

        ByteArrayOutputStream output = new ByteArrayOutputStream();
        PrintStream originalOut = System.out;

        try {
            System.setOut(new PrintStream(output));

            listener.receiveOrderNotification(
                    "Order ID: 10, Customer: Devi, Amount: 180");

        } finally {
            System.setOut(originalOut);
        }

        String result = output.toString();

        assertTrue(result.contains("MEALMITRA NOTIFICATION"));
        assertTrue(result.contains("Order ID: 10"));
        assertTrue(result.contains("Customer: Devi"));
        assertTrue(result.contains("Notification processed successfully."));
    }
}
