package com.rentaride.controller;

import com.rentaride.dto.request.BookingRequest;
import com.rentaride.dto.request.PaymentRequest;
import com.rentaride.dto.request.RatingRequest;
import com.rentaride.dto.response.*;
import com.rentaride.entity.Rating;
import com.rentaride.service.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/customer")
@RequiredArgsConstructor
public class CustomerController {

    private final CityService cityService;
    private final VehicleService vehicleService;
    private final BookingService bookingService;
    private final PaymentService paymentService;
    private final RatingService ratingService;
    private final UserService userService;

    @GetMapping("/cities")
    public ResponseEntity<ApiResponse<List<CityResponse>>> getAllCities() {
        List<CityResponse> cities = cityService.getAllCities();
        return ResponseEntity.ok(ApiResponse.success("Cities retrieved successfully", cities));
    }

    @GetMapping("/cities/{cityId}/pickup-points")
    public ResponseEntity<ApiResponse<List<PickupPointResponse>>> getPickupPointsByCity(@PathVariable Long cityId) {
        List<PickupPointResponse> pickupPoints = cityService.getPickupPointsByCity(cityId);
        return ResponseEntity.ok(ApiResponse.success("Pickup points retrieved successfully", pickupPoints));
    }

    @GetMapping("/vehicles")
    public ResponseEntity<ApiResponse<List<VehicleResponse>>> searchVehicles(
            @RequestParam Long pickupPointId) {
        List<VehicleResponse> vehicles = vehicleService.getAvailableVehiclesByPickupPoint(pickupPointId);
        return ResponseEntity.ok(ApiResponse.success("Vehicles retrieved successfully", vehicles));
    }

    @PostMapping("/bookings")
    public ResponseEntity<ApiResponse<BookingResponse>> createBooking(
            @Valid @RequestBody BookingRequest request,
            Authentication authentication) {
        Long customerId = getUserIdFromAuth(authentication);
        BookingResponse response = bookingService.createBooking(customerId, request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Booking created successfully", response));
    }

    @GetMapping("/bookings")
    public ResponseEntity<ApiResponse<List<BookingResponse>>> getMyBookings(Authentication authentication) {
        Long customerId = getUserIdFromAuth(authentication);
        List<BookingResponse> bookings = bookingService.getCustomerBookings(customerId);
        return ResponseEntity.ok(ApiResponse.success("Bookings retrieved successfully", bookings));
    }

    @PutMapping("/bookings/{bookingId}/cancel")
    public ResponseEntity<ApiResponse<String>> cancelBooking(
            @PathVariable Long bookingId,
            Authentication authentication) {
        Long customerId = getUserIdFromAuth(authentication);
        bookingService.cancelBooking(customerId, bookingId);
        return ResponseEntity.ok(ApiResponse.success("Booking cancelled successfully", null));
    }

    @PostMapping("/payments")
    public ResponseEntity<ApiResponse<PaymentResponse>> makePayment(
            @Valid @RequestBody PaymentRequest request,
            Authentication authentication) {
        Long customerId = getUserIdFromAuth(authentication);
        PaymentResponse response = paymentService.processPayment(customerId, request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Payment processed successfully", response));
    }

    // ==================== CHANGED PATH TO AVOID CONFLICT ====================
    @GetMapping("/payments/history")
    public ResponseEntity<ApiResponse<List<PaymentResponse>>> getMyPayments(Authentication authentication) {
        Long customerId = getUserIdFromAuth(authentication);
        List<PaymentResponse> payments = paymentService.getCustomerPayments(customerId);
        return ResponseEntity.ok(ApiResponse.success("Payments retrieved successfully", payments));
    }
    // ========================================================================

    @GetMapping("/payments/booking/{bookingId}")
    public ResponseEntity<ApiResponse<PaymentResponse>> getPaymentByBooking(@PathVariable Long bookingId) {
        PaymentResponse response = paymentService.getPaymentByBookingId(bookingId);
        return ResponseEntity.ok(ApiResponse.success("Payment retrieved successfully", response));
    }

    @PostMapping("/ratings")
    public ResponseEntity<ApiResponse<Rating>> addRating(
            @Valid @RequestBody RatingRequest request,
            Authentication authentication) {
        Long customerId = getUserIdFromAuth(authentication);
        Rating rating = ratingService.addRating(customerId, request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Rating added successfully", rating));
    }

    @GetMapping("/ratings/vehicle/{vehicleId}")
    public ResponseEntity<ApiResponse<List<Rating>>> getRatingsByVehicle(@PathVariable Long vehicleId) {
        List<Rating> ratings = ratingService.getRatingsByVehicle(vehicleId);
        return ResponseEntity.ok(ApiResponse.success("Ratings retrieved successfully", ratings));
    }

    private Long getUserIdFromAuth(Authentication authentication) {
        String email = authentication.getName();
        return userService.findByEmail(email).getUserId();
    }
}