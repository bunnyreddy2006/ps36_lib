package com.campus.apigateway.controller;

import com.campus.apigateway.model.AuthRequest;
import com.campus.apigateway.model.AuthResponse;
import com.campus.apigateway.util.JwtUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final JwtUtil jwtUtil;

    // Hardcoded user repository for simple college demonstration
    private final Map<String, String> userPasswords = new HashMap<>();
    private final Map<String, String> userRoles = new HashMap<>();

    public AuthController(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
        // Seed simple users
        userPasswords.put("neeraj", "vasa123");
        userRoles.put("neeraj", "ADMIN");

        userPasswords.put("shanth", "shanth123");
        userRoles.put("shanth", "USER");

        // Backward compatibility
        userPasswords.put("admin", "vasa123");
        userRoles.put("admin", "ADMIN");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        String username = request.getUsername();
        String password = request.getPassword();

        // 1. Check if user exists in database/repository
        if (!userPasswords.containsKey(username)) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "No user found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }

        // 2. Validate password
        if (!userPasswords.get(username).equals(password)) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Invalid password");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }

        // 3. Generate JWT Token upon successful verification
        String role = userRoles.get(username);
        String token = jwtUtil.generateToken(username, role);
        return ResponseEntity.ok(new AuthResponse(token, username, role));
    }
}
