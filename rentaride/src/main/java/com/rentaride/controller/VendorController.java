package com.rentaride.controller;

import com.rentaride.dto.request.VehicleRequest;
import com.rentaride.dto.response.ApiResponse;
import com.rentaride.dto.response.BookingResponse;
import com.rentaride.dto.response.VehicleResponse;
import com.rentaride.service.BookingService;
import com.rentaride.service.UserService;
import com.rentaride.service.VehicleService;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/vendor") // ✅ FIX: removed "/api"
@RequiredArgsConstructor
public class VendorController {

    private final VehicleService vehicleService;
    private final BookingService bookingService;
    private final UserService userService;

    @PostMapping("/vehicles")
    public ResponseEntity<ApiResponse<VehicleResponse>> addVehicle(
            @Valid @RequestBody VehicleRequest request,
            Authentication authentication) {
        Long vendorId = getUserIdFromAuth(authentication);
        VehicleResponse response = vehicleService.addVehicle(vendorId, request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Vehicle added successfully. Awaiting admin approval.", response));
    }

    @PutMapping("/vehicles/{vehicleId}")
    public ResponseEntity<ApiResponse<VehicleResponse>> updateVehicle(
            @PathVariable Long vehicleId,
            @Valid @RequestBody VehicleRequest request,
            Authentication authentication) {
        Long vendorId = getUserIdFromAuth(authentication);
        VehicleResponse response = vehicleService.updateVehicle(vendorId, vehicleId, request);
        return ResponseEntity.ok(ApiResponse.success("Vehicle updated successfully", response));
    }

    @Transactional
    @GetMapping("/vehicles")
    public ResponseEntity<ApiResponse<List<VehicleResponse>>> getMyVehicles(Authentication authentication) {
        Long vendorId = getUserIdFromAuth(authentication);
        List<VehicleResponse> vehicles = vehicleService.getVehiclesByVendor(vendorId);
        return ResponseEntity.ok(ApiResponse.success("Vehicles retrieved successfully", vehicles));
    }

    @PutMapping("/vehicles/{vehicleId}/availability")
    public ResponseEntity<ApiResponse<String>> updateAvailability(
            @PathVariable Long vehicleId,
            @RequestParam Boolean availability,
            Authentication authentication) {
        vehicleService.updateVehicleAvailability(vehicleId, availability);
        return ResponseEntity.ok(ApiResponse.success("Vehicle availability updated", null));
    }

    @GetMapping("/bookings")
    public ResponseEntity<ApiResponse<List<BookingResponse>>> getMyBookings(Authentication authentication) {
        Long vendorId = getUserIdFromAuth(authentication);
        List<BookingResponse> bookings = bookingService.getVendorBookings(vendorId);
        return ResponseEntity.ok(ApiResponse.success("Bookings retrieved successfully", bookings));
    }

    private Long getUserIdFromAuth(Authentication authentication) {
        String email = authentication.getName();
        return userService.findByEmail(email).getUserId();
    }
}
