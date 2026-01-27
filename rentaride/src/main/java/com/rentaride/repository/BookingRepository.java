
// BookingRepository.java
package com.rentaride.repository;

import com.rentaride.entity.Booking;
import com.rentaride.enums.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByCustomer_UserId(Long customerId);
    List<Booking> findByVehicle_VehicleId(Long vehicleId);

    @Query("SELECT COUNT(b) > 0 FROM Booking b WHERE b.vehicle.vehicleId = :vehicleId " +
            "AND b.bookingStatus = 'BOOKED' " +
            "AND ((b.startDate <= :endDate AND b.endDate >= :startDate))")
    boolean existsConflictingBooking(@Param("vehicleId") Long vehicleId,
                                     @Param("startDate") LocalDate startDate,
                                     @Param("endDate") LocalDate endDate);

    List<Booking> findByVehicle_Vendor_UserIdAndBookingStatus(Long vendorId, BookingStatus status);
}
