

// CityService.java
package com.rentaride.service;

import com.rentaride.dto.response.CityResponse;
import com.rentaride.dto.response.PickupPointResponse;
import com.rentaride.entity.City;
import com.rentaride.entity.PickupPoint;
import com.rentaride.exception.ResourceNotFoundException;
import com.rentaride.repository.CityRepository;
import com.rentaride.repository.PickupPointRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CityService {

    private final CityRepository cityRepository;
    private final PickupPointRepository pickupPointRepository;

    public List<CityResponse> getAllCities() {
        return cityRepository.findAll()
                .stream()
                .map(city -> new CityResponse(
                        city.getCityId(),
                        city.getCityName()
                ))
                .toList();
    }

    public City getCityById(Long id) {
        return cityRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("City not found"));
    }

    public List<PickupPointResponse> getPickupPointsByCity(Long cityId) {

        City city = cityRepository.findById(cityId)
                .orElseThrow(() -> new ResourceNotFoundException("City not found"));

        return pickupPointRepository.findByCity_CityId(cityId)
                .stream()
                .map(pp -> new PickupPointResponse(
                        pp.getPickupPointId(),
                        pp.getPickupPointName()
                ))
                .toList();
    }


    public PickupPoint getPickupPointById(Long id) {
        return pickupPointRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pickup point not found"));
    }
}