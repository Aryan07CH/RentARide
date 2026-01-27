package com.rentaride.controller;

import com.rentaride.dto.request.CustomerRegisterRequest;
import com.rentaride.dto.request.LoginRequest;
import com.rentaride.dto.request.VendorRegisterRequest;
import com.rentaride.dto.response.ApiResponse;
import com.rentaride.dto.response.AuthResponse;
import com.rentaride.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register/customer")
    public ResponseEntity<ApiResponse<AuthResponse>> registerCustomer(
            @Valid @RequestBody CustomerRegisterRequest request) {
        AuthResponse response = authService.registerCustomer(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Customer registered successfully", response));
    }

    @PostMapping("/register/vendor")
    public ResponseEntity<ApiResponse<AuthResponse>> registerVendor(
            @Valid @RequestBody VendorRegisterRequest request) {
        AuthResponse response = authService.registerVendor(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Vendor registered successfully. Awaiting admin approval.", response));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(
            @Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success("Login successful", response));
    }
}