
package com.mealmitra.authservice;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;
    private final JwtService jwtService;

    public AuthController(AuthService authService, JwtService jwtService) {
        this.authService = authService;
        this.jwtService = jwtService;
    }

    @GetMapping("/health")
    public String health() {
        return "MealMitra AuthService is running successfully!";
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Customer customer) {
        try {
            Customer savedCustomer = authService.register(customer);

            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                    "message", "Customer registered successfully!",
                    "id", savedCustomer.getId(),
                    "name", savedCustomer.getName(),
                    "email", savedCustomer.getEmail(),
                    "role", savedCustomer.getRole()
            ));

        } catch (RuntimeException exception) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", exception.getMessage())
            );
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        return authService.loginCustomer(
                request.getEmail(), request.getPassword()
        )
        .<ResponseEntity<?>>map(customer -> {

            String token = jwtService.generateToken(customer);

            return ResponseEntity.ok(Map.of(
                    "message", "Login successful!",
                    "id", customer.getId(),
                    "name", customer.getName(),
                    "email", customer.getEmail(),
                    "phone", customer.getPhone(),
                    "role", customer.getRole(),
                    "token", token
            ));
        })
        .orElseGet(() -> ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("message", "Invalid email or password!")));
    }

    public static class LoginRequest {

        private String email;
        private String password;

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public String getPassword() {
            return password;
        }

        public void setPassword(String password) {
            this.password = password;
        }
    }
}
