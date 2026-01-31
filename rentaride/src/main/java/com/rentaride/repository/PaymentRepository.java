// ==================== PaymentRepository.java - COMPLETE VERSION ====================
package com.rentaride.repository;

import com.rentaride.entity.Booking;
import com.rentaride.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    Optional<Payment> findByBooking_BookingId(Long bookingId);

    // ==================== ADD THIS METHOD ====================
    List<Payment> findByBookingIn(List<Booking> bookings);
    // =========================================================
}