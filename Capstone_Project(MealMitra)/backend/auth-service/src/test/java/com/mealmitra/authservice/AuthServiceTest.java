
package com.mealmitra.authservice;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private CustomerRepository customerRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private AuthService authService;

    @Test
    void registerCustomerTest() {
        Customer customer = new Customer();
        customer.setEmail("test@example.com");
        customer.setPassword("password123");

        when(customerRepository.existsByEmail("test@example.com"))
                .thenReturn(false);
        when(passwordEncoder.encode("password123"))
                .thenReturn("encodedPassword");
        when(customerRepository.save(customer)).thenReturn(customer);

        Customer result = authService.register(customer);

        assertEquals("CUSTOMER", result.getRole());
        assertEquals("encodedPassword", result.getPassword());
        verify(customerRepository).save(customer);
    }

    @Test
    void registerDuplicateEmailTest() {
        Customer customer = new Customer();
        customer.setEmail("test@example.com");

        when(customerRepository.existsByEmail("test@example.com"))
                .thenReturn(true);

        assertThrows(RuntimeException.class,
                () -> authService.register(customer));

        verify(customerRepository, never()).save(any());
    }

    @Test
    void loginCustomerSuccessTest() {
        Customer customer = new Customer();
        customer.setEmail("test@example.com");
        customer.setPassword("encodedPassword");
        customer.setRole("CUSTOMER");

        when(customerRepository.findByEmail("test@example.com"))
                .thenReturn(Optional.of(customer));
        when(passwordEncoder.matches("password123", "encodedPassword"))
                .thenReturn(true);

        Optional<Customer> result =
                authService.loginCustomer("test@example.com", "password123");

        assertTrue(result.isPresent());
        assertEquals("test@example.com", result.get().getEmail());
    }

    @Test
    void loginCustomerInvalidPasswordTest() {
        Customer customer = new Customer();
        customer.setEmail("test@example.com");
        customer.setPassword("encodedPassword");

        when(customerRepository.findByEmail("test@example.com"))
                .thenReturn(Optional.of(customer));
        when(passwordEncoder.matches("wrongPassword", "encodedPassword"))
                .thenReturn(false);

        Optional<Customer> result =
                authService.loginCustomer("test@example.com", "wrongPassword");

        assertTrue(result.isEmpty());
    }
}
