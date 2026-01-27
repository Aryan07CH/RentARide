// RatingRepository.java
package com.rentaride.repository;

import com.rentaride.entity.Rating;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RatingRepository extends JpaRepository<Rating, Long> {
    List<Rating> findByVehicle_VehicleId(Long vehicleId);
    List<Rating> findByCustomer_UserId(Long customerId);
}