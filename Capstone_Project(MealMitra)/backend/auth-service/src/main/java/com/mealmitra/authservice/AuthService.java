
package com.mealmitra.authservice;

import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(CustomerRepository customerRepository,
                       PasswordEncoder passwordEncoder) {
        this.customerRepository = customerRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Customer register(Customer customer) {

        if (customerRepository.existsByEmail(customer.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        customer.setRole("CUSTOMER");
        customer.setPassword(passwordEncoder.encode(customer.getPassword()));

        return customerRepository.save(customer);
    }

    public Optional<Customer> loginCustomer(String email, String password) {

        return customerRepository.findByEmail(email)
                .filter(customer ->
                    passwordEncoder.matches(password, customer.getPassword()))
                .map(customer -> {
                    if (customer.getRole() == null || customer.getRole().isBlank()) {
                        customer.setRole("CUSTOMER");
                        customerRepository.save(customer);
                    }
                    return customer;
                });
    }
}
