package com.booksphere.book.security;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

@Component
public class JwtAuthInterceptor implements HandlerInterceptor {

    private final JwtUtil jwtUtil;

    public JwtAuthInterceptor(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        String method = request.getMethod();
        String path = request.getRequestURI();

        // 1. Allow Pre-flight CORS OPTIONS requests
        if (HttpMethod.OPTIONS.matches(method)) {
            return true;
        }

        // 2. Allow Swagger, OpenAPI, and Actuator endpoints
        if (path.contains("/v3/api-docs") || path.contains("/swagger-ui") || path.contains("/actuator")) {
            return true;
        }

        // 3. Allow Public Catalog Browsing (GET /api/v1/books/**)
        if (path.startsWith("/api/v1/books") && HttpMethod.GET.matches(method)) {
            return true;
        }

        // 4. Extract Identity: First check Gateway propagation headers, then Bearer Token
        String username = request.getHeader("X-User-Name");
        String role = request.getHeader("X-User-Role");

        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            if (jwtUtil.validateToken(token)) {
                username = jwtUtil.getUsernameFromToken(token);
                role = jwtUtil.getRoleFromToken(token);
            }
        }

        // 5. Enforce Authentication for Protected Endpoints
        if (username == null || role == null) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write("{\"error\": \"Unauthorized: Missing or invalid JWT token\", \"status\": 401}");
            return false;
        }

        // Attach authenticated credentials to request for downstream controller access
        request.setAttribute("username", username);
        request.setAttribute("role", role);

        // 6. Enforce Role-Based Access Control (RBAC)
        boolean isBookAdminOp = path.startsWith("/api/v1/books") &&
                (HttpMethod.POST.matches(method) || HttpMethod.PUT.matches(method) || HttpMethod.DELETE.matches(method));
        boolean isBorrowDeleteOp = path.startsWith("/api/v1/borrows") && HttpMethod.DELETE.matches(method);
        boolean isFineAdminOp = path.startsWith("/api/v1/fines") &&
                (HttpMethod.POST.matches(method) || HttpMethod.DELETE.matches(method));

        if ((isBookAdminOp || isBorrowDeleteOp || isFineAdminOp) && !"ADMIN".equalsIgnoreCase(role)) {
            response.setStatus(HttpServletResponse.SC_FORBIDDEN);
            response.setContentType("application/json");
            response.getWriter().write("{\"error\": \"Forbidden: ADMIN role required for this action\", \"status\": 403}");
            return false;
        }

        return true;
    }
}
