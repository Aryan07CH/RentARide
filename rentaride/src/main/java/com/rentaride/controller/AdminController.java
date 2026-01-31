package com.rentaride.controller;

import com.rentaride.dto.request.CityRequest;
import com.rentaride.dto.request.PickupPointRequest;
import com.rentaride.dto.request.VendorApprovalRequest;
import com.rentaride.dto.response.*;
import com.rentaride.enums.VerificationStatus;
import com.rentaride.service.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")  // ✅ FIXED: Added /api prefix
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;
    private final VendorService vendorService;
    private final VehicleService vehicleService;
    private final UserService userService;
    private final BookingService bookingService;
    private final PaymentService paymentService;
    private final CityService cityService;
    private final PickupPointService pickupPointService;

    // ==================== VENDOR ENDPOINTS ====================
    @GetMapping("/vendors")
    public ResponseEntity<ApiResponse<List<VendorResponse>>> getAllVendors() {
        List<VendorResponse> vendors = vendorService.getAllVendors();
        return ResponseEntity.ok(ApiResponse.success("Vendors retrieved successfully", vendors));
    }

    @GetMapping("/vendors/pending")
    public ResponseEntity<ApiResponse<List<VendorResponse>>> getPendingVendors() {
        List<VendorResponse> vendors = vendorService.getVendorsByStatus(VerificationStatus.PENDING);
        return ResponseEntity.ok(ApiResponse.success("Pending vendors retrieved successfully", vendors));
    }

    @PutMapping("/vendors/{vendorId}/verify")
    public ResponseEntity<ApiResponse<String>> updateVendorStatus(
            @PathVariable Long vendorId,
            @Valid @RequestBody VendorApprovalRequest request) {
        adminService.updateVendorVerificationStatus(vendorId, request.getVerificationStatus());
        return ResponseEntity.ok(ApiResponse.success("Vendor status updated successfully", null));
    }

    @GetMapping("/vendors/{vendorId}/vehicles")
    public ResponseEntity<ApiResponse<List<VehicleResponse>>> getVendorVehicles(@PathVariable Long vendorId) {
        List<VehicleResponse> vehicles = vehicleService.getVehiclesByVendor(vendorId);
        return ResponseEntity.ok(ApiResponse.success("Vendor vehicles retrieved successfully", vehicles));
    }

    // ==================== VEHICLE ENDPOINTS ====================
    @GetMapping("/vehicles")
    public ResponseEntity<ApiResponse<List<VehicleResponse>>> getAllVehicles() {
        List<VehicleResponse> vehicles = vehicleService.getAllVehicles();
        return ResponseEntity.ok(ApiResponse.success("All vehicles retrieved successfully", vehicles));
    }

    @GetMapping("/vehicles/pending")
    public ResponseEntity<ApiResponse<List<VehicleResponse>>> getPendingVehicles() {
        List<VehicleResponse> vehicles = vehicleService.getPendingVehicles();
        return ResponseEntity.ok(ApiResponse.success("Pending vehicles retrieved successfully", vehicles));
    }

    @PutMapping("/vehicles/{vehicleId}/approve")
    public ResponseEntity<ApiResponse<String>> approveVehicle(@PathVariable Long vehicleId) {
        adminService.approveVehicle(vehicleId);
        return ResponseEntity.ok(ApiResponse.success("Vehicle approved successfully", null));
    }

    @PutMapping("/vehicles/{vehicleId}/reject")
    public ResponseEntity<ApiResponse<String>> rejectVehicle(@PathVariable Long vehicleId) {
        adminService.rejectVehicle(vehicleId);
        return ResponseEntity.ok(ApiResponse.success("Vehicle rejected", null));
    }

    // ==================== USER ENDPOINTS ====================
    @GetMapping("/users")
    public ResponseEntity<ApiResponse<List<UserResponse>>> getAllUsers() {
        List<UserResponse> users = userService.getAllUsers();
        return ResponseEntity.ok(ApiResponse.success("Users retrieved successfully", users));
    }

    @PutMapping("/users/{userId}/block")
    public ResponseEntity<ApiResponse<String>> blockUser(@PathVariable Long userId) {
        adminService.blockUser(userId);
        return ResponseEntity.ok(ApiResponse.success("User blocked successfully", null));
    }

    @PutMapping("/users/{userId}/unblock")
    public ResponseEntity<ApiResponse<String>> unblockUser(@PathVariable Long userId) {
        adminService.unblockUser(userId);
        return ResponseEntity.ok(ApiResponse.success("User unblocked successfully", null));
    }

    // ==================== BOOKING ENDPOINTS ====================
    @GetMapping("/bookings")
    public ResponseEntity<ApiResponse<List<BookingResponse>>> getAllBookings() {
        List<BookingResponse> bookings = bookingService.getAllBookings();
        return ResponseEntity.ok(ApiResponse.success("All bookings retrieved successfully", bookings));
    }

    // ==================== PAYMENT ENDPOINTS ====================
    @GetMapping("/payments")
    public ResponseEntity<ApiResponse<List<PaymentResponse>>> getAllPayments() {
        List<PaymentResponse> payments = paymentService.getAllPayments();
        return ResponseEntity.ok(ApiResponse.success("All payments retrieved successfully", payments));
    }

    // ==================== CITY ENDPOINTS ====================
    @PostMapping("/cities")
    public ResponseEntity<ApiResponse<String>> addCity(@Valid @RequestBody CityRequest request) {
        cityService.addCity(request);
        return ResponseEntity.ok(ApiResponse.success("City added successfully", null));
    }

    @GetMapping("/cities")
    public ResponseEntity<ApiResponse<List<CityResponse>>> getAllCities() {
        List<CityResponse> cities = cityService.getAllCities();
        return ResponseEntity.ok(ApiResponse.success("Cities retrieved successfully", cities));
    }

    @PutMapping("/cities/{id}")
    public ResponseEntity<ApiResponse<String>> updateCity(
            @PathVariable Long id,
            @Valid @RequestBody CityRequest request) {
        cityService.updateCity(id, request);
        return ResponseEntity.ok(ApiResponse.success("City updated successfully", null));
    }

    @DeleteMapping("/cities/{id}")
    public ResponseEntity<ApiResponse<String>> deleteCity(@PathVariable Long id) {
        cityService.deleteCity(id);
        return ResponseEntity.ok(ApiResponse.success("City deleted successfully", null));
    }

    // ==================== PICKUP POINT ENDPOINTS (NEW) ====================
    @GetMapping("/pickup-points")
    public ResponseEntity<ApiResponse<List<PickupPointResponse>>> getAllPickupPoints() {
        List<PickupPointResponse> pickupPoints = pickupPointService.getAllPickupPoints();
        return ResponseEntity.ok(ApiResponse.success("Pickup points retrieved successfully", pickupPoints));
    }

    @PostMapping("/pickup-points")
    public ResponseEntity<ApiResponse<String>> addPickupPoint(@Valid @RequestBody PickupPointRequest request) {
        pickupPointService.addPickupPoint(request);
        return ResponseEntity.ok(ApiResponse.success("Pickup point added successfully", null));
    }

    @PutMapping("/pickup-points/{id}")
    public ResponseEntity<ApiResponse<String>> updatePickupPoint(
            @PathVariable Long id,
            @Valid @RequestBody PickupPointRequest request) {
        pickupPointService.updatePickupPoint(id, request);
        return ResponseEntity.ok(ApiResponse.success("Pickup point updated successfully", null));
    }

    @DeleteMapping("/pickup-points/{id}")
    public ResponseEntity<ApiResponse<String>> deletePickupPoint(@PathVariable Long id) {
        pickupPointService.deletePickupPoint(id);
        return ResponseEntity.ok(ApiResponse.success("Pickup point deleted successfully", null));
    }
}