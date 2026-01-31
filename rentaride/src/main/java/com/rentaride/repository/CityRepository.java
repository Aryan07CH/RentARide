// CityRepository.java
package com.rentaride.repository;

import com.rentaride.entity.City;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CityRepository extends JpaRepository<City, Long> {
    boolean existsByCityNameIgnoreCase(String cityName);
    Optional<City> findByCityName(String cityName);
}
