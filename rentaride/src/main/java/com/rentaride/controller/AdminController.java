package com.rentaride.controller;

import com.rentaride.dto.request.VendorApprovalRequest;
import com.rentaride.dto.response.ApiResponse;
import com.rentaride.dto.response.BookingResponse;
import com.rentaride.dto.response.PaymentResponse;
import com.rentaride.dto.response.UserResponse;
import com.rentaride.dto.response.VehicleResponse;
import com.rentaride.dto.response.VendorResponse;
import com.rentaride.enums.VerificationStatus;
import com.rentaride.service.AdminService;
import com.rentaride.service.BookingService;
import com.rentaride.service.PaymentService;
import com.rentaride.service.UserService;
import com.rentaride.service.VehicleService;
import com.rentaride.service.VendorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;
    private final VendorService vendorService;
    private final VehicleService vehicleService;
    private final UserService userService;
    private final BookingService bookingService;
    private final PaymentService paymentService;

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

    @GetMapping("/bookings")
    public ResponseEntity<ApiResponse<List<BookingResponse>>> getAllBookings() {
        List<BookingResponse> bookings = bookingService.getAllBookings();
        return ResponseEntity.ok(ApiResponse.success("All bookings retrieved successfully", bookings));
    }

    @GetMapping("/payments")
    public ResponseEntity<ApiResponse<List<PaymentResponse>>> getAllPayments() {
        List<PaymentResponse> payments = paymentService.getAllPayments();
        return ResponseEntity.ok(ApiResponse.success("All payments retrieved successfully", payments));
    }
}