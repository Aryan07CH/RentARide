// ==================== 4. VehicleRepository.java (ADD METHOD) ====================
package com.rentaride.repository;

import com.rentaride.entity.Vehicle;
import com.rentaride.enums.VehicleStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
    List<Vehicle> findByVendor_UserId(Long vendorId);
    List<Vehicle> findByPickupPoint_PickupPointId(Long pickupPointId);
    List<Vehicle> findByStatus(VehicleStatus status);

    @Query("SELECT v FROM Vehicle v WHERE v.pickupPoint.pickupPointId = :pickupPointId " +
            "AND v.status = 'APPROVED' AND v.availability = true")
    List<Vehicle> findAvailableVehiclesByPickupPoint(@Param("pickupPointId") Long pickupPointId);

    // ==================== ADD THIS METHOD ====================
    boolean existsByRegistrationNumber(String registrationNumber);
    // =========================================================
}
