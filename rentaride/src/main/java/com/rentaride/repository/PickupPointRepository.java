
// PickupPointRepository.java
package com.rentaride.repository;

import com.rentaride.dto.response.PickupPointResponse;
import com.rentaride.entity.PickupPoint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;


public interface PickupPointRepository extends JpaRepository<PickupPoint, Long> {
    List<PickupPoint> findByCity_CityId(Long cityId);

    @Query("""
    SELECT new com.rentaride.dto.response.PickupPointResponse(
        p.pickupPointId,
        p.pickupPointName,
        c.cityName
    )
    FROM PickupPoint p
    JOIN p.city c
""")
    List<PickupPointResponse> findAllWithCityName();


}
