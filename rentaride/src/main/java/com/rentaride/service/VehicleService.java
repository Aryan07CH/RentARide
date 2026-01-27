package com.rentaride.service;

import com.rentaride.dto.request.VehicleRequest;
import com.rentaride.dto.response.VehicleResponse;
import com.rentaride.entity.PickupPoint;
import com.rentaride.entity.Vehicle;
import com.rentaride.entity.Vendor;
import com.rentaride.enums.VehicleStatus;
import com.rentaride.exception.ForbiddenException;
import com.rentaride.exception.ResourceNotFoundException;
import com.rentaride.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class VehicleService {

    private final VehicleRepository vehicleRepository;
    private final VendorService vendorService;
    private final CityService cityService;

    @Transactional
    public VehicleResponse addVehicle(Long vendorId, VehicleRequest request) {
        Vendor vendor = vendorService.findById(vendorId);
        vendorService.checkVendorApproval(vendor);

        PickupPoint pickupPoint = cityService.getPickupPointById(request.getPickupPointId());

        Vehicle vehicle = new Vehicle();
        vehicle.setModel(request.getModel());
        vehicle.setType(request.getType());
        vehicle.setPricePerDay(request.getPricePerDay());
        vehicle.setAvailability(true);
        vehicle.setStatus(VehicleStatus.PENDING);
        vehicle.setVendor(vendor);
        vehicle.setPickupPoint(pickupPoint);

        vehicle = vehicleRepository.save(vehicle);
        return convertToResponse(vehicle);
    }

    @Transactional
    public VehicleResponse updateVehicle(Long vendorId, Long vehicleId, VehicleRequest request) {
        Vehicle vehicle = findById(vehicleId);

        if (!vehicle.getVendor().getUserId().equals(vendorId)) {
            throw new ForbiddenException("You can only update your own vehicles");
        }

        PickupPoint pickupPoint = cityService.getPickupPointById(request.getPickupPointId());

        vehicle.setModel(request.getModel());
        vehicle.setType(request.getType());
        vehicle.setPricePerDay(request.getPricePerDay());
        vehicle.setPickupPoint(pickupPoint);

        vehicle = vehicleRepository.save(vehicle);
        return convertToResponse(vehicle);
    }

    public Vehicle findById(Long id) {
        return vehicleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found"));
    }

    public List<VehicleResponse> getVehiclesByVendor(Long vendorId) {
        return vehicleRepository.findByVendor_UserId(vendorId).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    public List<VehicleResponse> getAvailableVehiclesByPickupPoint(Long pickupPointId) {
        return vehicleRepository.findAvailableVehiclesByPickupPoint(pickupPointId).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }


    public List<VehicleResponse> getPendingVehicles() {
        return vehicleRepository.findByStatus(VehicleStatus.PENDING).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public void updateVehicleAvailability(Long vehicleId, Boolean availability) {
        Vehicle vehicle = findById(vehicleId);
        vehicle.setAvailability(availability);
        vehicleRepository.save(vehicle);
    }

    private VehicleResponse convertToResponse(Vehicle vehicle) {
        return new VehicleResponse(
                vehicle.getVehicleId(),
                vehicle.getModel(),
                vehicle.getType(),
                vehicle.getPricePerDay(),
                vehicle.getAvailability(),
                vehicle.getStatus(),
                vehicle.getVendor().getUserId(),
                vehicle.getVendor().getName(),
                vehicle.getPickupPoint().getPickupPointId(),
                vehicle.getPickupPoint().getPickupPointName(),
                vehicle.getPickupPoint().getCity().getCityName()
        );
    }
}