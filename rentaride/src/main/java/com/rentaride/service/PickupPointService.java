package com.rentaride.service;


import com.rentaride.dto.request.PickupPointRequest;
import com.rentaride.dto.response.PickupPointResponse;
import com.rentaride.entity.City;
import com.rentaride.entity.PickupPoint;
import com.rentaride.exception.ResourceNotFoundException;
import com.rentaride.repository.CityRepository;
import com.rentaride.repository.PickupPointRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PickupPointService {

    private final PickupPointRepository pickupPointRepository;
    private final CityRepository cityRepository;

    public void addPickupPoint(PickupPointRequest request) {

        if (request.getCityId() == null) {
            throw new RuntimeException("City is required");
        }

        City city = cityRepository.findById(request.getCityId())
                .orElseThrow(() -> new RuntimeException("City not found"));

        PickupPoint point = new PickupPoint();
        point.setPickupPointName(request.getPickupPointName());
        point.setCity(city);

        pickupPointRepository.save(point);
    }

    public List<PickupPointResponse> getAllPickupPoints() {
        return pickupPointRepository.findAllWithCityName();
    }

    @Transactional
    public void updatePickupPoint(Long id, PickupPointRequest request) {
        PickupPoint pickupPoint = pickupPointRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pickup point not found"));

        City city = cityRepository.findById(request.getCityId())
                .orElseThrow(() -> new ResourceNotFoundException("City not found"));

        pickupPoint.setPickupPointName(request.getPickupPointName());
        pickupPoint.setCity(city);
    }

    @Transactional
    public void deletePickupPoint(Long id) {
        PickupPoint pickupPoint = pickupPointRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pickup point not found"));

        pickupPointRepository.delete(pickupPoint);
    }


//    public List<PickupPointResponse> getAllPickupPoints() {
//        return pickupPointRepository.findAll()
//                .stream()
//                .map(p -> new PickupPointResponse(
//                        p.getPickupPointId(),
//                        p.getPickupPointName(),
//                        p.getCity().getCityName()
//                ))
//                .toList();
//    }
}
