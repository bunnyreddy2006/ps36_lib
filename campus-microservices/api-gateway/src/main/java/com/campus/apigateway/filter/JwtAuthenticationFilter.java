package com.campus.apigateway.filter;

import com.campus.apigateway.util.JwtUtil;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

@Component
public class JwtAuthenticationFilter implements GlobalFilter, Ordered {

    private final JwtUtil jwtUtil;

    public JwtAuthenticationFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        ServerHttpRequest request = exchange.getRequest();
        String path = request.getPath().value();
        HttpMethod method = request.getMethod();

        // 1. PUBLIC ENDPOINTS (No JWT required)
        // - /auth/** (Login, Register)
        // - GET /api/v1/books/** (Public catalog browsing)
        boolean isPublicAuth = path.startsWith("/auth");
        boolean isPublicCatalog = path.startsWith("/api/v1/books") && method == HttpMethod.GET;

        if (isPublicAuth || isPublicCatalog) {
            return chain.filter(exchange);
        }

        // 2. CHECK AUTHORIZATION HEADER
        if (!request.getHeaders().containsKey(HttpHeaders.AUTHORIZATION)) {
            return onError(exchange, "Missing Authorization Header. Expected 'Bearer <token>'", HttpStatus.UNAUTHORIZED);
        }

        String authHeader = request.getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return onError(exchange, "Invalid Authorization Header format. Expected 'Bearer <token>'", HttpStatus.UNAUTHORIZED);
        }

        // 3. VALIDATE JWT TOKEN SIGNATURE & EXPIRATION
        String token = authHeader.substring(7);
        if (!jwtUtil.validateToken(token)) {
            return onError(exchange, "JWT Token is invalid or expired", HttpStatus.UNAUTHORIZED);
        }

        String role = jwtUtil.getRoleFromToken(token);
        String username = jwtUtil.getUsernameFromToken(token);

        // 4. ENFORCE ROLE-BASED ACCESS CONTROL (RBAC)
        // ADMIN-ONLY Operations:
        // - Book catalog creation/updates/deletions: POST, PUT, DELETE /api/v1/books/**
        // - Deletion of borrow records: DELETE /api/v1/borrows/**
        // - Deletion/Creation of fines: POST, DELETE /api/v1/fines/**
        // - Campus management write operations: POST, PUT, DELETE /students/**, /courses/**
        boolean isBookAdminOp = path.startsWith("/api/v1/books") && 
                (method == HttpMethod.POST || method == HttpMethod.PUT || method == HttpMethod.DELETE);
        boolean isBorrowDeleteOp = path.startsWith("/api/v1/borrows") && method == HttpMethod.DELETE;
        boolean isFineAdminOp = path.startsWith("/api/v1/fines") && 
                (method == HttpMethod.POST || method == HttpMethod.DELETE);
        boolean isCampusWriteOp = (path.startsWith("/students") || path.startsWith("/courses")) && 
                (method == HttpMethod.POST || method == HttpMethod.PUT || method == HttpMethod.DELETE);

        if ((isBookAdminOp || isBorrowDeleteOp || isFineAdminOp || isCampusWriteOp) && !"ADMIN".equals(role)) {
            return onError(exchange, "Forbidden: ADMIN role required for this operation", HttpStatus.FORBIDDEN);
        }

        // 5. PASS AUTHENTICATED USER IDENTITY DOWNSTREAM
        ServerHttpRequest modifiedRequest = request.mutate()
                .header("X-User-Name", username)
                .header("X-User-Role", role)
                .build();

        return chain.filter(exchange.mutate().request(modifiedRequest).build());
    }

    private Mono<Void> onError(ServerWebExchange exchange, String err, HttpStatus httpStatus) {
        ServerHttpResponse response = exchange.getResponse();
        response.setStatusCode(httpStatus);
        response.getHeaders().add("Content-Type", "application/json");
        byte[] bytes = String.format("{\"error\": \"%s\", \"status\": %d}", err, httpStatus.value()).getBytes();
        return response.writeWith(Mono.just(response.bufferFactory().wrap(bytes)));
    }

    @Override
    public int getOrder() {
        return -1; // Execute before default routing filters
    }
}
