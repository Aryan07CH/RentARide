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
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PickupPointService {

    private final PickupPointRepository pickupPointRepository;
    private final CityRepository cityRepository;

    @Transactional(readOnly = true)
    public List<PickupPointResponse> getAllPickupPoints() {
        return pickupPointRepository.findAll().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<PickupPointResponse> getPickupPointsByCity(Long cityId) {
        return pickupPointRepository.findByCity_CityId(cityId).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public PickupPointResponse getPickupPointById(Long id) {
        PickupPoint pickupPoint = pickupPointRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pickup point not found with id: " + id));
        return convertToResponse(pickupPoint);
    }

    @Transactional
    public void addPickupPoint(PickupPointRequest request) {
        City city = cityRepository.findById(request.getCityId())
                .orElseThrow(() -> new ResourceNotFoundException("City not found with id: " + request.getCityId()));

        PickupPoint pickupPoint = new PickupPoint();
        pickupPoint.setPickupPointName(request.getPickupPointName());
        pickupPoint.setCity(city);

        pickupPointRepository.save(pickupPoint);
    }

    @Transactional
    public void updatePickupPoint(Long id, PickupPointRequest request) {
        PickupPoint pickupPoint = pickupPointRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pickup point not found with id: " + id));

        City city = cityRepository.findById(request.getCityId())
                .orElseThrow(() -> new ResourceNotFoundException("City not found with id: " + request.getCityId()));

        pickupPoint.setPickupPointName(request.getPickupPointName());
        pickupPoint.setCity(city);

        pickupPointRepository.save(pickupPoint);
    }

    @Transactional
    public void deletePickupPoint(Long id) {
        PickupPoint pickupPoint = pickupPointRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pickup point not found with id: " + id));
        pickupPointRepository.delete(pickupPoint);
    }

    private PickupPointResponse convertToResponse(PickupPoint pickupPoint) {
        return PickupPointResponse.builder()
                .pickupPointId(pickupPoint.getPickupPointId())
                .pickupPointName(pickupPoint.getPickupPointName())
                .cityName(pickupPoint.getCity().getCityName())
                .build();
    }
}